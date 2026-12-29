"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import dynamic from "next/dynamic";
import Link from "next/link";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import AnimatedContent from "@/components/react-bits/AnimatedContent";
import Counter from "@/components/react-bits/Counter";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import StarBorder from "@/components/react-bits/StarBorder";
import { parseFigure } from "@/lib/figure";
import { cn } from "@/lib/utils";

/*
 * The site's motion: React Bits components in the site's colours. Everything
 * here is still, and fully shown, when the visitor asks for reduced motion.
 */

const LightRays = dynamic(() => import("@/components/react-bits/LightRays"), { ssr: false });
const Aurora = dynamic(() => import("@/components/react-bits/Aurora"), { ssr: false });

let watching = 0;
let observer: ResizeObserver | undefined;

/**
 * Picking an industry or opening an answer changes the page's height, which
 * moves the points where the sections below should come in. Measure them again.
 */
function useFreshTriggers() {
  useEffect(() => {
    if (watching++ === 0) {
      observer = new ResizeObserver(() => ScrollTrigger.getAll().forEach((t) => t.refresh()));
      observer.observe(document.body);
    }
    return () => {
      if (--watching === 0) observer?.disconnect();
    };
  }, []);
}

const Unpicked = createContext(false);

/** Wraps an industry's copy that isn't displayed when the page opens, so the blocks in it wait until it is picked. */
export function UnpickedCopy({ children }: { children: React.ReactNode }) {
  return <Unpicked value={true}>{children}</Unpicked>;
}

/**
 * Content that rises into focus as it scrolls into view. With `stagger`, its
 * children come in one after another. A block in an unpicked industry's
 * copy is only prepared once that industry is picked: GSAP lays the page out again
 * for each hidden block it measures, which froze slow phones on load.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  stagger = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [waiting, setWaiting] = useState(useContext(Unpicked));
  useFreshTriggers();
  useEffect(() => {
    if (!waiting || !box.current) return;
    // A busy browser can report "not displayed" and "displayed" together, so read every entry, not only the first.
    const io = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setWaiting(false), { rootMargin: "1000000px 0px" });
    io.observe(box.current);
    return () => io.disconnect();
  }, [waiting]);
  if (waiting) {
    return (
      <div ref={box} data-waiting className={cn("invisible", className)}>
        {children}
      </div>
    );
  }
  return (
    <AnimatedContent className={className} distance={36} duration={0.9} blur={8} threshold={0.12} delay={delay} stagger={stagger}>
      {children}
    </AnimatedContent>
  );
}

/** Slow peach light rays from the top left, over the hero's own glow. */
export function HeroLight() {
  return (
    <div
      aria-hidden="true"
      data-light="hero"
      className="pointer-events-none absolute inset-[0_0_auto_0] h-[820px] [mask-image:linear-gradient(#000_55%,transparent)] motion-reduce:hidden"
    >
      <LightRays
        raysOrigin="top-left"
        raysColor="#f2b89a"
        raysSpeed={0.7}
        opacity={0.5}
        cursorShadow={false}
        clickPulse={false}
        maxDevicePixelRatio={1.5}
      />
    </div>
  );
}

/** The glow at the foot of a closing section, moving like first light. */
export function DawnLight() {
  return (
    <div
      aria-hidden="true"
      data-light="dawn"
      className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(transparent,#000_45%)] motion-reduce:hidden"
    >
      <Aurora
        direction="bottom"
        colorStops={["#3b426d", "#f2b89a", "#3b426d"]}
        amplitude={0.9}
        speed={0.6}
        opacity={0.38}
        dpr={1}
      />
    </div>
  );
}

/** A card lit by a soft peach light that follows the mouse. Colours and spacing come from `className` and `style`. */
export function GlowCard({
  children,
  className,
  style,
  padding,
  radius = 18,
  surface = "#16172a",
  shadow = "inset 0 1px 0 rgba(255,255,255,.04)",
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & { padding?: string; radius?: number; surface?: string; shadow?: string }) {
  return (
    <SpotlightCard
      {...rest}
      spotlightColor="#f2b89a"
      intensity={0.14}
      spotlightSize={260}
      borderGlow={0.7}
      proximity={60}
      className={cn("[border:1px_solid_rgba(241,236,246,.10)]", className)}
      style={
        {
          borderRadius: radius,
          padding,
          "--spotlight-card-surface": surface,
          "--spotlight-card-border": "transparent",
          "--spotlight-card-shadow": shadow,
          ...style,
        } as React.CSSProperties
      }
    >
      {children}
    </SpotlightCard>
  );
}

/** A figure such as "$210" or "35%" whose digits roll into place when it comes into view. */
export function RollingFigure({ value }: { value: string }) {
  const figure = parseFigure(value);
  if (!figure) return value;
  return (
    <Counter
      intro
      value={figure.value}
      decimals={figure.decimals}
      prefix={figure.prefix}
      suffix={figure.suffix}
      duration={1.4}
      fontSize="inherit"
      fontWeight="inherit"
      textColor="inherit"
    />
  );
}

/** The main button of a closing section, with a light that travels around its edge. */
export function StarLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <StarBorder
      as={Link}
      href={href}
      className="b bp"
      color="#fffefa"
      trailColor="#f2b89a"
      backgroundColor="linear-gradient(180deg,#f6c7ad,#eeaa88)"
      borderColor="rgba(255,255,255,.35)"
      textColor="#1e2033"
      radius={10}
      thickness={1.5}
      duration={5}
      sparkle={false}
      style={{ fontWeight: 700, padding: "0 22px" }}
    >
      {children}
    </StarBorder>
  );
}
