import { siteConfig } from "@/site.config";

export function PreviewRibbon() {
  if (!siteConfig.flags.showPreviewRibbon) return null;
  return (
    <div className="fixed bottom-4 left-4 z-50 border border-ivory bg-ink px-3 py-1 text-xs font-semibold uppercase tracking-widest text-ivory">
      Preview
    </div>
  );
}
