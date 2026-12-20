import type { ComponentProps } from "react";
import type { SignIn } from "@clerk/nextjs";
import { dark } from "@clerk/themes";

export const authAppearance = {
  baseTheme: dark,
  variables: {
    colorBackground: "transparent",
    colorInputBackground: "rgba(255,255,255,0.03)",
    colorInputText: "white",
    colorPrimary: "#8b5cf6",
    colorText: "white",
    colorTextSecondary: "#aaa7b4",
  },
  layout: { socialButtonsPlacement: "top", logoPlacement: "none" },
  elements: {
    rootBox: { width: "100%", minWidth: 0 },
    cardBox: { width: "100%", maxWidth: "100%", minWidth: 0, borderRadius: "1.9rem", boxShadow: "none" },
    card: { width: "100%", background: "transparent", padding: "clamp(1rem, 5vw, 2rem)" },
    headerTitle: "text-white font-black text-3xl tracking-tight text-center",
    headerSubtitle: "text-zinc-400 font-medium text-center mt-1",
    socialButtonsBlockButton: "bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-violet-500/50 transition-all rounded-2xl h-14",
    socialButtonsBlockButtonText: { fontWeight: 600, fontSize: "0.875rem", color: "#f4f4f5" },
    socialButtonsProviderIcon: { width: "16px", height: "16px", objectFit: "contain", fontSize: 0 },
    dividerLine: "bg-white/10",
    dividerText: "text-zinc-400 font-black tracking-widest text-[10px] uppercase",
    formFieldLabel: "text-zinc-500 font-bold text-[10px] uppercase tracking-wider",
    formFieldInput: "bg-white/5 border border-white/10 text-white rounded-xl h-12 focus:ring-1 focus:ring-violet-500 transition-all",
    formButtonPrimary: {
      background: "#7c3aed",
      color: "#fff",
      fontWeight: 600,
      minHeight: "48px",
      "&:hover": { background: "#6d28d9" },
    },
    footerActionText: "text-zinc-400 font-medium",
    footerActionLink: "text-violet-400 hover:text-violet-300 font-black transition-colors",
  }
} satisfies ComponentProps<typeof SignIn>["appearance"];
