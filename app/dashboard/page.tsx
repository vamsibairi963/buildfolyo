import Link from "next/link";
import { headers } from "next/headers";
import Navbar from "@/components/Navbar";
import { getDashboard } from "@/lib/actions/user.actions";
import Dashboard from "./Dashboard";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const data = await getDashboard().catch(() => null);
  const host = (await headers()).get("host")?.replace(/^www\./, "") || "";
  const domain = /^(?:localhost(?::\d+)?|buildfolyo\.(?:com|in))$/.test(host) ? host : "buildfolyo.com";
  return (
    <>
      <Navbar />
      {data ? (
        <Dashboard {...data} domain={domain} />
      ) : (
        <main className="grid min-h-screen place-content-center gap-4 text-center">
          <h1>We couldn’t load your workspace.</h1>
          <Link href="/dashboard" className="text-violet-300">
            Try again
          </Link>
        </main>
      )}
    </>
  );
}
