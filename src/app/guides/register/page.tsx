import type { Metadata } from "next";
import Link from "next/link";
import { GuideRegistration } from "./register";
import { GuidePage, link, subtitle } from "../shared";

export const metadata: Metadata = {
  title: "Register as a guide | Real Paris Tours",
  description: "Accept your invitation to create a Real Paris Tours guide profile. Your profile starts private, and listing it is optional.",
};

export default function RegisterAsGuide() {
  return (
    <GuidePage title="Register as a guide">
      <p className={subtitle}>Guide registration is by invitation only. If you’ve been invited, tell us how you guide and what you like showing people. We’re building a tour company where guides know the rate before they take a tour and have a say in how it runs.</p>
      <p className="mt-4 max-w-2xl leading-relaxed text-zinc-700">Registering creates a guide profile for review. It doesn’t commit you to work, give you access to jobs or require you to appear on our website.</p>
      <GuideRegistration />
      <p className="mt-8"><Link className={link} href="/guides/manage/">Already registered? Manage your profile</Link></p>
    </GuidePage>
  );
}
