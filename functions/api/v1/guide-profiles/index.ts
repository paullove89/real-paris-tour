import { guidingLicenseOptions, tourInterestOptions } from "../../../../src/app/guides/options";
import { type Context, consentVersion, enabled, error, forbidden, hashKey, invalid, makeKey, offline, rateLimit, readJson, sameOrigin, success } from "../../../../server/guide-directory";

type PublicProfile = { displayName: string; languages: string; bio: string };

export async function onRequestGet(context: Context) {
  if (!enabled(context)) return offline();
  try {
    const { results } = await context.env.DB!.prepare(`SELECT display_name AS displayName, languages, bio
      FROM guide_directory_profiles
      WHERE consent_at IS NOT NULL AND consent_version = ? AND approved_at IS NOT NULL
      ORDER BY display_name, id LIMIT 100`).bind(consentVersion).all<PublicProfile>();
    return success(results);
  } catch {
    return offline();
  }
}

function clean(value: unknown, min: number, max: number) {
  if (typeof value !== "string") return null;
  const field = value.trim();
  if (field.length < min || field.length > max || /[\u0000-\u0008\u000b-\u001f\u007f]/u.test(field)) return null;
  return field;
}

export async function onRequestPost(context: Context) {
  if (!enabled(context)) return offline();
  if (!sameOrigin(context)) return forbidden();
  const { request, env } = context;
  try {
    const blocked = await rateLimit(context, "register");
    if (blocked) return blocked;
    const body = await readJson(request);
    if (!body || Object.keys(body).some((k) => !["displayName", "email", "inviteCode", "languages", "bio", "guidingLicense", "tourInterests", "publish", "consentVersion"].includes(k))) return invalid();
    const displayName = clean(body.displayName, 1, 80);
    const email = clean(body.email, 3, 254)?.toLowerCase();
    const inviteCode = clean(body.inviteCode, 64, 64)?.toLowerCase();
    const invalidInvite = () => error(400, "invalid_invitation", "We couldn’t accept this invitation. Check the code and invited email, or ask Real Paris Tours for a new invitation.");
    if (!inviteCode || !/^[0-9a-f]{64}$/.test(inviteCode)) return invalidInvite();
    const languages = clean(body.languages, 1, 120);
    const bio = clean(body.bio ?? "", 0, 500);
    if (!displayName || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !languages || bio === null) return invalid();
    if (/[\r\n\t]/.test(displayName + languages) || [displayName, languages, bio].some((value) => /[^\s@]+@[^\s@]+\.[^\s@]+/.test(value))) return invalid();
    if (typeof body.publish !== "boolean" || body.consentVersion !== consentVersion) return invalid();
    const guidingLicense = guidingLicenseOptions.find(([value]) => value === body.guidingLicense)?.[0];
    const tourInterests = body.tourInterests;
    if (!guidingLicense || !Array.isArray(tourInterests) || tourInterests.length < 1 ||
        tourInterests.length > tourInterestOptions.length || new Set(tourInterests).size !== tourInterests.length ||
        !tourInterests.every((choice) => tourInterestOptions.some(([value]) => choice === value))) return invalid();
    const key = makeKey();
    const now = Math.floor(Date.now() / 1000);
    // SQLite runs the invitation-consuming trigger in the same statement as creation.
    const created = await env.DB!.prepare(`INSERT INTO guide_directory_profiles
      (id, management_hash, display_name, contact_email, languages, bio, guiding_license, tour_interests, consent_version, consent_at, created_at, invite_hash)
      SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, invite_hash
      FROM guide_directory_invites
      WHERE invite_hash = ? AND intended_email = ? AND expires_at > unixepoch()
        AND consumed_at IS NULL AND revoked_at IS NULL
      RETURNING id`)
      .bind(crypto.randomUUID(), await hashKey(key), displayName, email, languages, bio, guidingLicense, JSON.stringify(tourInterests),
        body.publish ? consentVersion : null, body.publish ? now : null, now, await hashKey(inviteCode), email)
      .first<{ id: string }>();
    if (!created) return invalidInvite();
    return success({ managementKey: key, visibility: body.publish ? "pending-review" : "private" }, 201);
  } catch {
    return error(503, "not_available", "We could not confirm your signup. Please contact Real Paris Tours before resubmitting.");
  }
}
