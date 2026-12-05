"use client";
import { useState, type FormEvent } from "react";
import { button, consentVersion, field, guideRequest, link, publicationDetails } from "../shared";

type Profile = { displayName: string; visibility: "private" | "pending-review" | "public" };

export function ManageGuide() {
  const [key, setKey] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const [done, setDone] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function request(action: "status" | "visibility" | "delete", publish?: boolean) {
    if (busy) return;
    setBusy(true);
    setProblem("");
    setDone("");
    try {
      const result = await guideRequest<Profile | { deleted: true }>("/manage", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${key.trim()}` },
        body: JSON.stringify({ action, publish, consentVersion }),
      });
      if ("deleted" in result) {
        setProfile(null);
        setKey("");
        setDone("Your profile has been deleted.");
      } else {
        setProfile(result);
        if (action === "visibility") setDone(publish ? "Your listing request is awaiting review." : "Your profile is now private.");
      }
      setConfirmDelete(false);
    } catch (e) {
      setProblem(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally { setBusy(false); }
  }

  return (
    <div className="mt-8 max-w-2xl space-y-5 rounded-2xl border border-zinc-300 bg-zinc-50 p-5 sm:p-8">
      {!profile && <form className="space-y-4" onSubmit={(event: FormEvent<HTMLFormElement>) => { event.preventDefault(); void request("status"); }}>
        <label className="block font-semibold">Private management key
          <input type="password" className={field} value={key} onChange={(event) => setKey(event.currentTarget.value)} autoComplete="off" autoCapitalize="none" spellCheck={false} required pattern="[0-9a-f]{64}" />
        </label>
        <button type="submit" className={button} disabled={busy}>{busy ? "Checking…" : "Open my profile"}</button>
      </form>}
      {profile && <>
        <h2 className="text-xl font-bold [overflow-wrap:anywhere]">{profile.displayName}</h2>
        <p>{profile.visibility === "public" ? "Your profile is listed publicly." : profile.visibility === "pending-review" ? "Your profile isn’t public. Your listing request is awaiting review." : "Your profile is private."}</p>
        {profile.visibility === "private" ? <>
          <p className="text-sm text-zinc-700">{publicationDetails}</p>
          <button type="button" className={button} disabled={busy} onClick={() => void request("visibility", true)}>Ask to be listed publicly</button>
        </> : <button type="button" className={button} disabled={busy} onClick={() => void request("visibility", false)}>Make my profile private</button>}
        <div className="border-t border-zinc-300 pt-4">
          {!confirmDelete ? <button type="button" className={link} disabled={busy} onClick={() => setConfirmDelete(true)}>Delete my profile</button> : <>
            <p className="mb-3">Delete your profile and remove it from the directory? This can’t be undone.</p>
            <div className="flex flex-wrap gap-4">
              <button type="button" className={button} disabled={busy} onClick={() => void request("delete")}>Yes, delete profile</button>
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
