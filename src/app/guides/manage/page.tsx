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
      <p className={subtitle}>Use the private management key from registration to check your profile, choose whether to appear on the site, or delete it.</p>
      <ManageGuide />
    </GuidePage>
  );
}
