import React, { useCallback, useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  ArrowUpRight,
  ChevronDown,
  DoorOpen,
  Fence,
  Flame,
  Grid3X3,
  Rows3,
} from "lucide-react";
import { BrandLogo } from "./UI";
import { business } from "../data/site";
import { trackEvent } from "../services/analytics";

export const SHUTTER_STORAGE_KEY = "vmk_shutter_completed_v1";

// In-memory fallback when sessionStorage is unavailable or throws
let memoryCompleted = false;

const SHUTTER_SERVICES = [
  { label: "Gates", Icon: Fence },
  { label: "Railings", Icon: Rows3 },
  { label: "Doors", Icon: DoorOpen },
  { label: "Grills", Icon: Grid3X3 },
  { label: "Fabrication", Icon: Flame },
];

const DOWNLIGHTS = [0, 1, 2, 3, 4];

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
  const leftPillarRef = useRef(null);
  const rightPillarRef = useRef(null);
  const lightWashRef = useRef(null);
  const sconceLeftRef = useRef(null);
  const sconceRightRef = useRef(null);
  const emblemRef = useRef(null);
  const nameRef = useRef(null);
  const ruleRef = useRef(null);
  const subRef = useRef(null);
  const servicesRef = useRef(null);
  const hudRef = useRef(null);
  const introTlRef = useRef(null);
  const openTlRef = useRef(null);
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

      introTlRef.current?.kill();
      introTlRef.current = null;

      const isMobile = window.innerWidth < 700;
      const curtainDur = isMobile ? 0.78 : 0.96;
      const frameStart = isMobile ? 0.62 : 0.76;

      const tl = gsap.timeline({ onComplete: finish });
      openTlRef.current = tl;

      tl.to(
        hudRef.current,
        { autoAlpha: 0, y: 12, duration: 0.18, ease: "power2.out" },
        0,
      );

      tl.to(
        [sconceLeftRef.current, sconceRightRef.current],
        { autoAlpha: 0, duration: 0.24, ease: "power1.out" },
        0.04,
      );

      // Curtain (with mounted brand emblem & slats) rolls physically up behind canopy
      tl.to(
        curtainRef.current,
        {
          yPercent: -102,
          duration: curtainDur,
          ease: "power3.inOut",
          force3D: true,
        },
        0.04,
      );

      // Storefront pillars clear laterally as canopy retracts to reveal full hero
      tl.to(
        leftPillarRef.current,
        {
          xPercent: -104,
          autoAlpha: 0,
          duration: 0.28,
          ease: "power2.in",
          force3D: true,
        },
        frameStart,
      );
      tl.to(
        rightPillarRef.current,
        {
          xPercent: 104,
          autoAlpha: 0,
          duration: 0.28,
          ease: "power2.in",
          force3D: true,
        },
        frameStart,
      );
      tl.to(
        housingRef.current,
        {
          yPercent: -108,
          duration: 0.28,
          ease: "power2.in",
          force3D: true,
        },
        frameStart,
      );
    },
    [finish, mounted],
  );

  // Stage 1: Subtle architectural lighting & brand entrance timeline
  useEffect(() => {
    if (!mounted) return;
    const ctx = gsap.context(() => {
      const serviceItems = servicesRef.current
        ? Array.from(servicesRef.current.children)
        : [];
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });
      introTlRef.current = tl;

      tl.fromTo(
        lightWashRef.current,
        { opacity: 0.18, scaleY: 0.72, transformOrigin: "50% 0%" },
        { opacity: 1, scaleY: 1, duration: 0.62, ease: "power2.out" },
        0,
      )
        .fromTo(
          [sconceLeftRef.current, sconceRightRef.current],
          { opacity: 0.15 },
          { opacity: 1, duration: 0.56, ease: "power2.out" },
          0.06,
        )
        .fromTo(
          emblemRef.current,
          { opacity: 0, scale: 0.92, y: 10 },
          { opacity: 1, scale: 1, y: 0, duration: 0.55 },
          0.08,
        )
        .fromTo(
          nameRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.48 },
          0.18,
        )
        .fromTo(
          ruleRef.current,
          { scaleX: 0, opacity: 0.4, transformOrigin: "50% 50%" },
          { scaleX: 1, opacity: 1, duration: 0.44, ease: "power2.inOut" },
          0.26,
        )
        .fromTo(
          subRef.current,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.42 },
          0.32,
        )
        .fromTo(
          serviceItems,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.36, stagger: 0.04 },
          0.36,
        )
        .fromTo(
          hudRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.42 },
          0.44,
        );
    }, overlayRef);

    return () => {
      introTlRef.current?.kill();
      introTlRef.current = null;
      ctx.revert();
    };
  }, [mounted]);

  // Lock document scroll & wire single-trigger input handlers while shutter is active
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
      if (e.key === " " && (tag === "BUTTON" || tag === "A")) return;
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
      openTlRef.current?.kill();
      openTlRef.current = null;
    };
  }, [mounted, onComplete, triggerOpen]);

  if (!mounted) return null;

  return (
    <div
      ref={overlayRef}
      className={"shutter-overlay" + (opening ? " is-opening" : "")}
      data-shutter-state={opening ? "opening" : "closed"}
      role="region"
      aria-label="VMK SS STEEL storefront entrance"
    >
      {/* Rolling dark gunmetal & brushed stainless-steel shutter curtain */}
      <div className="shutter-curtain" ref={curtainRef}>
        <div className="shutter-surface" aria-hidden="true">
          <div className="shutter-light-wash" ref={lightWashRef} />
          <div className="shutter-slat-scrim" />
        </div>

        {/* Storefront-mounted brand emblem, display identity & core services */}
        <div className="shutter-branding">
          <div className="shutter-identity">
            <span className="shutter-corner shutter-corner--tl" aria-hidden="true" />
            <span className="shutter-corner shutter-corner--tr" aria-hidden="true" />
            <span className="shutter-corner shutter-corner--bl" aria-hidden="true" />
            <span className="shutter-corner shutter-corner--br" aria-hidden="true" />

            <div className="shutter-emblem-ring" ref={emblemRef}>
              <BrandLogo size="shutter" asLink={false} priority />
            </div>

            <div className="shutter-lockup-copy">
              <strong className="shutter-lockup-name" ref={nameRef}>
                {business.name}
              </strong>
              <span className="shutter-lockup-rule" ref={ruleRef} aria-hidden="true" />
              <span className="shutter-lockup-sub" ref={subRef}>
                {business.descriptor}
              </span>
            </div>

            <ul
              className="shutter-services"
              ref={servicesRef}
              aria-label="Core fabrication services"
            >
              {SHUTTER_SERVICES.map(({ label, Icon }) => (
                <li key={label} className="shutter-service-item">
                  <Icon size={15} strokeWidth={1.65} aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Refined extruded gunmetal & brushed-steel bottom locking rail */}
        <div className="shutter-bottom-bar" aria-hidden="true">
          <span className="shutter-rail-rivet" />
          <div className="shutter-rail-hardware">
            <span className="shutter-lock-housing" />
            <span className="shutter-handle" />
            <span className="shutter-center-lock">
              <i />
            </span>
            <span className="shutter-handle" />
            <span className="shutter-lock-housing" />
          </div>
          <span className="shutter-rail-rivet" />
          <span className="shutter-floor-seal" />
        </div>
      </div>

      {/* Structural architectural left & right storefront pillars */}
      <div
        className="shutter-pillar shutter-pillar--left"
        ref={leftPillarRef}
        aria-hidden="true"
      >
        <span className="shutter-pillar-sconce" ref={sconceLeftRef} />
        <span className="shutter-pillar-groove" />
        <span className="shutter-pillar-channel" />
        <span className="shutter-pillar-plinth" />
      </div>
      <div
        className="shutter-pillar shutter-pillar--right"
        ref={rightPillarRef}
        aria-hidden="true"
      >
        <span className="shutter-pillar-sconce" ref={sconceRightRef} />
        <span className="shutter-pillar-groove" />
        <span className="shutter-pillar-channel" />
        <span className="shutter-pillar-plinth" />
      </div>

      {/* Overhead architectural canopy fascia & recessed downlights */}
      <div className="shutter-housing" ref={housingRef} aria-hidden="true">
        <div className="shutter-housing-face">
          <span className="shutter-housing-seam" />
          <span className="shutter-housing-accent" />
        </div>
        <div className="shutter-housing-soffit">
          {DOWNLIGHTS.map((i) => (
            <span key={i} className="shutter-downlight" />
          ))}
        </div>
        <div className="shutter-housing-lip" />
      </div>

      {/* Entrance CTA & animated scroll cue */}
      <div className="shutter-hud" ref={hudRef}>
        <button
          type="button"
          className="shutter-enter-btn"
          aria-label="Enter VMK SS STEEL website"
          onClick={() => triggerOpen("button")}
        >
          <span>Enter Shop</span>
          <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
        </button>
        <div className="shutter-cue" aria-hidden="true">
          <span>SCROLL TO OPEN</span>
          <ChevronDown size={14} strokeWidth={2} />
        </div>
      </div>
    </div>
  );
}
