import React, { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./UI";
import { business } from "../data/site";
import { trackEvent } from "../services/analytics";

export const SHUTTER_STORAGE_KEY = "vmk_shutter_completed_v1";

// In-memory fallback when sessionStorage is unavailable or throws
let memoryCompleted = false;

export function hasShutterCompleted() {
  if (memoryCompleted) return true;
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    markShutterCompleted();
    return true;
  }
  try {
    if (window.sessionStorage.getItem(SHUTTER_STORAGE_KEY) === "1") {
      memoryCompleted = true;
      return true;
    }
  } catch {
    return memoryCompleted;
  }
  return false;
}

export function markShutterCompleted() {
  memoryCompleted = true;
  try {
    window.sessionStorage.setItem(SHUTTER_STORAGE_KEY, "1");
  } catch {
    // Fallback to in-memory flag only
  }
}

export default function RollingShutter({ onComplete }) {
  const overlayRef = useRef(null);
  const curtainRef = useRef(null);
  const housingRef = useRef(null);
  const leftRailRef = useRef(null);
  const rightRailRef = useRef(null);
  const hudRef = useRef(null);
  const tlRef = useRef(null);
  const triggeredRef = useRef(false);
  const touchStartYRef = useRef(null);

  const [mounted, setMounted] = useState(() => !hasShutterCompleted());
  const [opening, setOpening] = useState(false);

  const finish = useCallback(() => {
    markShutterCompleted();
    document.documentElement.classList.remove("shutter-locked");
    setMounted(false);
    onComplete?.();
    const heroHeading = document.querySelector("#homepage-hero h1");
    heroHeading?.focus?.({ preventScroll: true });
  }, [onComplete]);

  const triggerOpen = useCallback(
    (trigger = "button") => {
      if (triggeredRef.current || !mounted || !curtainRef.current) return;
      triggeredRef.current = true;
      setOpening(true);
      trackEvent("shutter_open", { trigger });

      const isMobile = window.innerWidth < 700;
      const tl = gsap.timeline({ onComplete: finish });
      tlRef.current = tl;

      tl.to(
        hudRef.current,
        { autoAlpha: 0, duration: 0.16, ease: "power1.out" },
        0,
      );

      tl.to(
        curtainRef.current,
        {
          yPercent: -102,
          duration: isMobile ? 0.72 : 0.9,
          ease: "power2.inOut",
          force3D: true,
        },
        0.04,
      );

      tl.to(
        [leftRailRef.current, rightRailRef.current],
        { autoAlpha: 0, duration: 0.18, ease: "power1.out" },
        isMobile ? 0.66 : 0.82,
      );

      tl.to(
        housingRef.current,
        {
          yPercent: -108,
          duration: 0.22,
          ease: "power2.in",
          force3D: true,
        },
        isMobile ? 0.64 : 0.8,
      );
    },
    [finish, mounted],
  );

  useEffect(() => {
    if (!mounted) {
      document.documentElement.classList.remove("shutter-locked");
      onComplete?.();
      return;
    }

    document.documentElement.classList.add("shutter-locked");

    const onWheel = (e) => {
      if (triggeredRef.current) return;
      if (e.deltaY > 10) {
        e.preventDefault();
        triggerOpen("scroll");
      }
    };

    const onTouchStart = (e) => {
      if (triggeredRef.current) return;
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e) => {
      if (triggeredRef.current || touchStartYRef.current === null) return;
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      if (touchStartYRef.current - currentY > 22) {
        e.preventDefault();
        triggerOpen("scroll");
      }
    };

    const onKeyDown = (e) => {
      if (triggeredRef.current) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
        e.preventDefault();
        triggerOpen("keyboard");
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.documentElement.classList.remove("shutter-locked");
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      tlRef.current?.kill();
      tlRef.current = null;
    };
  }, [mounted, onComplete, triggerOpen]);

  if (!mounted) return null;

  return (
    <div
      ref={overlayRef}
      className={"shutter-overlay" + (opening ? " is-opening" : "")}
      data-shutter-state={opening ? "opening" : "closed"}
      role="region"
      aria-label="VMK SS STEEL entrance shutter"
    >
      {/* Single GPU-composited brushed stainless-steel slat curtain */}
      <div className="shutter-curtain" ref={curtainRef}>
        <div className="shutter-surface" aria-hidden="true" />

        {/* Architectural matte steel brand plate */}
        <div className="shutter-branding">
          <div className="shutter-lockup-plate">
            <BrandLogo size="shutter" asLink={false} priority />
            <div className="shutter-lockup-copy" aria-hidden="true">
              <strong className="shutter-lockup-name">{business.name}</strong>
              <span className="shutter-lockup-rule" />
              <span className="shutter-lockup-sub">{business.descriptor}</span>
            </div>
          </div>
        </div>

        {/* Extruded bottom locking rail */}
        <div className="shutter-bottom-bar" aria-hidden="true">
          <span className="shutter-lock-plate" />
          <span className="shutter-handle" />
          <span className="shutter-center-latch" />
          <span className="shutter-handle" />
          <span className="shutter-lock-plate" />
        </div>
      </div>

      {/* Architectural C-channel side guide rails */}
      <div
        className="shutter-rail shutter-rail--left"
        ref={leftRailRef}
        aria-hidden="true"
      />
      <div
        className="shutter-rail shutter-rail--right"
        ref={rightRailRef}
        aria-hidden="true"
      />

      {/* Overhead sheet-metal rolling shutter housing */}
      <div className="shutter-housing" ref={housingRef} aria-hidden="true">
        <div className="shutter-housing-face" />
        <div className="shutter-housing-lip" />
      </div>

      {/* Restrained opening cue & Enter Shop trigger */}
      <div className="shutter-hud" ref={hudRef}>
        <div className="shutter-cue" aria-hidden="true">
          <ArrowDown size={13} />
          <span>SCROLL TO OPEN</span>
        </div>
        <button
          type="button"
          className="shutter-enter-btn"
          onClick={() => triggerOpen("button")}
        >
          <span>Enter Shop</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
