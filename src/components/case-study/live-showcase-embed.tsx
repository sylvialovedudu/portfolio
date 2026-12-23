import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowUpRightIcon } from "@/components/ui/icons";

export function LiveShowcaseEmbed({
  url,
  previewSrc,
  previewAlt,
}: {
  url: string;
  previewSrc: string;
  previewAlt: string;
}) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-border-strong bg-surface">
      {/* Compact chrome bar */}
      <div className="flex items-center gap-2.5 border-b border-border bg-surface-raised px-4 py-3 md:px-5">
        <div className="flex items-center gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-ink-200" />
          <span className="size-2.5 rounded-full bg-ink-200" />
          <span className="size-2.5 rounded-full bg-ink-200" />
        </div>
        <span className="type-caption truncate text-muted">
          {url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
        </span>
      </div>

      {/* Preview stage */}
      <div className="relative aspect-[16/10] w-full bg-white md:min-h-[540px]">
        <Image
          src={previewSrc}
          alt={previewAlt}
          fill
          sizes="(min-width: 1200px) 840px, 100vw"
          className="object-cover object-top"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-ink-900/20 p-6 backdrop-blur-[2px]">
          <Button variant="primary" href={url} icon={<ArrowUpRightIcon size={16} />}>
            Launch interactive showcase
          </Button>
        </div>
      </div>
    </div>
  );
}
