import { type Context, consentVersion, enabled, forbidden, invalid, manageHash, notFound, offline, profileDetails, rateLimit, readJson, sameOrigin, success } from "../../../../server/guide-directory";

type Profile = {
  displayName: string;
  languages: string;
  bio: string;
  publish: number;
  approved: number;
};

const columns = `display_name AS displayName, languages, bio,
  (consent_at IS NOT NULL AND COALESCE(consent_version, '') = ?) AS publish,
  (approved_at IS NOT NULL) AS approved`;

function profileResponse(profile: Profile | null) {
  return profile ? success({
    displayName: profile.displayName,
    languages: profile.languages,
    bio: profile.bio,
    visibility: !profile.publish ? "private" : profile.approved ? "public" : "pending-review",
  }) : notFound();
}

function only(body: Record<string, unknown>, ...keys: string[]) {
  return Object.keys(body).every((key) => key === "action" || keys.includes(key));
}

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
    if (!body) return invalid();
    if (body.action === "delete") {
      if (!only(body)) return invalid();
      const deleted = await db.prepare("DELETE FROM guide_directory_profiles WHERE management_hash = ? RETURNING id")
        .bind(hash).first<{ id: string }>();
      return deleted ? success({ deleted: true }) : notFound();
    }
    if (body.action === "visibility") {
      if (!only(body, "publish", "consentVersion") || typeof body.publish !== "boolean" || body.consentVersion !== consentVersion) return invalid();
      const changed = await db.prepare(`UPDATE guide_directory_profiles
        SET consent_at = ?, consent_version = ?, approved_at = NULL
        WHERE management_hash = ? RETURNING ${columns}`)
        .bind(body.publish ? Math.floor(Date.now() / 1000) : null, body.publish ? consentVersion : null, hash, consentVersion)
        .first<Profile>();
      return profileResponse(changed);
    }
    if (body.action === "details") {
      if (!only(body, "displayName", "languages", "bio")) return invalid();
      const details = profileDetails(body);
      if (!details) return invalid();
      const values = [details.displayName, details.languages, details.bio] as const;
      const changed = await db.prepare(`UPDATE guide_directory_profiles
        SET display_name = ?, languages = ?, bio = ?,
          approved_at = CASE WHEN display_name = ? AND languages = ? AND bio = ? THEN approved_at ELSE NULL END,
          public_details_revision = CASE WHEN display_name = ? AND languages = ? AND bio = ?
            THEN public_details_revision ELSE public_details_revision + 1 END
        WHERE management_hash = ? RETURNING ${columns}`)
        .bind(...values, ...values, ...values, hash, consentVersion).first<Profile>();
      return profileResponse(changed);
    }
    if (body.action === "status") {
      if (!only(body)) return invalid();
      const profile = await db.prepare(`SELECT ${columns}
        FROM guide_directory_profiles WHERE management_hash = ?`)
        .bind(consentVersion, hash).first<Profile>();
      return profileResponse(profile);
    }
    return invalid();
  } catch {
    return offline();
  }
}
