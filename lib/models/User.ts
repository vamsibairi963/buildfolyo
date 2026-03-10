import { Schema, model, models } from "mongoose";

const UserSchema = new Schema({
  // --- CORE AUTH & PROFILE ---
  clerkId: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  name: { type: String, default: "" },
  // 'sparse: true' allows multiple users to have a blank username until they choose one
  username: { type: String, unique: true, sparse: true }, 
  portfolioDesign: { type: String, default: "default-template" },

  // --- 💰 PRO & PAYMENT SYSTEM ---
  isPro: { type: Boolean, default: false },
  plan: { 
    type: String, 
    enum: ["FREE", "PRO_3_MONTHS"], 
    default: "FREE" 
  },
  subscriptionDetails: {
    orderId: { type: String },
    activatedAt: { type: Date },
    expiresAt: { type: Date }
  }

}, { timestamps: true });

// Next.js hot-reloads constantly. This checks if the model is already compiled so it doesn't crash.
const User = models.User || model("User", UserSchema);

export default User;