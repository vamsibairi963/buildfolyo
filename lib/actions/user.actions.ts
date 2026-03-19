"use server";

import { connectToDatabase } from "../db";
import User from "../models/User";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import Portfolio from "@/lib/models/Portfolios";
import { getMockUserBySeed } from "@/lib/dummy-data";
import { currentUser } from "@clerk/nextjs/server"; // Make sure this is imported at the top!
import { PORTFOLIO_TEMPLATES, normalizeTemplateId } from "@/lib/config/templates";

const hasValue = (value: any) =>
  typeof value === "string" && value.trim().length > 0;

const normalizeExperience = (experience: any[] = []) =>
  (experience || [])
    .map((item) => ({
      company: item?.company || "",
      role: item?.role || "",
      duration: item?.duration || "",
      location: item?.location || "",
      description: item?.description || "",
    }))
    .filter(
      (item) =>
        hasValue(item.company) ||
        hasValue(item.role) ||
        hasValue(item.duration) ||
        hasValue(item.location) ||
        hasValue(item.description)
    );

const normalizeEducation = (education: any[] = []) =>
  (education || [])
    .map((item) => ({
      school: item?.school || "",
      degree: item?.degree || "",
      duration: item?.duration || "",
      location: item?.location || "",
    }))
    .filter(
      (item) =>
        hasValue(item.school) ||
        hasValue(item.degree) ||
        hasValue(item.duration) ||
        hasValue(item.location)
    );

export async function savePortfolioData(userData: any) {
  try {
    // FIX: Added 'await' here!
    const { userId } = await auth();

    if (!userId) {
      throw new Error("You must be logged in to save.");
    }

    await connectToDatabase();

    const updatedUser = await User.findOneAndUpdate(
      { clerkId: userId },
      {
        clerkId: userId,
        ...userData
      },
      { returnDocument: "after", upsert: true }
    );

    revalidatePath("/builder");

    return { success: true, message: "Portfolio saved successfully!" };

  } catch (error: any) {
    console.error("Error saving portfolio:", error);
    return { success: false, message: error.message };
  }
}

// Add this to the bottom of lib/actions/user.actions.ts
export async function getUserPortfolio() {
  try {
    const { userId } = await auth();

    if (!userId) return null;

    await connectToDatabase();

    // Use .lean() to convert the MongoDB document into a plain JSON object
    const user = await User.findOne({ clerkId: userId }).lean();

    if (!user) return null;

    const now = new Date();
    const hasActiveSubscription =
      (user.plan === "PRO" || user.plan === "DEVELOPER") &&
      !!user.subscriptionDetails?.expiresAt &&
      new Date(user.subscriptionDetails.expiresAt) > now;

    const payload = {
      ...user,
      isPro: hasActiveSubscription,
    };

    // We must stringify and parse the data to pass it safely from Server to Client
    return JSON.parse(JSON.stringify(payload));

  } catch (error) {
    console.error("Error fetching user portfolio:", error);
    return null;
  }
}


// --- ACCOUNT SETTINGS ACTIONS (Users Collection) ---

// 1. Fetch the user's account details for the Dashboard


