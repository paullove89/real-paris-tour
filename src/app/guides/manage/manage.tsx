"use client";
import { useState, type FormEvent } from "react";
import { button, consentVersion, field, guideRequest, link, publicationDetails } from "../shared";

type PublicDetails = { displayName: string; languages: string; bio: string };
type Profile = PublicDetails & { visibility: "private" | "pending-review" | "public" };

type ManageAction = { action: "status" | "delete" }
  | { action: "visibility"; publish: boolean; consentVersion: string }
  | ({ action: "details" } & PublicDetails);

export function ManageGuide() {
  const [key, setKey] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const [done, setDone] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function request(parameters: ManageAction) {
    if (busy) return;
    setBusy(true);
    setProblem("");
    setDone("");
    try {
      const result = await guideRequest<Profile | { deleted: true }>("/manage", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${key.trim()}` },
        body: JSON.stringify(parameters),
      });
      if ("deleted" in result) {
        setProfile(null);
        setKey("");
        setDone("Your profile has been deleted.");
      } else {
        setProfile(result);
        if (parameters.action === "visibility") setDone(parameters.publish ? "Your listing request is awaiting review." : "Your profile is now private.");
        if (parameters.action === "details") setDone(result.visibility === "pending-review"
          ? "Details saved. Your listing is not public while we review it."
          : "Details saved.");
      }
      setConfirmDelete(false);
    } catch (e) {
      setProblem(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <div className="mt-8 max-w-2xl space-y-5 rounded-2xl border border-zinc-300 bg-zinc-50 p-5 sm:p-8">
      {!profile && <form className="space-y-4" onSubmit={(event: FormEvent<HTMLFormElement>) => { event.preventDefault(); void request({ action: "status" }); }}>
        <label className="block font-semibold">Private management key
          <input type="password" className={field} value={key} onChange={(event) => setKey(event.currentTarget.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} required pattern="[0-9a-f]{64}" />
        </label>
        <button type="submit" className={button} disabled={busy}>{busy ? "Checking…" : "Open my profile"}</button>
      </form>}
      {profile && <>
        <h2 className="text-xl font-bold [overflow-wrap:anywhere]">{profile.displayName}</h2>
        <p>{profile.visibility === "public" ? "Your profile is listed publicly." : profile.visibility === "pending-review" ? "Your profile isn’t public. Your listing request is awaiting review." : "Your profile is private."}</p>
        <form method="post" className="space-y-4 rounded-xl border border-zinc-300 bg-white p-4" onSubmit={(event: FormEvent<HTMLFormElement>) => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          void request({ action: "details", displayName: String(fields.get("displayName") ?? ""), languages: String(fields.get("languages") ?? ""), bio: String(fields.get("bio") ?? "") });
        }} key={JSON.stringify([profile.displayName, profile.languages, profile.bio])}>
          <h3 className="text-lg font-semibold">Details for Meet our guides</h3>
          <p className="text-sm text-zinc-700">If you edit a public listing, we’ll take it down while we review the new details. Private profiles stay private.</p>
          <label className="block font-semibold">Display name
            <input className={field} name="displayName" autoComplete="nickname" defaultValue={profile.displayName} maxLength={80} required />
          </label>
          <label className="block font-semibold">Languages you guide in
            <input className={field} name="languages" defaultValue={profile.languages} maxLength={120} required />
          </label>
          <label className="block font-semibold">Short bio (optional)
            <textarea className={field} name="bio" defaultValue={profile.bio} rows={4} maxLength={500} aria-describedby="manage-guide-bio-hint" />
          </label>
          <p className="text-sm text-zinc-700" id="manage-guide-bio-hint">Leave out email addresses, phone numbers, addresses and information about other people.</p>
          <button type="submit" className={button} disabled={busy}>{busy ? "Working…" : "Save profile details"}</button>
        </form>
        {profile.visibility === "private" ? <>
          <p className="text-sm text-zinc-700">{publicationDetails}</p>
          <button type="button" className={button} disabled={busy} onClick={() => void request({ action: "visibility", publish: true, consentVersion })}>Ask to be listed publicly</button>
        </> : <button type="button" className={button} disabled={busy} onClick={() => void request({ action: "visibility", publish: false, consentVersion })}>Make my profile private</button>}
        <div className="border-t border-zinc-300 pt-4">
          {!confirmDelete ? <button type="button" className={link} disabled={busy} onClick={() => setConfirmDelete(true)}>Delete my profile</button> : <>
            <p className="mb-3">Delete your profile and remove it from the directory? This can’t be undone.</p>
            <div className="flex flex-wrap gap-4">
              <button type="button" className={button} disabled={busy} onClick={() => void request({ action: "delete" })}>Yes, delete profile</button>
              <button type="button" className={link} disabled={busy} onClick={() => setConfirmDelete(false)}>Keep profile</button>
            </div>
          </>}
        </div>
        <button type="button" className={link} disabled={busy} onClick={() => { setProfile(null); setKey(""); setDone(""); setProblem(""); setConfirmDelete(false); }}>Leave profile management</button>
      </>}
      {problem && <p role="alert" className="font-semibold text-red-800">{problem}</p>}
      {done && <p role="status" className="font-semibold">{done}</p>}
      <p className="text-sm text-zinc-700">Lost your key? <a className={link} href="mailto:info@realparis.tours">Contact Real Paris Tours</a>. Don’t send an existing key by email.</p>
    </div>
  );
}
