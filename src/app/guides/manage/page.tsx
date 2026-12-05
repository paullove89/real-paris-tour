import type { Metadata } from "next";
import { ManageGuide } from "./manage";
import { GuidePage, subtitle } from "../shared";

export const metadata: Metadata = {
  title: "Manage your guide profile | Real Paris Tours",
  robots: { index: false, follow: false },
};

export default function ManageGuidePage() {
  return (
    <GuidePage title="Manage your guide profile">
      <p className={subtitle}>Use the private management key from registration to edit the details shown on Meet our guides, choose whether to appear there, or delete your profile. This is separate from the guide app.</p>
      <ManageGuide />
    </GuidePage>
  );
}
