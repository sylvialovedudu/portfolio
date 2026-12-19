import Link from "next/link";
import type { ReactNode } from "react";
import { Card } from "./card";

/** "My Impact & Outcomes" card: accent icon, outcome headline, "View project". */
export function ImpactCard({ icon, title, href }: { icon: ReactNode; title: string; href: string }) {
  return (
    <Link
      href={href}
      className="group block rounded-md transition-transform duration-(--duration-fast) ease-(--ease-out) hover-fine:scale-[1.025] active:scale-[0.985]"
    >
      <Card interactive className="flex h-full min-h-[9rem] flex-col gap-4 p-4 lg:min-h-[9rem]">
        <span className="size-6">{icon}</span>
        <p className="type-h5 text-heading">{title}</p>
        <span className="type-body-sm mt-auto text-body">View project</span>
      </Card>
    </Link>
  );
}
