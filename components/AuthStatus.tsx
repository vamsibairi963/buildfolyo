"use client";

import { ClerkDegraded, ClerkFailed, ClerkLoaded, ClerkLoading } from "@clerk/nextjs";
import { useMounted } from "@/lib/hooks/useMounted";
import { LoaderCircle, RefreshCw } from "lucide-react";
import { useEffect, useState } from "react";

// Clerk uses both src and srcset. Clear the failed candidates before loading
// the same provider icon locally, without changing the OAuth button itself.
function restoreProviderIcon({ target }: React.SyntheticEvent) {
  if (!(target instanceof HTMLImageElement) || target.dataset.localIcon) return;
  const provider = ["google", "github"].find((name) =>
    target.classList.contains("cl-socialButtonsProviderIcon__" + name)
  );
  if (!provider) return;
  target.dataset.localIcon = provider;
  target.removeAttribute("srcset");
  target.src = "/svgs/" + provider + ".svg";
}

function RetrySignIn() {
  return (
    <div role="alert" className="mx-auto max-w-xs px-5 text-center text-white">
      <h2 className="text-xl font-semibold tracking-tight">Couldn’t connect to Clerk</h2>
      <p className="my-4 text-sm leading-relaxed text-zinc-300">
        Check your connection and reload this page. If it still won’t load, try a private
        window to check whether a browser extension is interfering.
      </p>
      <button type="button" onClick={() => window.location.reload()}
        className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:bg-zinc-200">
        <RefreshCw size={16} /> Try again
      </button>
    </div>
  );
}

function WaitingForClerk() {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), 12000);
    return () => window.clearTimeout(timer);
  }, []);
  if (slow) return <RetrySignIn />;
  return (
    <div role="status" className="flex flex-col items-center gap-4 text-sm text-zinc-300">
      <LoaderCircle aria-hidden className="h-9 w-9 animate-spin text-violet-400" />
      Connecting to Clerk…
    </div>
  );
}

export default function AuthStatus({ children }: { children: React.ReactNode }) {
  // A cached SDK can finish loading before React hydrates the server spinner.
  const mounted = useMounted();
  if (!mounted) return <WaitingForClerk />;
  return (
    <>
      <ClerkLoading><WaitingForClerk /></ClerkLoading>
      <ClerkFailed><RetrySignIn /></ClerkFailed>
      <ClerkDegraded>
        <div role="status" className="mx-5 mt-4 rounded-xl bg-amber-400/10 p-3 text-sm text-amber-100">
          Some sign-in options may be unavailable while Clerk reconnects.{" "}
          <button type="button" className="cursor-pointer underline" onClick={() => window.location.reload()}>
            Reload
          </button>
        </div>
      </ClerkDegraded>
      <ClerkLoaded>
        <div onErrorCapture={restoreProviderIcon}>{children}</div>
      </ClerkLoaded>
    </>
  );
}
