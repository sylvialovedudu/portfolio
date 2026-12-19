import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Card } from "./card";
import { TagList } from "./tag";

export type WorkCardProps = {
  index: number;
  total: number;
  title: string;
  tags: string[];
  image: string;
  imageAlt?: string;
  href: string;
  className?: string;
};

/** "My Selected Work" row: image left, index + title + tags right. */
export function WorkCard({ index, total, title, tags, image, imageAlt = "", href, className }: WorkCardProps) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <Link href={href} className={cn("group block", className)} data-cursor="View Project">
      <Card interactive className="grid gap-6 p-2 md:grid-cols-[1.35fr_1fr] md:items-center md:gap-8">
        <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(min-width: 1200px) 600px, (min-width: 810px) 55vw, 100vw"
            className="object-cover transition-transform duration-(--duration-slow) ease-(--ease-out) group-hover:scale-[1.02]"
          />
        </div>
        <div className="flex flex-col gap-5 px-4 pb-6 md:px-0 md:pr-8 md:pb-0">
          <p className="flex items-baseline gap-1.5">
            <span className="type-h2 text-heading">{pad(index)}</span>
            <span className="type-body-sm text-muted">/ {pad(total)}</span>
          </p>
          <h3 className="type-h3 text-heading">{title}</h3>
          <TagList tags={tags} />
        </div>
      </Card>
    </Link>
  );
}
