import { Schema, model, models } from "mongoose";

const UserSchema = new Schema({
  clerkId: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  name: { type: String, default: "" },
  // 'sparse: true' is important! It allows multiple users to have a blank username until they choose one.
  username: { type: String, unique: true, sparse: true }, 
  portfolioDesign: { type: String, default: "default-template" },
}, { timestamps: true }); // Automatically adds createdAt and updatedAt dates

// Next.js hot-reloads constantly. This checks if the model is already compiled so it doesn't crash.
const User = models.User || model("User", UserSchema);

export default User;