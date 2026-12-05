import type { Metadata } from "next";
import Link from "next/link";
import { GuideDirectory } from "./directory";
import { GuidePage, link, subtitle } from "./shared";

export const metadata: Metadata = {
  title: "Meet our guides | Real Paris Tours",
  description: "Meet the people who bring Real Paris Tours to life, from bike rides along the Seine to neighbourhood walks.",
};

export default function MeetOurGuides() {
  return (
    <GuidePage title="Meet our guides">
      <p className={subtitle}>A good tour depends on the person telling the story. Our guides bring their own interests, routes and way of seeing Paris.</p>
      <GuideDirectory />
      <p className="mt-10"><Link className={link} href="/guides/register/">Already invited? Create your guide profile.</Link></p>
    </GuidePage>
  );
}
