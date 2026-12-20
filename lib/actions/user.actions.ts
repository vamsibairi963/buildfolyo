"use server";

import type { PortfolioData } from "@/types/portfolio";
import { activePlan } from "@/lib/access";
import { connectToDatabase } from "../db";
import User from "../models/User";
import { auth, currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import Portfolio from "@/lib/models/Portfolios";
import { portfolioFields, personalNotes, validLinks, type Profile } from "@/lib/profile";
import { PORTFOLIO_TEMPLATES, normalizeTemplateId } from "@/lib/config/templates";

export async function getUserPortfolio() {
  try {
    const { userId } = await auth();
    if (!userId) return null;
    await connectToDatabase();
    const user = await User.findOne({ clerkId: userId }).select("plan subscriptionDetails.expiresAt").lean();
    return user ? { plan: activePlan(user) } : null;
  } catch {
    return null;
  }
}

// Provision an account if the Clerk webhook has not arrived yet. Existing users
// only need a valid session, including on localhost without a public webhook URL.
async function accountRecord() {
  const { userId } = await auth();
  if (!userId) return null;
  await connectToDatabase();
  const user = await User.findOne({ clerkId: userId }).lean();
  if (user) return user;

  const identity = await currentUser();
  const email = identity?.primaryEmailAddress?.emailAddress;
  if (!identity || identity.id !== userId || !email) return null;
  return User.findOneAndUpdate(
    { clerkId: userId },
    { $setOnInsert: { email, name: identity.fullName || "New Developer" } },
    { upsert: true, returnDocument: "after" },
  ).lean();
}

export async function getUserAccount() {
  try {
    const account = await accountRecord();
    if (!account) return null;
    const plan = activePlan(account);
    return {
      clerkId: account.clerkId,
      plan,
      isPro: plan !== "FREE",
      purchasedTemplates: account.purchasedTemplates || [],
    };
  } catch {
    return null;
  }
}

export async function checkUsernameAvailability(username: string) {
  try {
    const { userId } = await auth();
    if (!userId) return { available: false, error: "Unauthorized" };

    await connectToDatabase();

    // Clean up the string just like we do when saving
    const formattedUsername = username.toLowerCase().replace(/\s+/g, "-");
    if (!formattedUsername) return { available: false };

    // Check if anyone ELSE has this username
    const existingUser = await User.findOne({
      username: formattedUsername,
      clerkId: { $ne: userId },
    }).lean();

    if (existingUser) {
      return { available: false, error: "That username is already taken!" };
    }

    return { available: true };
  } catch (error) {
    console.error("Error checking username:", error);
    return { available: false, error: "Could not verify username." };
  }
}

// 2. Save the user's updated Dashboard settings
export async function updateUserAccount(accountData: { username: string }) {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("User not authenticated");

    await connectToDatabase();

    if (
      typeof accountData?.username !== "string" ||
      !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(accountData.username)
    ) {
      return { success: false, error: "Enter a valid username." };
    }
    // We check if the username is taken by someone else
    if (accountData.username) {
      const existingUser = await User.findOne({ username: accountData.username, clerkId: { $ne: userId } });
      if (existingUser) {
        return { success: false, error: "That username is already taken!" };
      }
    }

    const updatedUser = await User.findOneAndUpdate(
      { clerkId: userId },
      { $set: { username: accountData.username } },
      { returnDocument: "after" },
    );

    if (!updatedUser) return { success: false, error: "Account unavailable." };
    return { success: true };
  } catch (error) {
    console.error("Error updating account:", error);
    // MongoDB duplicate key error code is 11000
    if (error instanceof Error && "code" in error && error.code === 11000) {
      return { success: false, error: "That username is already taken!" };
    }
    return { success: false, error: "Failed to update account settings." };
  }
}

// Both editors use the owner's saved fields. Opening an editor never publishes sample data.
async function readProfile(withNotes: boolean) {
  const user = await accountRecord();
  if (!user) return null;
  const query = Portfolio.findOne({ user: user._id });
  if (withNotes) query.select("+notes");
  const doc = await query.lean();
  const portfolio = {
    ...portfolioFields(
      doc
        ? {
            ...doc,
            resumeUrl: doc.resumeUrl,
            socials: { ...doc.socials, resume: doc.socials?.resume || doc.resumeUrl },
          }
        : { name: user.name },
    ),
    theme: doc?.theme || "default",
    username: user.username || "",
  };
  return {
    account: {
      name: user.name,
      email: user.email,
      username: portfolio.username,
      plan: activePlan(user),
      activatedAt: user.subscriptionDetails?.activatedAt?.toISOString(),
      expiresAt: user.subscriptionDetails?.expiresAt?.toISOString(),
    },
    portfolio,
    version: doc?.updatedAt?.toISOString() ?? null,
    notes: personalNotes(doc?.notes),
  };
}

export async function getDashboard() {
  const data = await readProfile(true);
  if (!data) return null;
  const { account, portfolio, notes, version } = data;
  return { account, profile: { ...portfolio, notes }, version };
}

