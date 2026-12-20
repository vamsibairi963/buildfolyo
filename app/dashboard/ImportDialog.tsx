import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, LoaderCircle, LockKeyhole, ScanText, X } from "lucide-react";
import { parseResume } from "@/lib/resume/parse";
import { applyImport, reviewFields, type Field } from "@/lib/resume/review";
import type { Profile } from "@/lib/profile";
import s from "./dashboard.module.css";

type Props = {
  current: Profile;
  source: File | "paste";
  close: () => void;
  apply: (profile: Profile, text: string) => void;
};
function describe(value: string | unknown[] = "") {
  if (typeof value === "string") return value;
  if (typeof value[0] === "string") return value.join(", ");
  return value
    .map((item) =>
      Object.values(item as object)
        .filter((v) => (Array.isArray(v) ? v.length : !!v))
        .join(" · "),
    )
    .join("\n\n");
}

export default function ImportDialog({ current, source, close, apply }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [status, setStatus] = useState(source === "paste" ? "" : "Opening document…");
  const [raw, setRaw] = useState("");
  const [scan, setScan] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [error, setError] = useState("");
  const [keepLists, setKeepLists] = useState(true);
  const [parsed, setParsed] = useState<Profile>();
  const [selected, setSelected] = useState<Field[]>([]);
  const rows = parsed ? reviewFields(current, parsed) : [];
  const pdf = source !== "paste" && /\.pdf$/i.test(source.name);

  const analyze = useCallback(
    (text: string) => {
      try {
        const profile = parseResume(text);
        const matches = reviewFields(current, profile);
        if (!matches.length)
          throw new Error("No fields recognized. Check the text below or paste your résumé.");
        setSelected(matches.map((row) => row.key));
        setParsed(profile);
        setError("");
      } catch (e) {
        setError(e instanceof Error ? e.message : "We couldn’t read this résumé.");
        setParsed(undefined);
      }
    },
    [current],
  );
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  useEffect(() => {
    if (source === "paste") return;
    const controller = new AbortController();
    const { signal } = controller;
    const progress = (message: string) => {
      if (!signal.aborted) setStatus(message);
    };
    import("@/lib/resume/read")
      .then(({ readResume }) => readResume(source, progress, signal, scan))
      .then(({ text, scanned }) => {
        if (signal.aborted) return;
        setRaw(text);
        setScanned(scanned);
        analyze(text);
      })
      .catch((e) => {
        if (signal.aborted) return;
        setParsed(undefined);
        setError(
          e instanceof Error &&
            /^(Choose |This |Import up|Please |Unlock |The expanded|Unable to read)/.test(e.message)
            ? e.message
            : "This file couldn’t be read. Try another file or paste your résumé below.",
        );
      })
      .finally(() => progress(""));
    return () => controller.abort();
  }, [source, scan, analyze]);

  return (
    <dialog
      ref={dialog}
      className={s.modal + " ph-no-capture"}
      onCancel={close}
      aria-labelledby="import-title"
    >
      <header className={s.between}>
        <h2 id="import-title">
          <ScanText />
          {status ? "Reading résumé" : parsed ? "Review import" : "Résumé text"}
        </h2>
        <button aria-label="Close import" onClick={close}>
          <X size={19} />
        </button>
      </header>
      <div className={s.scroll}>
        {status ? (
          <div role="status" className={s.busy}>
            <LoaderCircle className="animate-spin" />
            {status}
          </div>
        ) : (
          <>
            {error && (
              <p role="alert" className={s.error}>
                {error}
              </p>
            )}
            {parsed ? (
              <>
                <p>
                  {scanned && "Scanned with English OCR. Double-check names and dates. "}Select the fields to
                  use. Saving publishes portfolio fields. Private fields stay in your account.
                </p>
                {rows.some((r) => Array.isArray(r.previous) && r.previous.length) && (
                  <label className={s.keep}>
                    <input
                      type="checkbox"
                      checked={keepLists}
                      onChange={(e) => setKeepLists(e.target.checked)}
                    />
                    {keepLists
                      ? "Keep existing list entries and add new ones"
                      : "Replace selected lists with imported entries"}
                  </label>
                )}
                <div className={s.between}>
                  <small>
                    {selected.length} of {rows.length} selected
                  </small>
                  <button
                    className={s.link}
                    onClick={() => setSelected(selected.length === rows.length ? [] : rows.map((r) => r.key))}
                  >
                    {selected.length === rows.length ? "Clear all" : "Select all"}
                  </button>
                </div>
                {rows.map(({ key, label, privateField, value, previous }) => (
                  <label className={s.review} key={key}>
                    <input
                      type="checkbox"
                      checked={selected.includes(key)}
                      onChange={(e) =>
                        setSelected(e.target.checked ? [...selected, key] : selected.filter((k) => k !== key))
                      }
                    />
                    <span>
                      <b>
                        {label} {Array.isArray(value) && " (" + value.length + ")"}
                        {privateField && <small> · Private</small>}
                      </b>
                      <span>{describe(value)}</span>
                      {!!previous?.length && describe(previous) !== describe(value) && (
                        <small>
                          {Array.isArray(previous)
                            ? (keepLists ? "Keeping " : "Replacing ") + previous.length + " existing entries"
                            : "Currently “" + previous + "”"}
                        </small>
                      )}
                    </span>
                  </label>
                ))}
              </>
            ) : (
              <>
                <p>Include section headings such as Experience, Education and Skills for better results.</p>
                <textarea
                  aria-label="Résumé text"
                  value={raw}
                  rows={13}
                  placeholder="Paste your résumé here…"
                  onChange={(e) => setRaw(e.target.value)}
                />
              </>
            )}
            <div className={s.between}>
              {parsed && (
                <button className={s.link} onClick={() => setParsed(undefined)}>
                  Edit extracted text
                </button>
              )}
              {pdf && !scan && (
                <button
                  className={s.link}
                  onClick={() => {
                    setStatus("Starting scan…");
                    setScan(true);
                  }}
                >
                  Rescan with OCR
                </button>
              )}
            </div>
          </>
        )}
      </div>
      <footer className={s.between}>
        <small>
          <LockKeyhole size={13} />
          Processed on this device
        </small>
        {status ? (
          <button className={s.secondary} onClick={close}>
            Cancel
          </button>
        ) : parsed ? (
          <button
            disabled={!selected.length}
            className={s.primary}
            onClick={() => apply(applyImport(current, parsed, selected, keepLists), raw)}
          >
            <Check size={16} />
            Apply to profile
          </button>
        ) : (
          <button className={s.primary} disabled={!raw.trim()} onClick={() => analyze(raw)}>
            Review fields <ArrowRight size={16} />
          </button>
        )}
      </footer>
    </dialog>
  );
}
