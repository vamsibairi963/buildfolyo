import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChartNoAxesColumn,
  Check,
  ChevronRight,
  Copy,
  Crown,
  ExternalLink,
  Globe,
  Layers,
  LockKeyhole,
  Pencil,
  X,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { normalizeTemplateId, PORTFOLIO_TEMPLATES } from "@/lib/config/templates";
import { checkUsernameAvailability, updateUserAccount } from "@/lib/actions/user.actions";
import type { DashboardAccount } from "@/lib/profile";
import s from "./dashboard.module.css";

type Props = {
  account: DashboardAccount;
  domain: string;
  username: string;
  setUsername: (username: string) => void;
  theme?: string;
  hasPortfolio: boolean;
};

export function PortfolioCard({ account, domain, username, setUsername, theme, hasPortfolio }: Props) {
  const template =
    PORTFOLIO_TEMPLATES.find((t) => t.id === normalizeTemplateId(theme || "default")) ??
    PORTFOLIO_TEMPLATES[0];
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(username);
  const [saving, setSaving] = useState(false);
  const [check, setCheck] = useState<{ value: string; error?: string }>();
  const isPro = account.plan !== "FREE";
  const valid = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(draft);
  const checking = check?.value !== draft;
  useEffect(() => {
    if (!editing || !valid || draft === username) return;
    let cancelled = false;
    const timeout = setTimeout(async () => {
      const result = await checkUsernameAvailability(draft).catch(() => ({
        available: false,
        error: "Couldn’t verify address.",
      }));
      if (!cancelled)
        setCheck({ value: draft, error: result.available ? undefined : result.error || "Unavailable" });
    }, 400);
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, [draft, username, valid, editing]);

  async function save() {
    setSaving(true);
    try {
      const result = await updateUserAccount({ username: draft });
      if (!result.success) return setCheck({ value: draft, error: result.error });
      setUsername(draft);
      setEditing(false);
      toast.success("Portfolio address updated");
    } catch {
      toast.error("Unable to save this address.");
    } finally {
      setSaving(false);
    }
  }

  const prefix = domain.startsWith("localhost") ? "http://" : "https://";
  function route(host: string) {
    const url = prefix + host;
    return (
      <div className={s.address} key={host}>
        <Globe size={16} />
        <span>{host}</span>
        <button
          aria-label={"Copy " + host}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(url);
              toast.success("Link copied");
            } catch {
              toast.error("Select the address to copy it.");
            }
          }}
        >
          <Copy size={15} />
        </button>
        {hasPortfolio && (
          <a aria-label={"Visit " + host} href={url} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={15} />
          </a>
        )}
      </div>
    );
  }

  return (
    <section className={s.card}>
      <div className={s.between}>
        <h2>
          <Layers />
          Your portfolio
        </h2>
        <Link href="/templates" className={s.link}>
          Templates <ChevronRight size={15} />
        </Link>
      </div>
      <div className={s.theme}>
        <Image
          src={template.thumbnail}
          alt={template.name + " template preview"}
          width={162}
          height={92}
          unoptimized
        />
        <div>
          <small>Selected template</small>
          <h3>{template.name}</h3>
          <Link href="/builder" className={s.link}>
            Customize <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
      <div className={s.between}>
        <b>Portfolio address</b>
        {!editing && (
          <button
            className={s.link}
            onClick={() => {
              setEditing(true);
              setDraft(username);
            }}
          >
            <Pencil size={14} />
            {username ? "Edit" : "Choose address"}
          </button>
        )}
      </div>
      {editing ? (
        <>
          <div className={s.address}>
            <input
              aria-label="Username"
              disabled={saving}
              value={draft}
              maxLength={63}
              placeholder="your-name"
              onChange={(e) => setDraft(e.target.value.toLowerCase().replace(/\s/g, "-"))}
            />
            <button onClick={() => setEditing(false)} disabled={saving} aria-label="Cancel">
              <X size={17} />
            </button>
            <button
              onClick={save}
              disabled={saving || draft === username || !valid || checking || !!check?.error}
              aria-label="Save address"
            >
              <Check size={18} />
            </button>
          </div>
          <p role="status">
            {!valid
              ? "Use letters and numbers with optional hyphens between them."
              : draft === username
                ? "Editing changes your public link."
                : checking
                  ? "Checking…"
                  : check?.error || domain + "/" + draft + " is available"}
          </p>
        </>
      ) : username ? (
        <>
          {route(domain + "/" + username)}
          {isPro && route(username + "." + domain)}
          {!hasPortfolio && <p>Save a profile to make your portfolio available here.</p>}
        </>
      ) : (
        <p>Choose a username to share your saved portfolio.</p>
      )}
      {!isPro && (
        <Link href="/pricing" className={s.subtle}>
          <LockKeyhole size={13} /> Custom subdomains are available on Pro.
        </Link>
      )}
    </section>
  );
}

