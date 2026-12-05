"use client";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { guidingLicenseOptions, tourInterestOptions } from "../options";
import { button, consentVersion, field, guideRequest, link, publicationDetails } from "../shared";

type Created = { managementKey: string; visibility: "private" | "pending-review" };

export function GuideRegistration() {
  const [status, setStatus] = useState<"checking" | "ready" | "offline">("checking");
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const [profile, setProfile] = useState<Created | null>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    guideRequest("", { signal: controller.signal }).then(() => setStatus("ready")).catch(() => {
      if (!controller.signal.aborted) setStatus("offline");
    });
    return () => controller.abort();
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const values = new FormData(event.currentTarget);
    if (values.getAll("tourInterests").length === 0) { setProblem("Choose at least one tour interest."); return; }
    setBusy(true);
    setProblem("");
    try {
      setProfile(await guideRequest<Created>("", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ displayName: values.get("displayName"), email: values.get("email"), inviteCode: values.get("inviteCode"), languages: values.get("languages"), bio: values.get("bio"), guidingLicense: values.get("guidingLicense"), tourInterests: values.getAll("tourInterests"), publish: values.has("publish"), consentVersion }),
      }));
    } catch (e) {
      setProblem(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }
  if (status === "checking") return <p className="mt-8" role="status">Checking whether registration is open…</p>;
  if (status === "offline") return <p className="mt-8 rounded-2xl bg-zinc-100 p-6">Guide registration is by invitation only. If you already have an invitation and need help, <a className={link} href="mailto:info@realparis.tours">contact Real Paris Tours</a>.</p>;
  if (profile) return (
    <section aria-labelledby="registration-done" className="mt-8 max-w-2xl rounded-2xl border border-zinc-300 p-6">
      <h2 id="registration-done" className="text-xl font-bold">Profile created</h2>
      <p className="mt-2" role="status">{profile.visibility === "pending-review" ? "Your listing request is awaiting review. Your profile is not public yet." : "Your profile is private."}</p>
      <label className="mt-4 block font-semibold">Your private management key
        <input className={field + " font-mono"} value={profile.managementKey} readOnly onFocus={(event) => event.currentTarget.select()} />
      </label>
      <p className="mt-2 text-sm text-zinc-700">Save this somewhere safe before leaving this page. Anyone with this key can edit your listing details, change visibility or delete your profile. It is not emailed and won’t be shown again.</p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button className={button} type="button" onClick={async () => {
          try { await navigator.clipboard.writeText(profile.managementKey); setCopied(true); }
          catch { setCopied(false); }
        }}>{copied ? "Key copied" : "Copy private key"}</button>
        <Link className={link} href="/guides/manage/">Manage visibility</Link>
      </div>
    </section>
  );
  return (
    <form method="post" onSubmit={submit} className="mt-8 max-w-2xl space-y-5 rounded-2xl border border-zinc-300 bg-zinc-50 p-5 sm:p-8">
      <p className="text-sm text-zinc-700">All fields are required unless marked optional.</p>
      <label className="block font-semibold">Private invitation code
        <input className={field + " font-mono"} name="inviteCode" type="password" autoComplete="off" autoCapitalize="none" spellCheck={false} minLength={64} maxLength={70} required aria-describedby="guide-invite-hint" />
      </label>
      <p className="text-sm text-zinc-700" id="guide-invite-hint">Use the single-use code and the email address from your invitation. Don’t share your code.</p>
      <label className="block font-semibold">Display name
        <input className={field} name="displayName" autoComplete="nickname" maxLength={80} required />
      </label>
      <label className="block font-semibold">Contact email (always private)
        <input className={field} name="email" type="email" autoComplete="email" maxLength={254} required />
      </label>
      <label className="block font-semibold">Languages you guide in
        <input className={field} name="languages" maxLength={120} required />
      </label>
      <label className="block font-semibold">A short bio (optional)
        <textarea className={field} name="bio" maxLength={500} rows={4} aria-describedby="guide-bio-hint" />
      </label>
      <p id="guide-bio-hint" className="text-sm text-zinc-700">What do you like showing people? Leave out phone numbers, addresses and information about other people.</p>
      <fieldset className="rounded-xl border border-zinc-300 bg-white p-4">
        <legend className="px-1 font-semibold">Do you hold a carte professionnelle de guide-conférencier?</legend>
        <p id="guide-licence-hint" className="mb-3 text-sm text-zinc-700">This is private and self-reported. Please don’t send a card number or document. We’ll confirm credentials separately where needed.</p>
        <div className="space-y-2">{guidingLicenseOptions.map(([value, label]) => (
          <label key={value} className="flex items-start gap-3">
            <input className="mt-1 h-5 w-5 shrink-0" name="guidingLicense" type="radio" value={value} required aria-describedby="guide-licence-hint" />
            <span>{label}</span>
          </label>
        ))}</div>
      </fieldset>
      <fieldset className="rounded-xl border border-zinc-300 bg-white p-4">
        <legend className="px-1 font-semibold">Which tours would you like to guide?</legend>
        <p id="guide-tour-hint" className="mb-3 text-sm text-zinc-700">Pick at least one. These choices stay private and don’t commit you to any work.</p>
        <div className="space-y-2">{tourInterestOptions.map(([value, label]) => (
          <label key={value} className="flex items-start gap-3">
            <input className="mt-1 h-5 w-5 shrink-0" name="tourInterests" type="checkbox" value={value} aria-describedby="guide-tour-hint" />
            <span>{label}</span>
          </label>
        ))}</div>
      </fieldset>
      <fieldset className="rounded-xl border border-zinc-300 bg-white p-4">
        <legend className="px-1 font-semibold">Public listing (optional)</legend>
        <label className="flex items-start gap-3 font-semibold">
          <input className="mt-1 h-5 w-5 shrink-0" name="publish" type="checkbox" aria-describedby="guide-public-hint" />
          <span>I’d like my guide profile listed on Meet our guides after review.</span>
        </label>
        <p id="guide-public-hint" className="mt-2 text-sm leading-relaxed text-zinc-700">{publicationDetails} Staying private doesn’t affect your registration.</p>
      </fieldset>
      <p className="text-sm leading-relaxed text-zinc-700">Real Paris Tours uses your details to review your registration and contact you about guiding. To correct your details or ask about your data, <a className={link} href="mailto:info@realparis.tours">contact us</a>. <Link className={link} href="/guides/data/">How guide profile data is used</Link>.</p>
      {problem && <p role="alert" className="font-semibold text-red-800">{problem}</p>}
      <button className={button} type="submit" disabled={busy}>{busy ? "Creating profile…" : "Create guide profile"}</button>
    </form>
  );
}
