import { siteConfig, givingPledge } from "@/site.config";
import { Rule } from "./Art";

export function GivingStrip() {
  return (
    <section aria-label="Giving" className="on-dark bg-green text-white">
      <div className="wrap grid items-center gap-8 py-16 md:grid-cols-[1fr_auto] md:py-20">
        <div>
          <p className="eyebrow text-greige">Giving</p>
          <p className="mt-5 max-w-3xl font-display text-3xl leading-tight md:text-5xl">{givingPledge}</p>
          <Rule className="mt-7" />
        </div>
        {siteConfig.trustUrl && (
          <a href={siteConfig.trustUrl} rel="noopener" className="btn btn-line justify-self-start md:justify-self-end">
            About {siteConfig.trustName}
          </a>
        )}
      </div>
    </section>
  );
}