export async function getUserAccount() {
  try {
    await connectToDatabase();

    // 1. Get the live, guaranteed user data directly from Clerk's active session
    // We wrap this in an inner try-catch because Clerk throws Network Errors when offline
    let clerkUser = null;
    try {
      clerkUser = await currentUser();
    } catch (clerkError) {
      console.warn("Clerk network error in getUserAccount (user is likely offline):", clerkError);
      return null;
    }

    if (!clerkUser) return null;

    // 2. Look for the user in our MongoDB (Use .lean() for faster JSON parsing)
    let dbUser = await User.findOne({ clerkId: clerkUser.id }).lean();

    // 3. THE SELF-HEALING FALLBACK — uses upsert to avoid E11000 duplicate key errors
    if (!dbUser) {
      const email = clerkUser.emailAddresses[0]?.emailAddress || "";
      const name = `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim() || "New Developer";

      // Use findOneAndUpdate with upsert on email so if a doc already exists
      // with that email (e.g. from a webhook race), we just claim it instead of crashing.
      dbUser = await User.findOneAndUpdate(
        { email },
        { $set: { clerkId: clerkUser.id, name } },
        { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
      ).lean();

      console.log("⚠️ Webhook was missed, but Dashboard successfully self-healed the account!");
    }

    // 👇 THE ARCHITECT'S FIX: FETCH THE REAL THEME 👇
    // 4. Reach into the Portfolio database to see what theme they actually deployed!
    const userPortfolio = await Portfolio.findOne({ user: dbUser._id }).lean();

    const now = new Date();
    const hasActiveSubscription =
      (dbUser.plan === "PRO" || dbUser.plan === "DEVELOPER") &&
      !!dbUser.subscriptionDetails?.expiresAt &&
      new Date(dbUser.subscriptionDetails.expiresAt) > now;

    // 5. Stitch the Account Data and the Portfolio Data together
    const dashboardPayload = {
      ...dbUser,
      isPro: hasActiveSubscription,
      // If they have a portfolio, use its theme. Otherwise, fallback to default.
      theme: userPortfolio?.theme || "default"
    };

    // Return the combined payload!
    return JSON.parse(JSON.stringify(dashboardPayload));
  } catch (error) {
    console.error("Error fetching user account:", error);
    return null;
  }
}

// 👇 NEW: Real-time availability checker
export async function checkUsernameAvailability(username: string) {
  try {
    const { userId } = await auth();
    if (!userId) return { available: false, error: "Unauthorized" };

    await connectToDatabase();

    // Clean up the string just like we do when saving
    const formattedUsername = username.toLowerCase().replace(/\s+/g, '-');
    if (!formattedUsername) return { available: false };

    // Check if anyone ELSE has this username
    const existingUser = await User.findOne({
      username: formattedUsername,
      clerkId: { $ne: userId }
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
export async function updateUserAccount(accountData: { name: string; username: string; }) {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("User not authenticated");

    await connectToDatabase();

    // We check if the username is taken by someone else
    if (accountData.username) {
      const existingUser = await User.findOne({ username: accountData.username, clerkId: { $ne: userId } });
      if (existingUser) {
        return { success: false, error: "That username is already taken!" };
      }
    }

    const updatedUser = await User.findOneAndUpdate(
      { clerkId: userId },
      { $set: accountData },
      { returnDocument: "after", upsert: true }
    );

    return { success: true, data: JSON.parse(JSON.stringify(updatedUser)) };
  } catch (error: any) {
    console.error("Error updating account:", error);
    // MongoDB duplicate key error code is 11000
    if (error.code === 11000) {
      return { success: false, error: "That username is already taken!" };
    }
    return { success: false, error: "Failed to update account settings." };
  }
}

// --- BUILDER ACTIONS (Portfolios Collection) ---

// 1. Fetch the portfolio data for the Builder
// 1. Fetch the portfolio data for the Builder (WITH AUTO-SEEDING)
export async function getPortfolio() {
  try {
    const { userId } = await auth();
    if (!userId) return null;

    await connectToDatabase();

    // 👇 FIX 1: Added .lean() here so we can cleanly read the user's username!
    const user = await User.findOne({ clerkId: userId }).lean();
    if (!user) return null;

    // Next, find the portfolio attached to that specific User ID
    let portfolio = await Portfolio.findOne({ user: user._id }).lean();

    // 🌟 SENIOR UX: THE AUTO-SEED INJECTION 🌟
    // If no portfolio exists, OR if it's empty (e.g. they only clicked "Quick Build" which only saves a theme)
    if (!portfolio || (!portfolio.name && (!portfolio.projects || portfolio.projects.length === 0))) {
      const selectedMockUser = getMockUserBySeed(userId);

      // We preserve the theme if they selected one from the Templates page, otherwise default.
      const themeToKeep = portfolio?.theme || "default";
      const resumeToKeep =
        portfolio?.socials?.resume ||
        portfolio?.resumeUrl ||
        selectedMockUser?.socials?.resume ||
        "";

      // Inject the dummy data directly into the database so it's permanently theirs to edit
      const seededPortfolio = await Portfolio.findOneAndUpdate(
        { user: user._id },
        {
          $set: {
            ...selectedMockUser,
            socials: {
              ...(selectedMockUser.socials || {}),
              resume: resumeToKeep,
            },
            resumeUrl: resumeToKeep,
            theme: themeToKeep,
            user: user._id,
            clerkId: userId
          }
        },
        { returnDocument: "after", upsert: true }
      ).lean();

      portfolio = seededPortfolio;
      console.log("🌱 Auto-seeded new user portfolio with dummy data!");
    }

    if (portfolio) {
      const normalizedResume = portfolio.socials?.resume || portfolio.resumeUrl || "";
      const needsResumeSocialSync = (portfolio.socials?.resume || "") !== normalizedResume;
      const needsResumeRootSync = (portfolio.resumeUrl || "") !== normalizedResume;

      if (needsResumeSocialSync || needsResumeRootSync) {
        await Portfolio.findOneAndUpdate(
          { user: user._id },
          {
            $set: {
              "socials.resume": normalizedResume,
              resumeUrl: normalizedResume,
            },
          }
        );

        portfolio = {
          ...portfolio,
          resumeUrl: normalizedResume,
          socials: {
            ...(portfolio.socials || {}),
            resume: normalizedResume,
          },
        };
      }
    }

    // 👇 FIX 2: We merge the username from the User schema into the finalized Portfolio data!
    const finalPayload = portfolio ? {
      ...portfolio,
      username: user.username
    } : null;

    return finalPayload ? JSON.parse(JSON.stringify(finalPayload)) : null;
  } catch (error) {
    console.error("Error fetching portfolio:", error);
    return null;
  }
}
// 2. Save the Builder data
export async function savePortfolio(portfolioData: any) {
  try {
    const { userId } = await auth();
    if (!userId) throw new Error("Unauthorized");

    await connectToDatabase();

    // Find the user to get their internal ID
    const user = await User.findOne({ clerkId: userId });
    if (!user) throw new Error("User not found");

    const normalizedSocials = {
      github: portfolioData?.socials?.github || "",
      linkedin: portfolioData?.socials?.linkedin || "",
      twitter: portfolioData?.socials?.twitter || "",
      leetcode: portfolioData?.socials?.leetcode || "",
      resume: portfolioData?.socials?.resume || portfolioData?.resumeUrl || "",
    };
    const normalizedExperience = normalizeExperience(portfolioData?.experience);
    const normalizedEducation = normalizeEducation(portfolioData?.education);

    // Create or Update the portfolio document linked to this user
    await Portfolio.findOneAndUpdate(
      { user: user._id },
      {
        $set: {
          ...portfolioData,
          socials: normalizedSocials,
          experience: normalizedExperience,
          education: normalizedEducation,
          resumeUrl: normalizedSocials.resume,
          user: user._id, // Ensure the relationship link is always saved
          clerkId: userId,
        },
      },
      { returnDocument: "after", upsert: true } // We are using your returnDocument fix here!
    );

    return { success: true };
  } catch (error) {
    console.error("Error saving portfolio:", error);
    return { success: false, error: "Failed to save portfolio data" };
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

    // Extract subscription details to enforce Pro Subdomains!
    const now = new Date();
    const isPro = (user.plan === "PRO" || user.plan === "DEVELOPER") && 
                  !!user.subscriptionDetails?.expiresAt && 
                  new Date(user.subscriptionDetails.expiresAt) > now;

    const payload = {
      ...portfolio,
      userPlan: user.plan || "FREE",
      isPro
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
    await connectToDatabase();
    const clerkUser = await currentUser();

    if (!clerkUser) return { success: false, error: "Unauthorized" };

    const dbUser = await User.findOne({ clerkId: clerkUser.id });
    if (!dbUser) return { success: false, error: "User not found" };

    const normalizedThemeId = normalizeTemplateId(themeId);
    
    // 👇 1. Find the template the user is trying to apply
    const requestedTemplate = PORTFOLIO_TEMPLATES.find(t => t.id === normalizedThemeId);
    
    if (!requestedTemplate) {
      return { success: false, error: "Template not found" };
    }

    // 👇 2. SECURITY CHECK: If it's a premium template, verify their subscription!
    if (requestedTemplate.isPremium) {
      const now = new Date();
      const hasActiveSubscription = 
        (dbUser.plan === "PRO" || dbUser.plan === "DEVELOPER") && 
        dbUser.subscriptionDetails?.expiresAt && 
        dbUser.subscriptionDetails.expiresAt > now;

      if (!hasActiveSubscription) {
        return { 
          success: false, 
          error: "You need an active PRO or DEVELOPER plan to use this premium architecture." 
        };
      }
    }

    // Update the 'theme' field directly on their Portfolio document
    await Portfolio.findOneAndUpdate(
      { user: dbUser._id },
      {
        $set: {
          theme: normalizedThemeId,
          user: dbUser._id,
          clerkId: clerkUser.id,
        },
      },
      { returnDocument: "after", upsert: true }
    );

    // This forces Next.js to instantly refresh these pages with the new theme
    revalidatePath("/dashboard");
    revalidatePath("/builder");

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}


