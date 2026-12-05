import type { Metadata } from "next";
import { GuidePage, link, subtitle } from "../shared";

export const metadata: Metadata = {
  title: "Guide profile data | Real Paris Tours",
};

export default function GuideDataPage() {
  return (
    <GuidePage title="Guide profile data">
      <div className="max-w-2xl space-y-5 leading-relaxed text-zinc-800">
        <p className={subtitle}>Real Paris Tours uses the information you provide to review your request and contact you about guiding with us.</p>
        <p>We store the invited address and a fingerprint of a private, expiring invitation code. We remove the invited address from the invitation record when it’s redeemed. We ask for a display name, contact email the languages you guide in, your self-reported carte professionnelle de guide-conférencier status, and which tours interest you. Your licence status and tour interests stay private; we don’t collect a licence number or copy at signup. A short bio is optional. We use a private management key, stored in a form that cannot be read back, to let you edit listing details, change visibility or delete your profile.</p>
        <p>Profiles start private. If you ask to be listed, Real Paris Tours first reviews your profile. Only your display name, guiding languages and bio can appear in the public directory. Your contact email and management key are never listed. You can withdraw permission to be listed without withdrawing your registration.</p>
        <p>You can use your management key to edit your display name, guiding languages or bio, or to unlist or delete your profile. Changes to a public listing need a fresh review before it reappears. For corrections to other details, contact us. For other data requests or questions, <a className={link} href="mailto:info@realparis.tours">email Real Paris Tours</a>. You also have the right to make a complaint to the <a className={link} href="https://www.cnil.fr/">CNIL</a>.</p>
      </div>
    </GuidePage>
  );
}
