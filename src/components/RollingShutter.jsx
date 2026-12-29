import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./UI";

gsap.registerPlugin(ScrollTrigger);

const DESKTOP_SLATS = 26;
const MOBILE_SLATS = 18;

export default function RollingShutter({ children, onStateChange }) {
  const experienceRef = useRef(null);
  const overlayRef = useRef(null);
  const curtainRef = useRef(null);
  const housingRef = useRef(null);
  const leftRailRef = useRef(null);
  const rightRailRef = useRef(null);
  const thresholdRef = useRef(null);
  const shadowRef = useRef(null);
  const hudRef = useRef(null);
  const scrimRef = useRef(null);
  const slatsRef = useRef([]);
  const progressBarRef = useRef(null);
  const lastStateRef = useRef("closed");
  const lastReadyRef = useRef(false);

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [slatCount, setSlatCount] = useState(() => {
    if (typeof window === "undefined") return DESKTOP_SLATS;
    return window.innerWidth < 700 ? MOBILE_SLATS : DESKTOP_SLATS;
  });
  const [shutterOpen, setShutterOpen] = useState(reducedMotion);
  const [shutterState, setShutterState] = useState(
    reducedMotion ? "open" : "closed",
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMq = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) {
        setShutterOpen(true);
        setShutterState("open");
        onStateChange?.(true, 1, true);
      }
    };
    const onResize = () => {
      setSlatCount(window.innerWidth < 700 ? MOBILE_SLATS : DESKTOP_SLATS);
    };
    mq.addEventListener("change", onMq);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      mq.removeEventListener("change", onMq);
      window.removeEventListener("resize", onResize);
    };
  }, [onStateChange]);

  useLayoutEffect(() => {
    if (reducedMotion || !experienceRef.current || !curtainRef.current) {
      setShutterOpen(true);
      setShutterState("open");
      onStateChange?.(true, 1, true);
      return;
    }

    const experience = experienceRef.current;
    const heroBg = experience.querySelector(".hero-bg-img");
    const slats = slatsRef.current.filter(Boolean);

    const ctx = gsap.context(() => {
      gsap.set(curtainRef.current, { yPercent: 0 });
      gsap.set(housingRef.current, { yPercent: 0, autoAlpha: 1 });
      gsap.set(leftRailRef.current, { xPercent: 0, autoAlpha: 1 });
      gsap.set(rightRailRef.current, { xPercent: 0, autoAlpha: 1 });
      gsap.set(thresholdRef.current, { yPercent: 0, autoAlpha: 1 });
      gsap.set(shadowRef.current, { yPercent: 0, opacity: 0.48 });
      gsap.set(hudRef.current, { autoAlpha: 1, y: 0 });
      gsap.set(scrimRef.current, { opacity: 0.3 });
      if (heroBg) {
        gsap.set(heroBg, { scale: 1.06 });
      }
      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, { scaleX: 0 });
      }

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: experience,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.35,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress;
            experience.dataset.shutterProgress = p.toFixed(3);
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${p})`;
            }
            const nextState =
              p >= 0.96 ? "open" : p > 0.015 ? "opening" : "closed";
            const ready = p >= 0.7;
            if (nextState !== lastStateRef.current || ready !== lastReadyRef.current) {
              lastStateRef.current = nextState;
              lastReadyRef.current = ready;
              setShutterState(nextState);
              const isOpen = nextState === "open";
              setShutterOpen(isOpen);
              onStateChange?.(isOpen, p, ready);
            }
          },
        },
      });

      tl.to(
        hudRef.current,
        { autoAlpha: 0, y: -14, duration: 0.14, ease: "power2.out" },
        0,
      );

      tl.to(
        thresholdRef.current,
        { yPercent: 100, autoAlpha: 0, duration: 0.12, ease: "power1.out" },
        0.02,
      );

      tl.to(
        curtainRef.current,
        { yPercent: -102, duration: 0.86, ease: "power1.inOut" },
        0,
      );

      if (slats.length) {
        slats.forEach((slat, i) => {
          const ratio = i / Math.max(1, slats.length - 1);
          const startAt = Math.min(0.62, ratio * 0.62);
          tl.to(
            slat,
            { scaleY: 0.62, opacity: 0.72, duration: 0.18, ease: "power1.in" },
            startAt,
          );
        });
      }

      tl.to(
        shadowRef.current,
        { yPercent: -100, opacity: 0, duration: 0.82, ease: "power1.inOut" },
        0,
      );

      tl.to(
        scrimRef.current,
        { opacity: 0, duration: 0.82, ease: "power1.out" },
        0.06,
      );

      if (heroBg) {
        tl.to(heroBg, { scale: 1, duration: 0.94, ease: "power2.out" }, 0.04);
      }

      tl.to(
        leftRailRef.current,
        { xPercent: -105, autoAlpha: 0, duration: 0.16, ease: "power2.in" },
        0.82,
      );
      tl.to(
        rightRailRef.current,
        { xPercent: 105, autoAlpha: 0, duration: 0.16, ease: "power2.in" },
        0.82,
      );

      tl.to(
        housingRef.current,
        { yPercent: -115, autoAlpha: 0, duration: 0.16, ease: "power2.in" },
        0.84,
      );

      ScrollTrigger.refresh();
      const initProgress = ScrollTrigger.getAll().reduce(
        (acc, st) => (st.trigger === experience ? st.progress : acc),
        0,
      );
      if (initProgress >= 0.96) {
        lastStateRef.current = "open";
        lastReadyRef.current = true;
        setShutterState("open");
        setShutterOpen(true);
        onStateChange?.(true, initProgress, true);
      } else {
        onStateChange?.(false, initProgress, initProgress >= 0.7);
      }
    }, experience);

    return () => ctx.revert();
  }, [reducedMotion, slatCount, onStateChange]);

  function openShutter() {
    const el = experienceRef.current;
    if (!el) return;
    const distance = el.offsetHeight - window.innerHeight;
    const target = el.offsetTop + Math.max(0, distance);
    window.scrollTo({
      top: target,
      behavior: reducedMotion ? "instant" : "smooth",
    });
    window.setTimeout(
      () => {
        const heading = el.querySelector("h1");
        heading?.focus?.({ preventScroll: true });
      },
      reducedMotion ? 50 : 950,
    );
  }

  return (
    <div
      ref={experienceRef}
      className={"shutter-experience" + (reducedMotion ? " is-reduced" : "")}
      data-shutter-state={shutterState}
      data-shutter-progress={reducedMotion ? "1.000" : "0.000"}
    >
      <div className="shutter-sticky">
        <div
          className="shutter-underlay"
          aria-hidden={!shutterOpen ? "true" : undefined}
          inert={!shutterOpen ? "" : undefined}
        >
          {children}
          {!reducedMotion && (
            <div className="shutter-underlay-scrim" ref={scrimRef} />
          )}
        </div>

        {!reducedMotion && (
          <div
            ref={overlayRef}
            className={"shutter-overlay" + (shutterOpen ? " is-open" : "")}
            aria-hidden={shutterOpen ? "true" : undefined}
            inert={shutterOpen ? "" : undefined}
            role="region"
            aria-label="VMK SS STEEL entrance shutter"
          >
            <div className="shutter-aperture">
              <div className="shutter-curtain" ref={curtainRef}>
                <div className="shutter-slats" aria-hidden="true">
                  {Array.from({ length: slatCount }, (_, i) => (
                    <div
                      key={i}
                      ref={(el) => {
                        slatsRef.current[i] = el;
                      }}
                      className="shutter-slat"
                    >
                      <span className="shutter-slat-ridge" />
                      <span className="shutter-slat-groove" />
                    </div>
                  ))}
                </div>

                {/* Official VMK SS STEEL circular metallic emblem */}
                <div className="shutter-branding">
                  <div className="shutter-logo-halo">
                    <BrandLogo size="shutter" asLink={false} priority />
                  </div>
                </div>

                <div className="shutter-lighting" aria-hidden="true" />

                <div className="shutter-bottom-bar" aria-hidden="true">
                  <span className="shutter-lock-plate">
                    <i />
                  </span>
                  <span className="shutter-handle" />
                  <span className="shutter-center-latch">
                    <i />
                  </span>
                  <span className="shutter-handle" />
                  <span className="shutter-lock-plate">
                    <i />
                  </span>
                </div>
              </div>

              <div
                className="shutter-drop-shadow"
                ref={shadowRef}
                aria-hidden="true"
              />
            </div>

            <div
              className="shutter-rail shutter-rail--left"
              ref={leftRailRef}
              aria-hidden="true"
            >
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div
              className="shutter-rail shutter-rail--right"
              ref={rightRailRef}
              aria-hidden="true"
            >
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>

            <div
              className="shutter-threshold"
              ref={thresholdRef}
              aria-hidden="true"
            />

            <div
              className="shutter-housing"
              ref={housingRef}
              aria-hidden="true"
            >
              <div className="shutter-housing-face">
                <span className="shutter-bolt" />
                <span className="shutter-housing-rib" />
                <span className="shutter-housing-rib" />
                <span className="shutter-bolt" />
              </div>
              <div className="shutter-housing-lip" />
              <div className="shutter-housing-progress">
                <span ref={progressBarRef} />
              </div>
            </div>

            <div className="shutter-hud" ref={hudRef}>
              <div className="shutter-cue" aria-hidden="true">
                <ArrowDown size={14} className="shutter-cue-arrow" />
                <span>SCROLL TO OPEN</span>
              </div>
              <button
                type="button"
                className="shutter-enter-btn"
                onClick={openShutter}
              >
                <span>Enter Shop</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </button>
            </div>

            <span className="sr-only" aria-live="polite">
              {shutterOpen
                ? "Shutter open. Homepage is now accessible."
                : "Closed metallic rolling shutter. Scroll down or activate Enter Shop to open VMK SS STEEL."}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
