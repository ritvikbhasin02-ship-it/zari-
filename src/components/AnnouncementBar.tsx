import Link from "next/link";
import { siteConfig } from "@/site.config";

export function AnnouncementBar() {
  return (
    <div className="on-dark bg-green text-white">
      <p className="wrap flex items-center justify-center gap-3 py-2.5 text-center text-[0.72rem] font-medium uppercase tracking-[0.18em]">
        <span>{siteConfig.flags.isLive ? "Small runs. Natural fabrics. Made in India." : "Our first collection is on its way"}</span>
        <span aria-hidden="true" className="hidden h-3 w-px bg-white/40 sm:block" />
        <Link href="/early-access" className="link-u hidden sm:inline">Join early access</Link>
      </p>
    </div>
  );
}
