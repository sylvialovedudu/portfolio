"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  playgroundItems,
  playgroundStickers,
  type PlaygroundItem,
} from "@/content/playground";
import { PlaygroundOverlay, type OriginRect } from "./playground-overlay";
import { cn } from "@/lib/cn";

type Point = { x: number; y: number };

const MIN_SCALE = 0.45;
const MAX_SCALE = 1.75;
const DEFAULT_SCALE = 1;

function buildInitialPositions() {
  const map: Record<string, Point> = {};
  for (const item of playgroundItems) map[item.id] = { x: item.x, y: item.y };
  for (const st of playgroundStickers) map[st.id] = { x: st.x, y: st.y };
  return map;
}

export function PlaygroundCanvas() {
  const viewportRef = useRef<HTMLDivElement>(null);

  const [selected, setSelected] = useState<PlaygroundItem | null>(null);
  const [originRect, setOriginRect] = useState<OriginRect | null>(null);
  const [pan, setPan] = useState<Point>({ x: 0, y: 0 });
  const [scale, setScale] = useState<number>(DEFAULT_SCALE);
  const [isPanning, setIsPanning] = useState(false);

  const [positions, setPositions] = useState<Record<string, Point>>(buildInitialPositions);
  const [zOrders, setZOrders] = useState<Record<string, number>>({});
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [copiedLayout, setCopiedLayout] = useState(false);
  const topZRef = useRef(10);

  const panStartRef = useRef<{ clientX: number; clientY: number; panX: number; panY: number } | null>(
    null,
  );
  const itemDragRef = useRef<{
    id: string;
    startClientX: number;
    startClientY: number;
    startItemX: number;
    startItemY: number;
    moved: boolean;
  } | null>(null);

  // Center the board at 100% zoom so the pinned yellow memo sits dead-center
  // surrounded by full-size artworks inviting exploration
  const centerAtDefault = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    setScale(DEFAULT_SCALE);
    setPan({ x: rect.width / 2, y: rect.height / 2 });
  }, []);

  useEffect(() => {
    centerAtDefault();
    const onResize = () => centerAtDefault();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [centerAtDefault]);

  // Wheel: pinch / ctrl+scroll zooms around pointer; regular scroll pans
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const pointerX = e.clientX - rect.left;
      const pointerY = e.clientY - rect.top;

      if (e.ctrlKey || e.metaKey) {
        const zoomFactor = Math.exp(-e.deltaY * 0.008);
        setScale((prevScale) => {
          const nextScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, prevScale * zoomFactor));
          const ratio = nextScale / prevScale;
          setPan((prevPan) => ({
            x: pointerX - (pointerX - prevPan.x) * ratio,
            y: pointerY - (pointerY - prevPan.y) * ratio,
          }));
          return nextScale;
        });
      } else {
        setPan((prev) => ({
          x: prev.x - e.deltaX,
          y: prev.y - e.deltaY,
        }));
      }
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const zoomBy = (factor: number) => {
    const el = viewportRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.width / 2;
    const cy = rect.height / 2;

    setScale((prevScale) => {
      const nextScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, prevScale * factor));
      const ratio = nextScale / prevScale;
      setPan((prevPan) => ({
        x: cx - (cx - prevPan.x) * ratio,
        y: cy - (cy - prevPan.y) * ratio,
      }));
      return nextScale;
    });
  };

  const resetBoard = () => {
    setPositions(buildInitialPositions());
    setZOrders({});
    centerAtDefault();
  };

  const copyLayout = async () => {
    const rounded: Record<string, Point> = {};
    for (const [id, pt] of Object.entries(positions)) {
      rounded[id] = { x: Math.round(pt.x), y: Math.round(pt.y) };
    }
    await navigator.clipboard.writeText(JSON.stringify(rounded, null, 2));
    setCopiedLayout(true);
    setTimeout(() => setCopiedLayout(false), 1800);
  };

  const openItemFromElement = (item: PlaygroundItem, el: HTMLElement | null) => {
    if (el) {
      const rect = el.getBoundingClientRect();
      setOriginRect({
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
      });
    } else {
      setOriginRect(null);
    }
    setSelected(item);
  };

  // Canvas background pan handlers
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsPanning(true);
    panStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!panStartRef.current) return;
    const dx = e.clientX - panStartRef.current.clientX;
    const dy = e.clientY - panStartRef.current.clientY;
    setPan({
      x: panStartRef.current.panX + dx,
      y: panStartRef.current.panY + dy,
    });
  };

  const handleCanvasPointerUp = () => {
    setIsPanning(false);
    panStartRef.current = null;
  };

  // Draggable artwork / sticker handlers
  const startItemDrag = (e: React.PointerEvent<HTMLElement>, id: string) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setZOrders((prev) => ({ ...prev, [id]: nextZ }));
    setDraggingId(id);

    const pos = positions[id] ?? { x: 0, y: 0 };
    itemDragRef.current = {
      id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startItemX: pos.x,
      startItemY: pos.y,
      moved: false,
    };
  };

  const moveItemDrag = (e: React.PointerEvent<HTMLElement>) => {
    const drag = itemDragRef.current;
    if (!drag) return;
    e.stopPropagation();
    const dx = e.clientX - drag.startClientX;
    const dy = e.clientY - drag.startClientY;
    if (!drag.moved && Math.hypot(dx, dy) > 5) {
      drag.moved = true;
    }
    if (drag.moved) {
      setPositions((prev) => ({
        ...prev,
        [drag.id]: {
          x: drag.startItemX + dx / scale,
          y: drag.startItemY + dy / scale,
        },
      }));
    }
  };

  const endItemDrag = (e: React.PointerEvent<HTMLElement>, item?: PlaygroundItem) => {
    const drag = itemDragRef.current;
    if (!drag) return;
    e.stopPropagation();
    const wasClick = !drag.moved;
    itemDragRef.current = null;
    setDraggingId(null);
    if (wasClick && item) {
      openItemFromElement(item, e.currentTarget);
    }
  };

  const dotSpacing = Math.max(14, 24 * scale);

  return (
    <>
      {/* ── Desktop & iPad: Full FigJam Interactive Canvas (default 100%) ── */}
      <div
        ref={viewportRef}
        onPointerDown={handleCanvasPointerDown}
        onPointerMove={handleCanvasPointerMove}
        onPointerUp={handleCanvasPointerUp}
        onPointerCancel={handleCanvasPointerUp}
        className={cn(
          "relative hidden h-dvh w-full overflow-hidden bg-[#F7F6F3] select-none md:block",
          isPanning ? "cursor-grabbing" : "cursor-grab",
        )}
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(28, 30, 33, 0.14) 1.25px, transparent 1.25px)",
          backgroundSize: `${dotSpacing}px ${dotSpacing}px`,
          backgroundPosition: `${pan.x % dotSpacing}px ${pan.y % dotSpacing}px`,
        }}
      >
        {/* Transformed Infinite Board Layer */}
        <div
          className="absolute top-0 left-0 origin-top-left will-change-transform"
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${scale})`,
          }}
        >
          {/* Authentic FigJam Square Yellow Sticky Note (pinned at 0,0) */}
          <div
            onPointerDown={(e) => e.stopPropagation()}
            style={{
              left: -124,
              top: -124,
            }}
            className="pointer-events-auto absolute z-2 flex size-[248px] flex-col justify-between rounded-[2px] bg-[#FFDF8E] p-6 text-left shadow-[0_14px_26px_-6px_rgba(0,0,0,0.16),0_4px_10px_-2px_rgba(0,0,0,0.08)]"
          >
            <div className="flex flex-col gap-2">
              <h1 className="font-sans text-[22px] leading-[1.2] font-medium tracking-[-0.015em] text-[#2B2212]">
                Playground
              </h1>
              <p className="text-[15px] leading-[1.45] text-[#6B5834]">
                Old work, side projects &amp; AI explorations
              </p>
            </div>
            <span className="text-[13px] text-[#7A6740]">Sylvia Leung</span>
          </div>

          {/* Lemonhead Stickers */}
          {playgroundStickers.map((sticker) => {
            const pos = positions[sticker.id] ?? { x: sticker.x, y: sticker.y };
            const isDragging = draggingId === sticker.id;
            return (
              <div
                key={sticker.id}
                onPointerDown={(e) => startItemDrag(e, sticker.id)}
                onPointerMove={moveItemDrag}
                onPointerUp={(e) => endItemDrag(e)}
                onPointerCancel={(e) => endItemDrag(e)}
                style={{
                  left: pos.x,
                  top: pos.y,
                  width: sticker.size,
                  height: sticker.size,
                  zIndex: zOrders[sticker.id] ?? 4,
                  transform: `rotate(${isDragging ? 0 : sticker.rotate}deg) scale(${isDragging ? 1.08 : 1})`,
                }}
                className="absolute cursor-grab drop-shadow-[0_6px_12px_rgba(0,0,0,0.1)] transition-transform duration-150 active:cursor-grabbing"
              >
                <Image
                  src={sticker.src}
                  alt={sticker.alt}
                  fill
                  sizes="120px"
                  draggable={false}
                  className="pointer-events-none object-contain"
                />
              </div>
            );
          })}

          {/* Borderless Floating Artworks — hover reveals title + category below */}
          {playgroundItems.map((item) => {
            const pos = positions[item.id] ?? { x: item.x, y: item.y };
            const isDragging = draggingId === item.id;
            const isSelected = selected?.id === item.id;
            const cover = item.cover ?? item.images[0];
            return (
              <article
                key={item.id}
                role="button"
                tabIndex={0}
                aria-label={`Open ${item.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openItemFromElement(item, e.currentTarget);
                  }
                }}
                onPointerDown={(e) => startItemDrag(e, item.id)}
                onPointerMove={moveItemDrag}
                onPointerUp={(e) => endItemDrag(e, item)}
                onPointerCancel={(e) => endItemDrag(e)}
                style={{
                  left: pos.x,
                  top: pos.y,
                  width: item.width,
                  zIndex: zOrders[item.id] ?? 5,
                  transform: `rotate(${isDragging ? 0 : item.rotate}deg) scale(${isDragging ? 1.03 : 1})`,
                }}
                className={cn(
                  "group absolute cursor-pointer transition-transform duration-200 ease-(--ease-out) focus-visible:outline-none",
                  isDragging && "cursor-grabbing",
                  isSelected && "opacity-0",
                )}
              >
                {/* Natural-aspect floating artwork (supports both rectangular screenshots and transparent mockups) */}
                <div className="relative w-full overflow-visible">
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    width={960}
                    height={720}
                    sizes="380px"
                    draggable={false}
                    className={cn(
                      "pointer-events-none h-auto w-full rounded-[14px] object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.1)] transition-transform duration-300 ease-(--ease-out) group-hover:scale-[1.03] group-hover:drop-shadow-[0_18px_32px_rgba(0,0,0,0.15)]",
                      isDragging && "drop-shadow-[0_24px_40px_rgba(0,0,0,0.2)]",
                    )}
                  />

                  {/* Subtle circular View pill on hover (matching Viya reference) */}
                  <div className="pointer-events-none absolute right-3 bottom-3 grid size-14 scale-90 place-items-center rounded-full bg-white/90 text-[12px] font-medium text-heading opacity-0 shadow-sm ring-1 ring-black/15 backdrop-blur-sm transition-[opacity,transform] duration-200 ease-(--ease-out) group-hover:scale-100 group-hover:opacity-100">
                    View
                  </div>
                </div>

                {/* Hover-revealed Title + Category below image (matching Viya Motion reference) */}
                <div className="pointer-events-none mt-2.5 flex items-baseline gap-2 px-0.5 opacity-0 transition-opacity duration-200 ease-(--ease-out) group-hover:opacity-100 group-focus-visible:opacity-100">
                  <span className="truncate text-[14px] font-medium text-heading">
                    {item.title}
                  </span>
                  <span className="shrink-0 text-[13px] text-muted">{item.categoryLabel}</span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Floating FigJam Bottom Toolbar */}
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 shadow-[0_8px_30px_rgba(0,0,0,0.09)] ring-1 ring-black/[0.08] backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => zoomBy(0.85)}
            aria-label="Zoom out"
            className="grid size-8 cursor-pointer place-items-center rounded-full text-[16px] text-heading transition-colors hover:bg-surface active:scale-[0.94]"
          >
            −
          </button>
          <span className="min-w-[3.2rem] text-center text-[13px] font-medium text-heading tabular-nums">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() => zoomBy(1.18)}
            aria-label="Zoom in"
            className="grid size-8 cursor-pointer place-items-center rounded-full text-[16px] text-heading transition-colors hover:bg-surface active:scale-[0.94]"
          >
            +
          </button>
          <span className="mx-1 h-4 w-px bg-border" aria-hidden />
          <button
            type="button"
            onClick={resetBoard}
            className="cursor-pointer rounded-full px-3 py-1 text-[13px] font-medium text-heading transition-colors hover:bg-surface active:scale-[0.96]"
          >
            Reset
          </button>
          {process.env.NODE_ENV === "development" && (
            <>
              <span className="mx-0.5 h-4 w-px bg-border" aria-hidden />
              <button
                type="button"
                onClick={copyLayout}
                className="cursor-pointer rounded-full px-3 py-1 text-[13px] font-medium text-heading transition-colors hover:bg-surface active:scale-[0.96]"
              >
                {copiedLayout ? "Copied!" : "Copy layout"}
              </button>
            </>
          )}
          <span className="mx-1 hidden h-4 w-px bg-border lg:inline-block" aria-hidden />
          <span className="hidden pr-2 text-[12px] text-muted lg:inline">
            Drag board or items · Click to view
          </span>
        </div>
      </div>

      {/* ── Mobile (< 768px): Clean Dotted Vertical Feed ── */}
      <div
        className="min-h-dvh bg-[#F7F6F3] px-(--gutter) pt-[calc(var(--spacing-nav)+24px)] pb-12 md:hidden"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(28, 30, 33, 0.12) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        {/* Authentic FigJam Square Yellow Sticky Note Header on Mobile */}
        <div className="mx-auto mb-10 flex size-[236px] flex-col justify-between rounded-[2px] bg-[#FFDF8E] p-6 text-left shadow-[0_14px_26px_-6px_rgba(0,0,0,0.16),0_4px_10px_-2px_rgba(0,0,0,0.08)]">
          <div className="flex flex-col gap-2">
            <h1 className="font-sans text-[22px] leading-[1.2] font-medium tracking-[-0.015em] text-[#2B2212]">
              Playground
            </h1>
            <p className="text-[15px] leading-[1.45] text-[#6B5834]">
              Old work, side projects &amp; AI explorations
            </p>
          </div>
          <span className="text-[13px] text-[#7A6740]">Sylvia Leung</span>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {playgroundItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={(e) => openItemFromElement(item, e.currentTarget)}
              className="group flex flex-col text-left active:scale-[0.99]"
            >
              <div className="relative w-full overflow-hidden rounded-[16px]">
                <Image
                  src={(item.cover ?? item.images[0]).src}
                  alt={(item.cover ?? item.images[0]).alt}
                  width={960}
                  height={720}
                  sizes="95vw"
                  className="h-auto w-full object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.08)]"
                />
              </div>
              <div className="mt-2.5 flex items-baseline gap-2 px-0.5">
                <span className="text-[14px] font-medium text-heading">{item.title}</span>
                <span className="text-[13px] text-muted">{item.categoryLabel}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* ── Morphing Full-screen Project Overlay ── */}
      <PlaygroundOverlay
        item={selected}
        originRect={originRect}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
