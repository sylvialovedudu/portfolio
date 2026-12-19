"use client";

import Image from "next/image";
import Link from "next/link";

type Hotspot = {
  id: string;
  label: string;
  href: string;
  defaultSrc: string;
  hoverSrc: string;
  /** Exact % coordinates relative to the base keyboard SVG (614 × 371) */
  style: {
    left: string;
    top: string;
    width: string;
    height: string;
  };
};

const hotspots: Hotspot[] = [
  {
    id: "pencil",
    label: "Drawing — Lemonhead",
    href: "/lemon-head",
    defaultSrc: "/images/media/XuoAd4oD9aAMZctSKhTE14MQNpQ.png",
    hoverSrc: "/images/media/hero-pencil-hover.avif",
    style: { left: "0.72%", top: "-16.05%", width: "39.43%", height: "38.13%" },
  },
  {
    id: "wand",
    label: "Playground",
    href: "/playground",
    defaultSrc: "/images/media/5JsTz56M1IuclprRUBlzPtKZDI.png",
    hoverSrc: "/images/media/hero-wand-hover.avif",
    style: { left: "-18.28%", top: "56.33%", width: "34.98%", height: "56.55%" },
  },
  {
    id: "croissant",
    label: "About me",
    href: "/about-me",
    defaultSrc: "/images/media/2Koec1fTtNpBUF1GFJ432afQUs.png",
    hoverSrc: "/images/media/hero-croissant-hover.avif",
    style: { left: "33.82%", top: "47.89%", width: "29.73%", height: "39.47%" },
  },
  {
    id: "mouse",
    label: "Selected Work",
    href: "/#selected-work",
    defaultSrc: "/images/media/MOYty1IEdZz1Iwe223G9pvraaE.png",
    hoverSrc: "/images/media/hero-mouse-hover.avif",
    style: { left: "66.61%", top: "77.07%", width: "30.05%", height: "58.43%" },
  },
];

export function KeyboardHero() {
  return (
    <div className="relative mx-auto mt-16 mb-28 w-full max-w-[629px] px-10 lg:px-0">
      {/* Shift +9% right to visually center the full composition (wand extends -18.28% left) */}
      <div className="relative aspect-[614/371] w-full translate-x-[9%] select-none">
        <Image
          src="/images/media/iN15TXsAnuY5wHXFUmsFx89VKc.svg"
          alt="Illustrated keyboard spelling SHAPE OF ME"
          fill
          priority
          className="object-contain"
        />

        {hotspots.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            aria-label={item.label}
            style={item.style}
            className="group absolute block focus-visible:outline-2 focus-visible:outline-focus"
          >
            {/* Default illustration — locked to exact keyboard coordinates */}
            <Image
              src={item.defaultSrc}
              alt=""
              fill
              priority
              sizes="(min-width: 1280px) 260px, 40vw"
              className="object-contain transition-opacity duration-150 ease-(--ease-out) group-hover:opacity-0 group-focus-visible:opacity-0"
            />
            {/* Hover state with Figma-style blue selection border, corner handles & label pill */}
            <Image
              src={item.hoverSrc}
              alt=""
              fill
              priority
              sizes="(min-width: 1280px) 260px, 40vw"
              className="object-contain opacity-0 transition-opacity duration-150 ease-(--ease-out) group-hover:opacity-100 group-focus-visible:opacity-100"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
