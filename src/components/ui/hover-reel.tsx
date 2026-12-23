"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowUpRight, Check, Copy, QrCode } from "lucide-react";
import { encodeQR, qrSvgPath, type QrMatrix } from "@/components/ui/hover-reel-utils/qr";
import "./hover-reel.css";

/**
 * Hover Reel
 * A list of items/contacts. Point at a row and a floating QR card blooms near the cursor
 * and chases it; move to another row and the QR cards roll smoothly inside the frame.
 */

export type ReelProject = {
  id?: string;
  title: string;
  label: string;
  href?: string;
  qrValue?: string;
  copyValue?: string;
  external?: boolean;
  icon?: ReactNode;
  image?: string;
};

const DEFAULT: ReelProject[] = [
  { title: "Email", label: "vibind007@gmail.com", href: "mailto:vibind007@gmail.com" },
  { title: "Phone", label: "+91 86083 22120", href: "tel:+918608322120" },
  { title: "GitHub", label: "github.com/Vibin-007", href: "https://github.com/Vibin-007", external: true },
  {
    title: "LinkedIn",
    label: "linkedin.com/in/vibin-d-61b26932a",
    href: "https://www.linkedin.com/in/vibin-d-61b26932a/",
    external: true,
  },
];

type Props = {
  projects?: ReelProject[];
  theme?: "paper" | "night";
  motion?: "full" | "reduced";
  className?: string;
  style?: CSSProperties;
  copiedId?: string | null;
  onCopy?: (id: string, value: string) => void;
};

interface EncodedEntry {
  matrix: QrMatrix;
  path: string;
}

function QrSvg({ entry }: { entry: EncodedEntry }) {
  const { size } = entry.matrix;
  return (
    <svg
      viewBox={`-2 -2 ${size + 4} ${size + 4}`}
      className="h-full w-full"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      <rect x={-2} y={-2} width={size + 4} height={size + 4} fill="#f5f3ef" />
      <path d={entry.path} fill="#080808" />
    </svg>
  );
}