type Traffic = { totalViews: number; uniqueVisitors: number; dailyViews: number[] };

function TrafficChart() {
  const [metrics, setMetrics] = useState<Traffic | null | "error">(null);
  const [request, setRequest] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/analytics", { signal: controller.signal })
      .then(async (res) => {
        if (!res.ok) throw new Error();
        const result = await res.json();
        if (!controller.signal.aborted) setMetrics(result);
      })
      .catch(() => {
        if (!controller.signal.aborted) setMetrics("error");
      });
    return () => controller.abort();
  }, [request]);
  if (!metrics) return <p role="status">Loading traffic…</p>;
  if (metrics === "error")
    return (
      <p>
        Traffic is unavailable.{" "}
        <button
          className={s.link}
          onClick={() => {
            setMetrics(null);
            setRequest((r) => r + 1);
          }}
        >
          Retry
        </button>
      </p>
    );
  return (
    <>
      <div className={s.stats}>
        <div>
          <strong>{metrics.totalViews}</strong>
          <p>Total views</p>
        </div>
        <div>
          <strong>{metrics.uniqueVisitors}</strong>
          <p>Unique visitors</p>
        </div>
      </div>
      <div className={s.chart}>
        {metrics.dailyViews.map((value, i) => {
          const day = new Date();
          day.setDate(day.getDate() - 6 + i);
          return (
            <div key={i}>
              {value}
              <div style={{ height: 2 + (42 * value) / Math.max(1, ...metrics.dailyViews) }} />
              {day.toLocaleDateString("en", { weekday: "short" })}
            </div>
          );
        })}
      </div>
    </>
  );
}

export function Insights({ account }: { account: DashboardAccount }) {
  const free = account.plan === "FREE";
  const format = (date: string) => new Date(date).toLocaleDateString("en-GB", { timeZone: "UTC" });
  return (
    <div className={s.insights}>
      <section className={s.card}>
        <div className={s.between}>
          <h2>
            <ChartNoAxesColumn />
            Analytics
          </h2>
          {free ? <LockKeyhole size={16} /> : <small>Last 7 days</small>}
        </div>
        {free ? (
          <>
            <p>See daily views and unique visitors to your portfolio with Pro.</p>
            <Link href="/pricing" className={s.link}>
              Unlock analytics <ArrowUpRight size={15} />
            </Link>
          </>
        ) : (
          <TrafficChart />
        )}
      </section>
      <section className={s.card}>
        <div className={s.between}>
          <h2>
            <Crown />
            {free ? "Community" : account.plan === "PRO" ? "Pro" : "Developer"} plan
          </h2>
          <Link className={s.link} href="/pricing">
            {free ? "Upgrade" : "View plan"}
            <ChevronRight size={15} />
          </Link>
        </div>
        {free ? (
          <p>Free templates and a shareable portfolio link.</p>
        ) : (
          <p>
            {account.activatedAt && "Active from " + format(account.activatedAt)}
            {account.expiresAt && " · Expires " + format(account.expiresAt)}
          </p>
        )}
      </section>
    </div>
  );
}
