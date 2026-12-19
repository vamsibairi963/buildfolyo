"use server"

import { currentUser } from "@clerk/nextjs/server";
import { Resend } from "resend";

export async function sendFeedbackAction(formData: FormData) {
  try {
    const user = await currentUser();
    if (!user) {
      return { error: "You must be logged in to send feedback." };
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    
    const type = formData.get("type") as string;
    const message = formData.get("message") as string;
    const currentPath = formData.get("currentPath") as string;

    if (!type || !message) {
      return { error: "Type and message are required." };
    }

    const userEmail = user.emailAddresses[0]?.emailAddress || "Unknown Email";
    const userName = `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.username || "Unknown User";
    const userId = user.id;

    if (!resendApiKey) {
      console.warn("RESEND_API_KEY is not set. Simulating feedback submission.");
      console.log(`[SIMULATED EMAIL] To: buildfolyo.support@gmail.com | From: ${userName} <${userEmail}> | Type: ${type} | Message: ${message}`);
      // Fallback for development if they haven't set up the API key yet.
      return { success: true, message: "Feedback saved (Development Mode)." };
    }

    const resend = new Resend(resendApiKey);

    const { error } = await resend.emails.send({
      from: "BuildFolyo Feedback <onboarding@resend.dev>", // Resend testing domain
      to: ["buildfolyo.support@gmail.com"],
      subject: `[BuildFolyo ${type}] from ${userName}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.5; color: #333; max-w: 600px; margin: 0 auto;">
          <h2 style="color: #111;">New Feedback Received</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Type:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${type}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>User:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${userName}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Email:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${userEmail}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>User ID:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${userId}</td></tr>
            <tr><td style="padding: 8px 0; border-bottom: 1px solid #eee;"><strong>Page URL:</strong></td><td style="padding: 8px 0; border-bottom: 1px solid #eee;">${currentPath}</td></tr>
          </table>
          <h3 style="margin-top: 30px; color: #111;">Message:</h3>
          <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #000; white-space: pre-wrap;">${message}</div>
        </div>
      `,
    });

    if (error) {
       console.error("Resend Error Details:", error);
       return { error: "Failed to send feedback email. Please try again later." };
    }

    return { success: true, message: "Feedback sent successfully." };

  } catch (error) {
    console.error("sendFeedbackAction Error:", error);
    return { error: error instanceof Error ? error.message : "An unexpected error occurred." };
  }
}
