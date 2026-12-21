"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

import { cn } from "@/lib/cn";

export type DialogNav = {
  /** Omit to hide the arrow, e.g. on the first or last item. */
  onPrev?: () => void;
  onNext?: () => void;
  prevLabel?: string;
  nextLabel?: string;
  /** Changes whenever the shown item changes, so the panel scrolls back to the top. */
  itemKey: string;
  /** e.g. "3 of 8". Shown between the arrows on small phones with a swipe hint. */
  position?: string;
};

/** Horizontal travel (px) a touch must cover to count as a swipe. */
const SWIPE_MIN = 50;

export type OverlayDialogProps = {
  /** id of the heading inside the panel, for aria-labelledby. */
  titleId: string;
  closeLabel?: string;
  onClose: () => void;
  /** Mobile-only dialogs hide at lg; `all` keeps the dialog on every size. */
  breakpoint?: "mobile" | "all";
  size?: "md" | "lg";
  /** Previous/next arrows beside the panel (below it on small phones). */
  nav?: DialogNav;
  children: ReactNode;
};

function ArrowButton({
  direction,
  label,
  onClick,
}: {
  direction: "prev" | "next";
  label: string;
  onClick?: () => void;
}) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
  const hidden = !onClick;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={hidden}
      aria-label={label}
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-lift transition-colors hover:border-accent/50 hover:text-accent",
        direction === "prev" ? "order-2 sm:order-1" : "order-4 sm:order-3",
        // Kept in the layout so the panel never shifts sideways at the ends.
        hidden && "invisible",
      )}
    >
      <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
    </button>
  );
}

/**
 * Full-screen dim + centered (or bottom-sheet on small phones) panel. Closes
 * on the X, a tap on the dimmed backdrop, or Escape. Focus is trapped inside
 * and restored to the opener on close. With `nav`, the left and right arrow
 * keys move between items too.
 */
export function OverlayDialog({
  titleId,
  closeLabel = "Close",
  onClose,
  breakpoint = "mobile",
  size = "md",
  nav,
  children,
}: OverlayDialogProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const navRef = useRef(nav);
  navRef.current = nav;

  /**
   * After moving, the arrow that was clicked may have just been hidden (first
   * or last item). Its focus would fall to <body>, so hand it to the close button.
   */
  const move = (fn?: () => void) => {
    if (!fn) return;
    fn();
    requestAnimationFrame(() => {
      const active = document.activeElement;
      if (!active || active === document.body || (active as HTMLButtonElement).disabled) {
        closeRef.current?.focus();
      }
    });
  };
  const moveRef = useRef(move);
  moveRef.current = move;

  /*
   * Swipe left for the next item, right for the previous one. Only clearly
   * sideways swipes count, so scrolling the panel up and down is unaffected.
   */
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (event: React.TouchEvent) => {
    const touch = event.touches[0];
    touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
  };
  const onTouchEnd = (event: React.TouchEvent) => {
    const start = touchStart.current;
    const touch = event.changedTouches[0];
    touchStart.current = null;
    if (!nav || !start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < SWIPE_MIN || Math.abs(dx) < Math.abs(dy) * 1.5) return;

    move(dx < 0 ? nav.onNext : nav.onPrev);
  };

  useEffect(() => {
    const previous = document.activeElement;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === "ArrowLeft" && navRef.current?.onPrev) {
        event.preventDefault();
        moveRef.current(navRef.current.onPrev);
        return;
      }
      if (event.key === "ArrowRight" && navRef.current?.onNext) {
        event.preventDefault();
        moveRef.current(navRef.current.onNext);
        return;
      }

      if (event.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [onClose]);

  const itemKey = nav?.itemKey;
  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [itemKey]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center",
        breakpoint === "mobile" && "lg:hidden",
      )}
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label={closeLabel}
        onClick={onClose}
        className="absolute inset-0 bg-ink/50 backdrop-blur-[2px] motion-safe:animate-fade-in"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cn(
          "relative z-10 flex w-full flex-wrap items-center gap-3 sm:flex-nowrap sm:gap-4",
          size === "lg" ? (nav ? "max-w-[57rem]" : "max-w-3xl") : "max-w-lg",
        )}
      >
        <div
          ref={panelRef}
          onTouchStart={nav ? onTouchStart : undefined}
          onTouchEnd={nav ? onTouchEnd : undefined}
          className={cn(
            "relative order-1 w-full overflow-y-auto rounded-card border border-line bg-surface p-5 pr-14 shadow-lift motion-safe:animate-fade-rise sm:order-2 sm:min-w-0 sm:flex-1 sm:p-8 sm:pr-14",
            size === "lg"
              ? nav
                ? "max-h-[calc(88dvh-3.5rem)] sm:max-h-[88dvh]"
                : "max-h-[88dvh]"
              : "max-h-[min(88dvh,40rem)]",
          )}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded text-ink-muted transition-colors hover:text-ink"
          >
            <X aria-hidden="true" className="h-5 w-5" strokeWidth={1.75} />
          </button>
          {children}
        </div>

        {nav ? (
          <>
            <ArrowButton
              direction="prev"
              label={nav.prevLabel ?? "Previous"}
              onClick={nav.onPrev ? () => move(nav.onPrev) : undefined}
            />
            <p
              aria-hidden="true"
              className="order-3 flex-1 text-center text-xs font-medium text-surface/90 sm:hidden"
            >
              {nav.position ? `${nav.position} · ` : ""}Swipe or tap the arrows
            </p>
            <ArrowButton
              direction="next"
              label={nav.nextLabel ?? "Next"}
              onClick={nav.onNext ? () => move(nav.onNext) : undefined}
            />
          </>
        ) : null}
      </div>
    </div>
  );
}

export default OverlayDialog;