export async function getPortfolio() {
  const data = await readProfile(false);
  return data && { ...data.portfolio, version: data.version };
}

export async function saveProfile(profile: Profile, version: string | null) {
  return saveEditor(profile, version, true);
}

export async function savePortfolio(data: PortfolioData, version: string | null) {
  return saveEditor(data, version, false);
}

async function saveEditor(
  data: PortfolioData & Partial<Pick<Profile, "notes">>,
  version: string | null,
  profile: boolean,
) {
  const conflict = {
    success: false as const,
    error: "Your portfolio changed in another tab. Copy any edits and reload before saving.",
  };
  try {
    const { userId } = await auth();
    if (!userId) return { success: false as const, error: "Sign in again before saving." };
    await connectToDatabase();
    const user = await User.findOne({ clerkId: userId }).lean();
    if (!user) return { success: false as const, error: "Account unavailable." };
    const fields = portfolioFields(data);
    if (!validLinks(fields)) {
      return { success: false as const, error: "Use full http or https URLs for social links and projects." };
    }
    const theme = normalizeTemplateId(data.theme || "default");
    if (!profile) {
      const template = PORTFOLIO_TEMPLATES.find((item) => item.id === theme);
      if (!template || (template.isPremium && activePlan(user) === "FREE")) {
        return { success: false as const, error: "Select a template available on your plan." };
      }
    }

    const owner = { user: user._id };
    const changes = {
      ...fields,
      clerkId: userId,
      ...(profile ? { notes: personalNotes(data.notes) } : { theme }),
    };
    // Compare and write atomically. A stable first document ID also prevents racing
    // first saves from creating two portfolios for one account.
    if (version === null && (await Portfolio.exists({ ...owner, updatedAt: { $exists: true } })))
      return conflict;
    const saved = await Portfolio.findOneAndUpdate(
      { ...owner, updatedAt: version === null ? { $exists: false } : new Date(version) },
      { $set: changes, $setOnInsert: { _id: user._id } },
      { returnDocument: "after", upsert: version === null },
    ).select("updatedAt");
    if (!saved) return conflict;

    revalidatePath("/dashboard");
    revalidatePath("/builder");
    if (user.username) revalidatePath("/" + user.username);
    return { success: true as const, version: saved.updatedAt.toISOString() as string };
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === 11000) return conflict;
    return { success: false as const, error: "Could not save changes. Check your connection and try again." };
  }
}

// GET PORTFOLIO BY USERNAME (For the public live link!)
export async function getPortfolioByUsername(username: string) {
  try {
    await connectToDatabase();

    // 1. Find the User Wallet using the username
    const user = await User.findOne({ username: username.toLowerCase() });

    // If no user claimed this username, return null
    if (!user) return null;

    // 2. Find the Business Card (Portfolio) permanently attached to that user
    const portfolio = await Portfolio.findOne({ user: user._id }).lean();

    // If they claimed a username but never clicked "Save" in the builder yet
    if (!portfolio) return null;

    const plan = activePlan(user);
    const payload = {
      ...portfolioFields(portfolio),
      theme: portfolio.theme,
      clerkId: user.clerkId,
      userPlan: plan,
      isPro: plan !== "FREE",
    };

    // Return the clean data to the public web page
    return JSON.parse(JSON.stringify(payload));
  } catch (error) {
    console.error("Error fetching public portfolio:", error);
    return null;
  }
}

// NEW: Safely update ONLY the portfolio theme in the PORTFOLIO collection
// Add this import at the top of your user.actions.ts file if it isn't there:
// import { PORTFOLIO_TEMPLATES, normalizeTemplateId } from "@/lib/config/templates";

// Replace your existing updateUserTheme with this highly secure version:
export async function updateUserTheme(themeId: string) {
  try {
    const dbUser = await accountRecord();
    if (!dbUser) return { success: false, error: "User not found" };

    const normalizedThemeId = normalizeTemplateId(themeId);

    // 👇 1. Find the template the user is trying to apply
    const requestedTemplate = PORTFOLIO_TEMPLATES.find((t) => t.id === normalizedThemeId);

    if (!requestedTemplate) {
      return { success: false, error: "Template not found" };
    }

    // 👇 2. SECURITY CHECK: If it's a premium template, verify their subscription!
    if (requestedTemplate.isPremium) {
      if (activePlan(dbUser) === "FREE") {
        return {
          success: false,
          error: "You need an active PRO or DEVELOPER plan to use this premium architecture.",
        };
      }
    }

    // Update the 'theme' field directly on their Portfolio document
    await Portfolio.findOneAndUpdate(
      { user: dbUser._id },
      {
        $setOnInsert: { _id: dbUser._id },
        $set: {
          theme: normalizedThemeId,
          user: dbUser._id,
          clerkId: dbUser.clerkId,
        },
      },
      { returnDocument: "after", upsert: true },
    );

    // This forces Next.js to instantly refresh these pages with the new theme
    revalidatePath("/dashboard");
    revalidatePath("/builder");

    return { success: true };
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : "Could not update theme." };
  }
}
