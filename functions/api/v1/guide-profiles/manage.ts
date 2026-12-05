import { type Context, consentVersion, enabled, forbidden, invalid, manageHash, notFound, offline, rateLimit, readJson, sameOrigin, success } from "../../../../server/guide-directory";

type Profile = {
  displayName: string;
  publish: number;
  approved: number;
};

export async function onRequestPost(context: Context) {
  if (!enabled(context)) return offline();
  if (!sameOrigin(context)) return forbidden();
  const { request, env } = context;
  const db = env.DB!;
  try {
    const blocked = await rateLimit(context, "manage");
    if (blocked) return blocked;
    const hash = await manageHash(request);
    if (!hash) return notFound();
    const body = await readJson(request);
    if (!body || Object.keys(body).some((k) => !["action", "publish", "consentVersion"].includes(k))) return invalid();
    if (body.action === "delete") {
      const deleted = await db.prepare("DELETE FROM guide_directory_profiles WHERE management_hash = ? RETURNING id")
        .bind(hash).first<{ id: string }>();
      return deleted ? success({ deleted: true }) : notFound();
    }
    if (body.action === "visibility") {
      if (typeof body.publish !== "boolean" || body.consentVersion !== consentVersion) return invalid();
      const changed = await db.prepare(`UPDATE guide_directory_profiles
        SET consent_at = ?, consent_version = ?, approved_at = NULL
        WHERE management_hash = ? RETURNING display_name AS displayName`)
        .bind(body.publish ? Math.floor(Date.now() / 1000) : null, body.publish ? consentVersion : null, hash)
        .first<{ displayName: string }>();
      return changed
        ? success({ displayName: changed.displayName, visibility: body.publish ? "pending-review" : "private" })
        : notFound();
    }
    if (body.action === "status") {
      const profile = await db.prepare(`SELECT display_name AS displayName,
        (consent_at IS NOT NULL AND COALESCE(consent_version, '') = ?) AS publish,
        (approved_at IS NOT NULL) AS approved
        FROM guide_directory_profiles WHERE management_hash = ?`)
        .bind(consentVersion, hash).first<Profile>();
      return profile ? success({ displayName: profile.displayName,
        visibility: !profile.publish ? "private" : profile.approved ? "public" : "pending-review" }) : notFound();
    }
    return invalid();
  } catch {
    return offline();
  }
}
