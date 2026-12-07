import { siteConfig, givingPledge } from "@/site.config";

export function GivingStrip() {
  return (
    <section aria-label="Giving" className="on-dark bg-bottle text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <p className="max-w-2xl font-display text-2xl md:text-3xl">{givingPledge}</p>
        {siteConfig.trustUrl && (
          <a href={siteConfig.trustUrl} rel="noopener" className="btn btn-line">
            About {siteConfig.trustName}
          </a>
        )}
      </div>
    </section>
  );
}