export function HoverReel({
  projects = DEFAULT,
  theme = "night",
  motion = "full",
  className = "",
  style,
  copiedId = null,
  onCopy,
}: Props) {
  const host = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const [open, setOpen] = useState(false);

  const encodedQRs = useMemo<EncodedEntry[]>(() => {
    return projects.map((p) => {
      const payload = p.qrValue ?? p.href ?? p.label;
      const matrix = encodeQR(payload);
      return { matrix, path: qrSvgPath(matrix) };
    });
  }, [projects]);

  // The floating QR card chases the pointer with eased lerp and rests on arrival.
  useEffect(() => {
    const el = host.current;
    const t = thumb.current;
    if (!el || !t) return;

    const reduced = motion === "reduced" || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = { x: 0, y: 0, tx: 0, ty: 0, raf: 0, placed: false };
    const write = () => {
      t.style.translate = `${s.x}px ${s.y}px`;
    };
    const tick = () => {
      s.raf = 0;
      const k = reduced ? 1 : 0.16;
      s.x += (s.tx - s.x) * k;
      s.y += (s.ty - s.y) * k;
      write();
      if (Math.abs(s.tx - s.x) + Math.abs(s.ty - s.y) > 0.3) {
        s.raf = requestAnimationFrame(tick);
      }
    };
    const aim = (cx: number, cy: number, offsetX = 26) => {
      const r = el.getBoundingClientRect();
      const k = r.width / el.offsetWidth || 1;
      const w = t.offsetWidth;
      const h = t.offsetHeight;
      const padX = 12;
      const padY = -12;

      const targetLeft = (cx - r.left) / k + offsetX;
      const targetTop = (cy - r.top) / k - h * 0.5;

      s.tx = Math.max(padX, Math.min(el.offsetWidth - w - padX, targetLeft));
      s.ty = Math.max(padY, Math.min(el.offsetHeight - h - padY, targetTop));

      if (!s.placed) {
        s.x = s.tx;
        s.y = s.ty;
        s.placed = true;
        write();
      }
      if (!s.raf) s.raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") aim(e.clientX, e.clientY);
    };
    const onLeave = () => {
      s.placed = false;
      setOpen(false);
    };
    const onFocus = (e: FocusEvent) => {
      const row = (e.target as HTMLElement).closest<HTMLElement>("[data-row]");
      if (!row || !row.matches(":focus-visible")) return;
      const r = row.getBoundingClientRect();
      s.placed = false;
      aim(r.right - t.offsetWidth - 24, r.top + r.height / 2, 0);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocus);

    return () => {
      cancelAnimationFrame(s.raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", onFocus);
    };
  }, [motion]);

  return (
    <div
      ref={host}
      className={`hr hr--${theme} ${className}`}
      style={style}
      data-motion={motion}
    >
      <ul
        className="hr__list"
        data-reveal="stagger"
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setOpen(false)}
      >
        {projects.map((p, i) => {
          const id = p.id ?? p.title;
          const isCopied = copiedId === id;
          const isRowActive = open && active === i;

          return (
            <li key={id}>
              <div
                data-row
                data-active={isRowActive ? "" : undefined}
                className="hr__row group"
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  setActive(i);
                  setOpen(true);
                }}
                onFocus={() => {
                  setActive(i);
                  setOpen(true);
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-paper/70 transition-transform duration-600 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
                />

                <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                  {p.icon ? (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-paper/80 transition-[transform,background-color,color,border-color] duration-500 ease-[var(--ease-out-expo)] group-hover:scale-105 group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
                      {p.icon}
                    </span>
                  ) : null}

                  <div className="min-w-0">
                    <p className="eyebrow">{p.title}</p>
                    {p.href ? (
                      <a
                        href={p.href}
                        target={p.external ? "_blank" : undefined}
                        rel={p.external ? "noreferrer noopener" : undefined}
                        className="ulink mt-1 max-w-full text-[1.02rem] text-paper"
                      >
                        <span className="truncate">{p.label}</span>
                        {p.external ? (
                          <ArrowUpRight
                            size={14}
                            strokeWidth={1.6}
                            className="shrink-0 transition-transform duration-400 ease-[var(--ease-out-expo)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        ) : null}
                      </a>
                    ) : (
                      <p className="mt-1 truncate text-[1.02rem] text-paper">{p.label}</p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2.5">
                  <span className="hr__inline" role="img" aria-label={`${p.title} QR code`}>
                    {p.image ? (
                      <img src={p.image} alt="" className="h-full w-full object-contain" />
                    ) : (
                      <QrSvg entry={encodedQRs[i]} />
                    )}
                  </span>

                  {p.copyValue && onCopy ? (
                    <button
                      type="button"
                      onClick={() => onCopy(id, p.copyValue as string)}
                      className={`relative z-20 inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] transition-[transform,color,background-color,border-color] duration-300 ease-[var(--ease-out-expo)] active:scale-95 ${
                        isCopied
                          ? "scale-105 border-paper bg-paper text-ink"
                          : "border-line text-muted hover:border-line-strong hover:text-paper"
                      }`}
                      aria-label={`Copy ${p.title.toLowerCase()}`}
                    >
                      {isCopied ? <Check size={12} strokeWidth={2} /> : <Copy size={12} strokeWidth={1.6} />}
                      {isCopied ? "Copied" : "Copy"}
                    </button>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div
        ref={thumb}
        className="hr__thumb"
        data-open={open ? "" : undefined}
        aria-hidden="true"
      >
        <div
          className="hr__strip"
          style={{ translate: `0 ${-100 * Math.max(0, active)}%` }}
        >
          {projects.map((p, i) => (
            <div className="hr__shot" key={p.id ?? p.title}>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.18em] opacity-80">
                  {p.title}
                </span>
                <span
                  className="inline-flex items-center gap-1 font-mono text-[0.54rem] uppercase tracking-[0.16em]"
                  style={{ color: "var(--hr-muted)" }}
                >
                  <QrCode size={11} strokeWidth={1.6} />
                  Scan
                </span>
              </div>

              <div className="hr__qr-frame">
                {p.image ? (
                  <img src={p.image} alt="" className="h-full w-full object-contain" />
                ) : (
                  <QrSvg entry={encodedQRs[i]} />
                )}
              </div>

              <p className="truncate text-center font-mono text-[0.58rem] tracking-[0.04em] opacity-75">
                {p.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HoverReel;
