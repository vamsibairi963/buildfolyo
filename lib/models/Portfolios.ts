import { Schema, model, models } from "mongoose";

const PortfolioSchema = new Schema({
  // THIS IS THE MAGIC LINK: It permanently attaches this specific portfolio to a specific User document
  user: { type: Schema.Types.ObjectId, ref: "User", required: true },
  clerkId: { type: String, required: true },

  // --- NEW: Personal Details ---
  name: { type: String, default: "" },
  role: { type: String, default: "" }, // This is the Job Title
  email: { type: String, default: "" }, // Contact Email for the public portfolio
  bio: { type: String, default: "" },
  location: { type: String, default: "" },
  // Only explicitly selected in the authenticated profile editor.
  notes: {
    type: new Schema({
      phone: String, website: String, certifications: String, languages: String,
      awards: String, additional: String,
    }, { _id: false }),
    select: false,
  },
  // Backward-compatible top-level resume field.
  resumeUrl: { type: String, default: "" },
  theme: { type: String, default: "default" },


  // --- Skills & Projects ---
  experience: {
    type: [
      {
        company: { type: String },
        role: { type: String },
        duration: { type: String },
        location: { type: String },
        description: { type: String },
      },
    ],
    default: [],
  },
  education: {
    type: [
      {
        school: { type: String },
        degree: { type: String },
        grade: String,
        description: String,
        duration: { type: String },
        location: { type: String },
      },
    ],
    default: [],
  },
  skills: { type: [String], default: [] },
  projects: [{
    title: { type: String },
    desc: { type: String },
    tech: { type: [String] },
    link: { type: String },
    github: { type: String }
  }],

  // --- Socials ---
  socials: {
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    twitter: { type: String, default: "" },
    leetcode: { type: String, default: "" },
    resume: { type: String, default: "" }
  }
}, { timestamps: true });

const Portfolio = models.Portfolio || model("Portfolio", PortfolioSchema);

export default Portfolio;
