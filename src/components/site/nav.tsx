"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { navLinks } from "@/content/site";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

type HeaderMode = "top" | "floating" | "hidden";

export function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<HeaderMode>("top");
  const lastY = useRef(0);

  // Reset mobile menu and header state on route change, and ensure /#selected-work centers cleanly.
  useEffect(() => {
    setOpen(false);
    setMode(window.scrollY <= 64 ? "top" : "floating");
    lastY.current = window.scrollY;
    if (pathname === "/" && window.location.hash === "#selected-work") {
      requestAnimationFrame(() => {
        const el = document.getElementById("selected-work");
        if (el) el.scrollIntoView({ block: "start" });
      });
    }
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Reference: dhrupad.site — transparent at top, gently fades up (-14px) on scroll down,
  // and floats back in (-18px -> 0, 550ms) with a frosted backdrop on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (open) {
        setMode(y <= 64 ? "top" : "floating");
      } else if (y <= 64) {
        setMode("top");
      } else if (delta > 6) {
        setMode("hidden");
      } else if (delta < -6) {
        setMode("floating");
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  const isActive = (href: string) => href !== "/#selected-work" && pathname === href;
  const isPlayground = pathname === "/playground";
  const isHidden = !isPlayground && mode === "hidden" && !open;
  const isFloating = isPlayground || mode === "floating" || open;

  return (
    <header
      className={cn(
        "z-50 h-(--spacing-nav)",
        isPlayground ? "fixed inset-x-0 top-0" : "sticky top-0",
        isPlayground
          ? "bg-[#F7F6F3]/65 backdrop-blur-md"
          : isFloating
            ? "bg-bg/88 backdrop-blur-[14px]"
            : "bg-transparent",
        isHidden
          ? "pointer-events-none -translate-y-[14px] opacity-0 transition-[transform,opacity] duration-[450ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:translate-y-0"
          : "translate-y-0 opacity-100 transition-[transform,opacity,background-color] duration-[550ms] ease-[cubic-bezier(0.33,0.1,0.25,1)]",
      )}
    >
      <nav className="flex h-full items-center justify-between px-(--gutter) lg:px-10" aria-label="Main">
        <Link
          href="/"
          aria-label="Sylvia Leung — home"
          onClick={() => {
            if (pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="transition-transform duration-(--duration-press) ease-(--ease-out) active:scale-[0.96]"
        >
          <Image src="/images/brand/logo.png" alt="" width={40} height={31} priority />
        </Link>

        {/* iPad & Desktop (>= 768px): keep all 4 nav tabs visible */}
        <ul className="hidden items-center gap-8 md:flex lg:gap-10">
          {navLinks.map((l) => (
            <li key={l.label}>
              <NavLink {...l} active={isActive(l.href)} />
            </li>
          ))}
        </ul>

        {/* Mobile toggle (< 768px only) */}
        <button
          type="button"
          className="-mr-2 grid size-10 place-items-center rounded-full text-heading active:scale-[0.94] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile panel: transition (not keyframes) so rapid toggles retarget smoothly */}
      <div
        id="mobile-menu"
        data-open={open}
        className={cn(
          "absolute inset-x-0 top-full border-b border-border bg-bg md:hidden",
          "origin-top transition-[opacity,transform] duration-(--duration-fast) ease-(--ease-out)",
          "data-[open=false]:pointer-events-none data-[open=false]:-translate-y-2 data-[open=false]:opacity-0",
        )}
        inert={!open}
      >
        <ul className="flex flex-col px-(--gutter) py-3">
          {navLinks.map((l) => (
            <li key={l.label}>
              <NavLink {...l} active={isActive(l.href)} className="block py-3 type-h5" />
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

function NavLink({
  label,
  href,
  external,
  active,
  className,
}: {
  label: string;
  href: string;
  external?: boolean;
  active?: boolean;
  className?: string;
}) {
  const classes = cn(
    "type-tag font-normal text-heading transition-colors duration-(--duration-fast) hover-fine:text-muted",
    active && "underline decoration-1 underline-offset-[6px]",
    className,
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} aria-current={active ? "page" : undefined}>
      {label}
    </Link>
  );
}
