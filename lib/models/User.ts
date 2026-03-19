import { Schema, model, models } from "mongoose";

const UserSchema = new Schema({
  // --- CORE AUTH & PROFILE ---
  clerkId: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  name: { type: String, default: "" },
  // 'sparse: true' allows multiple users to have a blank username until they choose one
  username: { type: String, unique: true, sparse: true }, 
  portfolioDesign: { type: String, default: "default-template" },

  // --- 💰 3-TIER SUBSCRIPTION SYSTEM ---
  isPro: { type: Boolean, default: false }, // Quick helper flag (true if PRO or DEVELOPER)
  
  plan: { 
    type: String, 
    enum: ["FREE", "PRO", "DEVELOPER"], 
    default: "FREE" 
  },

  processedCashfreeOrderIds: {
    type: [String],
    default: [],
  },

  // Tracks individual template purchases (₹19 each) by template ID
  purchasedTemplates: {
    type: [String],
    default: [],
  },
  
  subscriptionDetails: {
    orderId: { type: String },
    activatedAt: { type: Date },
    expiresAt: { type: Date } // This is what we will use to stack the years!
  }

}, { timestamps: true });

// Next.js hot-reloads constantly. This checks if the model is already compiled so it doesn't crash.
const User = models.User || model("User", UserSchema);

export default User;
