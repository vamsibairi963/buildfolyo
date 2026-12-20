"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  CloudUpload,
  ContactRound,
  FileUp,
  LayoutGrid,
  LoaderCircle,
  PenLine,
  ScanText,
} from "lucide-react";
import toast from "react-hot-toast";
import { saveProfile } from "@/lib/actions/user.actions";
import { portfolioFields, type DashboardAccount, type Profile } from "@/lib/profile";
import { PortfolioCard, Insights } from "./Overview";
import ProfileEditor, { profileProgress } from "./ProfileEditor";
import ImportDialog from "./ImportDialog";
import s from "./dashboard.module.css";

type Props = { account: DashboardAccount; profile: Profile; version: string | null; domain: string };

export default function Dashboard({ account, profile, version, domain }: Props) {
  const router = useRouter();
  const editing = useSearchParams().get("tab") === "profile";
  const [draft, setDraft] = useState(profile);
  const [saved, setSaved] = useState(profile);
  const [revision, setRevision] = useState(version);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [source, setSource] = useState<File | "paste" | null>(null);
  const [originalText, setOriginalText] = useState("");
  const [dragging, setDragging] = useState(false);
  const [username, setUsername] = useState(account.username);
  const input = useRef<HTMLInputElement>(null);
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);
  const progress = profileProgress(draft);
  const name = draft.name || account.name;
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  useEffect(() => {
    if (!dirty) return;
    function warn(event: BeforeUnloadEvent) {
      event.preventDefault();
      event.returnValue = true;
    }
    function check(event: MouseEvent) {
      const link = (event.target as Element).closest("a");
      if (!link || link.target === "_blank" || link.getAttribute("href")?.startsWith("#")) return;
      if (!window.confirm("Leave this page and discard your unsaved profile changes?")) {
        event.preventDefault();
        event.stopPropagation();
      }
    }
    window.addEventListener("beforeunload", warn);
    document.addEventListener("click", check, true);
    return () => {
      window.removeEventListener("beforeunload", warn);
      document.removeEventListener("click", check, true);
    };
  }, [dirty]);

  function changeTab(profile: boolean) {
    if (profile !== editing)
      window.history.pushState(null, "", profile ? "/dashboard?tab=profile" : "/dashboard");
    window.scrollTo(0, 0);
  }

  async function save() {
    setSaving(true);
    setError("");
    try {
      const result = await saveProfile(draft, revision);
      if (!result.success) {
        setError(result.error);
        return false;
      }
      const next = { ...draft, ...portfolioFields(draft) };
      setRevision(result.version);
      setOriginalText("");
      setSaved(next);
      setDraft(next);
      toast.success("Profile saved and synced with Builder");
      return true;
    } catch {
      setError("Couldn’t save your profile. Your edits are still here. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const pick = () => input.current?.click();
  return (
    <main
      className={s.workspace + " ph-no-capture ph-mask"}
      onDragOver={(event) => {
        if (!event.dataTransfer.types.includes("Files")) return;
        event.preventDefault();
        if (!saving && !source) setDragging(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setDragging(false);
      }}
      onDrop={(event) => {
        event.preventDefault();
        setDragging(false);
        if (source || saving) return;
        if (event.dataTransfer.files.length !== 1) return void toast.error("Drop one résumé at a time.");
        setSource(event.dataTransfer.files[0]);
      }}
    >
      <input
        hidden
        ref={input}
        type="file"
        aria-label="Choose résumé"
        accept=".pdf,.docx,.txt,.png,.jpg,.jpeg,.webp"
        onChange={(event) => {
          setSource(event.target.files?.[0] ?? null);
          event.target.value = "";
        }}
      />
      {dragging && (
        <div className={s.drop}>
          <CloudUpload size={48} />
          Drop your résumé here
        </div>
      )}
      <div className={s.wrap}>
        <header className={s.top}>
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back, {account.name.split(" ")[0]}.</p>
          </div>
          {dirty ? (
            <button
              className={s.primary}
              disabled={saving}
              onClick={async () => {
                changeTab(true);
                if (await save()) router.push("/builder");
              }}
            >
              Save &amp; open builder <ArrowUpRight size={17} />
            </button>
          ) : (
            <Link className={s.primary} href="/builder">
              Open builder <ArrowUpRight size={17} />
            </Link>
          )}
        </header>
        <div className={s.tabs}>
          <button aria-pressed={!editing} onClick={() => changeTab(false)}>
            <LayoutGrid size={16} />
            Overview
          </button>
          <button aria-pressed={editing} onClick={() => changeTab(true)}>
            <ContactRound size={17} />
            Profile {dirty && <i />}
          </button>
          {dirty && !editing && (
            <button className={s.edits} onClick={() => changeTab(true)}>
              Unsaved edits
            </button>
          )}
        </div>

        {editing ? (
          <>
            <div className={s.saveBar}>
              <div>
                <b>{dirty ? "Unsaved changes" : "Your profile"}</b>
                <p>Saving updates the builder{username ? " and your live portfolio" : ""}.</p>
              </div>
              <div className={s.actions}>
                {dirty ? (
                  <button
                    disabled={saving}
                    className={s.ghost}
                    onClick={() => {
                      if (window.confirm("Discard all unsaved profile changes?")) {
                        setDraft(saved);
                        setOriginalText("");
                        setError("");
                      }
                    }}
                  >
                    Discard
                  </button>
                ) : (
                  <button className={s.ghost} onClick={pick}>
                    <FileUp size={16} />
                    Import résumé
                  </button>
                )}
                <button className={s.primary} disabled={!dirty || saving} onClick={save}>
                  {saving ? <LoaderCircle size={16} className="animate-spin" /> : <Check size={16} />}{" "}
                  {saving ? "Saving…" : "Save profile"}
                </button>
              </div>
              {error && (
                <p role="alert" className={s.error}>
                  {error}
                </p>
              )}
            </div>
            {originalText && (
              <details className={s.original}>
                <summary>Compare with extracted résumé text</summary>
                <p>For reference while editing. This copy disappears when you save or leave.</p>
                <pre>{originalText}</pre>
              </details>
            )}
            <fieldset disabled={saving}>
              <ProfileEditor profile={draft} update={setDraft} paste={() => setSource("paste")} />
            </fieldset>
          </>
        ) : (
          <div className={s.overview}>
            <section className={s.hero}>
              <div className={s.illustration} aria-hidden="true">
                <div className={s.sheet}>
                  <span />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
                <div className={s.scan} />
                <ScanText size={39} />
              </div>
              <div className={s.eyebrow}>
                <ScanText size={16} /> Résumé import
              </div>
              <h2>Drop your résumé here</h2>
              <p>Fill your profile and builder in one go. Review before saving.</p>
              <div className={s.actions}>
                <button className={s.light} onClick={pick}>
                  <CloudUpload size={18} />
                  Choose file
                </button>
                <button className={s.ghost} onClick={() => setSource("paste")}>
                  Paste text
                </button>
              </div>
              <small>PDF, DOCX, TXT or image · Up to 10 MB</small>
            </section>
            <section className={s.card + " " + s.identity}>
              <div className={s.person}>
                <div className={s.avatar}>{initials}</div>
                <div>
                  <h2>{name}</h2>
                  <p>{draft.role || account.email}</p>
                </div>
              </div>
              <div>
                <div className={s.between}>
                  Profile completion <strong>{progress}%</strong>
                </div>
                <progress aria-label="Profile completion" value={progress} max={100} />
              </div>
              <button className={s.secondary} onClick={() => changeTab(true)}>
                <PenLine size={15} />
                Edit profile
              </button>
            </section>
            <PortfolioCard
              domain={domain}
              account={account}
              username={username}
              setUsername={setUsername}
              theme={saved.theme}
              hasPortfolio={!!revision}
            />
            <Insights account={account} />
          </div>
        )}
      </div>
      {source && (
        <ImportDialog
          source={source}
          current={draft}
          close={() => setSource(null)}
          apply={(next, text) => {
            setOriginalText(text);
            setDraft(next);
            setError("");
            setSource(null);
            changeTab(true);
            toast.success("Imported into your draft. Review and save when ready.");
          }}
        />
      )}
    </main>
  );
}
