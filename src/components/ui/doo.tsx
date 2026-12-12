"use client";

import { lazy, Suspense, useEffect, useId, useMemo, useRef, type ComponentPropsWithoutRef } from "react";
import waving from "./doo-art/default";

function pose(load: () => Promise<{ default: string }>) {
  return lazy(async () => {
    const { default: svg } = await load();
    return { default: (props: DrawingProps) => <Drawing {...props} svg={svg} /> };
  });
}

const poses = {
  teaching: pose(() => import("./doo-art/teaching")),
  reading: pose(() => import("./doo-art/reading")),
  listening: pose(() => import("./doo-art/listening")),
  writing: pose(() => import("./doo-art/writing")),
  thinking: pose(() => import("./doo-art/thinking")),
  idea: pose(() => import("./doo-art/idea")),
  celebrating: pose(() => import("./doo-art/celebrating")),
  retry: pose(() => import("./doo-art/retry")),
  exploring: pose(() => import("./doo-art/exploring")),
  streak: pose(() => import("./doo-art/streak")),
  sleeping: pose(() => import("./doo-art/sleeping")),
  correct: pose(() => import("./doo-art/correct")),
  incorrect: pose(() => import("./doo-art/incorrect")),
  empty: pose(() => import("./doo-art/empty")),
  error: pose(() => import("./doo-art/error")),
  loading: pose(() => import("./doo-art/loading")),
  graduating: pose(() => import("./doo-art/graduating")),
};

export type DooPose = "default" | keyof typeof poses;
type MotionProps = { animated?: boolean; interactive?: boolean; color?: "theme" | "original" };
export type DooProps = Omit<ComponentPropsWithoutRef<"span">, "color" | "children" | "dangerouslySetInnerHTML"> &
  MotionProps & { pose?: DooPose; size?: number };

// Keep the correct sign, chalkboard and book cover independent of the skin.
const propsPalette = new Set(["#00985a", "#1ca72c", "#4ecf22", "#5adc21", "#07763c", "#086f39"]);
function tint(svg: string) {
  return svg.replace(/(fill|stroke|stop-color)="(#[a-f\d]{6})"/gi, (paint, attr, hex) => {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
    if (propsPalette.has(hex.toLowerCase()) || g < 118 || g < r * 1.2 || g < b * 1.75) return paint;
    const tone = (g - 205) / 150 + r / 1000;
    return attr + '="color-mix(in oklab, var(--eager-green, var(--primary, #58cc02)), ' +
      (tone < 0 ? "black " : "white ") + Math.round(Math.abs(tone) * 100) + '%)"';
  });
}

// Each track acts on a named SVG layer. Offsets leave a quiet pause between gestures.
type Track = [layer: string, duration: number, origin: string, ...frames: [number, string][]];
const idleTracks: Record<DooPose, Track[]> = {
  default: [
    [".breath", 3600, "200px 258px", [.5, "scale(1.006,1.026)"]],
    [".wave", 4800, "86px 204px", [.07, "rotate(30deg)"], [.13, "rotate(-4deg)"],
      [.19, "rotate(24deg)"], [.26, "none"]],
  ],
  teaching: [
    ["teach-far-arm", 3800, "5% 90%", [.12, "rotate(-9deg)"], [.21, "rotate(3deg)"],
      [.29, "rotate(-4deg)"], [.39, "none"]],
  ],
  reading: [
    ["read-face", 4600, "50% 85%", [.12, "rotate(-3deg)"], [.53, "rotate(4deg)"],
      [.63, "translateY(6px) rotate(-2deg)"], [.76, "none"]],
  ],
  listening: [
    ["listen-music", 2300, "center", [.55, "translate(5px,-17px) rotate(3deg)"]],
    ["listen-earcup", 1150, "center", [.25, "scale(1.06)"], [.5, "none"], [.75, "scale(1.035)"]],
  ],
  writing: [
    ["write-pencil-body,write-left-hand", 3200, "center", [.1, "translate(6px,-6px)"],
      [.18, "translate(11px,2px)"], [.25, "translate(16px,-6px)"], [.34, "translate(20px,1px)"],
      [.5, "translate(0,-10px)"], [.58, "none"]],
  ],
  thinking: [
    ["think-eyes", 5000, "center", [.16, "translate(-6px,-3px)"], [.4, "translate(-6px,-3px)"],
      [.48, "translateX(4px)"], [.75, "none"]],
    ["think-cheek-paw", 2500, "center bottom", [.2, "rotate(5deg)"], [.4, "none"]],
  ],
  idea: [
    ["idea-bulb", 3400, "center", [.1, "scale(.92)"], [.22, "scale(1.1) rotate(7deg)"],
      [.34, "scale(.99) rotate(-4deg)"], [.48, "none"]],
  ],
  celebrating: [
    ["host", 3700, "center bottom", [.08, "scale(1.04,.94)"], [.19, "translateY(-6%) rotate(-3deg)"],
      [.3, "scale(1.02,.97)"], [.4, "none"]],
    ["celebrate-confetti", 3700, "center", [.2, "scale(1.05)"], [.58, "translateY(16px) rotate(4deg)"]],
  ],
  correct: [
    [".sign", 3200, "50% 80%", [.1, "translateY(7px)"], [.22, "translateY(-20px) rotate(5deg)"],
      [.34, "rotate(-2deg)"], [.45, "none"]],
  ],
  incorrect: [
    [".sign", 3900, "50% 80%", [.08, "rotate(-6deg)"], [.16, "rotate(6deg)"],
      [.24, "rotate(-4deg)"], [.32, "rotate(3deg)"], [.4, "none"]],
  ],
  retry: [
    ["retry-band > path:nth-child(-n+2)", 2200, "right center", [.33, "skewY(7deg)"], [.7, "skewY(-5deg)"]],
  ],
  exploring: [
    ["host", 5200, "50% 92%", [.22, "rotate(-3deg)"], [.34, "rotate(-3deg)"],
      [.62, "rotate(4deg)"], [.76, "rotate(4deg)"]],
  ],
  streak: [
    ["streak-rocket", 740, "right top", [.28, "scale(.84)"], [.6, "scale(1.09)"], [.83, "scale(.93)"]],
    ["streak-cape", 1480, "right bottom", [.5, "skewY(-6deg)"]],
  ],
  sleeping: [
    ["sleep-body", 4800, "center bottom", [.43, "scale(1.02,1.055)"]],
    ["sleep-face", 4800, "center bottom", [.43, "translateY(-5px) rotate(-1deg)"]],
  ],
  graduating: [
    ["graduate-mortarboard", 4200, "center", [.2, "translate(-9px,16px) rotate(-12deg)"],
      [.43, "rotate(4deg)"], [.62, "none"]],
  ],
  empty: [
    [".prop", 3600, "center bottom", [.42, "translateY(-12px) rotate(9deg)"], [.8, "rotate(-4deg)"]],
  ],
  error: [
    [".prop", 4400, "center bottom", [.06, "translateX(-7px)"], [.12, "translateX(7px)"],
      [.18, "translateX(-4px)"], [.24, "none"]],
  ],
  loading: [
    [".spinner", 1400, "center", [.5, "rotate(180deg)"]],
  ],
};

function layers(host: HTMLElement, layer: string) {
  if (layer === "host") return [host];
  // IDs have a unique per-instance prefix.
  const selector = layer.split(",").map(part => part.replace(/^([a-z-]+)/, '[id$="-$1"]')).join(",");
  return Array.from(host.querySelectorAll<SVGElement>(selector));
}

function playIdle(host: HTMLElement, scene: DooPose) {
  return idleTracks[scene].flatMap(([layer, duration, origin, ...frames]) => {
    const targets = layers(host, layer);
    const spin = scene === "loading";
    return targets.map(target => {
      if (!origin.includes("px")) target.style.transformBox = "fill-box";
      target.style.transformOrigin = origin;
      const easing = spin ? "linear" : "ease-in-out";
      return target.animate([
        { offset: 0, transform: "none", easing },
        ...frames.map(([offset, transform]) => ({ offset, transform, easing })),
        { offset: 1, transform: spin ? "rotate(360deg)" : "none" },
      ], { duration, iterations: Infinity });
    });
  });
}

// Pointer motion uses individual CSS properties so the idle transform keeps playing.
type PointerTrack = {
  layer: string;
  origin?: string;
  move?: (x: number, y: number) => { translate?: string; rotate?: string; scale?: string };
  reaction?: Keyframe[];
  duration?: number;
};

const shift = (x: number, y: number) => `${x}px ${y}px`;
const pointerTracks: Record<Exclude<DooPose, "default">, PointerTrack[]> = {
  teaching: [
    { layer: "teach-far-arm", origin: "5% 90%", move: (x, y) => ({ rotate: `${12 * x + 18 * y}deg` }) },
  ],
  reading: [
    { layer: "read-book,read-hands", move: () => ({ translate: shift(0, -14) }) },
    { layer: "read-face", origin: "50% 85%", move: x => ({ rotate: `${x * 6}deg` }) },
  ],
  listening: [
    { layer: "listen-music", reaction: [{}, { translate: "0 -22px", scale: "1.12" }, { scale: "1", translate: "0 0" }, { translate: "0 -12px" }, {}] },
    { layer: "listen-earcup", reaction: [{}, { scale: "1.14" }, { scale: "1" }, { scale: "1.12" }, {}] },
  ],
  writing: [
    { layer: "write-pencil-body,write-left-hand", move: (x, y) => ({ translate: shift(25 * x, 12 * y) }) },
  ],
  thinking: [
    { layer: "think-head,think-cheek-paw", origin: "center bottom",
      move: x => ({ rotate: `${x * 7}deg` }) },
  ],
  idea: [
    { layer: "idea-bulb", move: () => ({ scale: "1.12" }),
      reaction: [{}, { filter: "drop-shadow(0 0 14px #ffc400)", rotate: "-12deg" }, { rotate: "8deg" }, {}] },
  ],
  celebrating: [
    { layer: "celebrate-confetti", reaction: [{ scale: ".8" }, { scale: "1.1", rotate: "6deg" }, { translate: "0 22px" }, {}], duration: 900 },
    { layer: "host", origin: "center bottom", reaction: [{}, { scale: "1.06 .92" }, { translate: "0 -6%" }, {}] },
  ],
  correct: [
    { layer: ".sign", origin: "50% 80%", reaction: [{}, { translate: "0 -40px", scale: "1.09" }, { translate: "0 6px" }, {}] },
    { layer: ".face", origin: "center bottom", reaction: [{}, { rotate: "7deg" }, { rotate: "0deg" }, { rotate: "5deg" }, {}] },
  ],
  incorrect: [
    { layer: ".sign", origin: "50% 80%", reaction: [{}, { rotate: "-10deg" }, { rotate: "9deg" }, { rotate: "-5deg" }, {}] },
    { layer: ".face", reaction: [{}, { translate: "-14px 0" }, { translate: "14px 0" }, {}] },
  ],
  retry: [
    { layer: "retry-band > path:nth-child(-n+2)", origin: "right center",
      reaction: [{}, { rotate: "13deg" }, { rotate: "-9deg" }, { rotate: "6deg" }, {}] },
    { layer: "host", origin: "center bottom", reaction: [{}, { scale: "1.05 .92" }, { translate: "3% -3%" }, {}] },
  ],
  exploring: [
    { layer: "explore-helmet-back,explore-face,explore-helmet,explore-hand",
      move: (x, y) => ({ translate: shift(14 * x, 9 * y) }) },
  ],
  streak: [
    { layer: "streak-rocket", origin: "right top", move: () => ({ scale: "1.23" }) },
    { layer: "host", move: (x, y) => ({ translate: `${3 + 2 * x}% ${-3 + 2 * y}%` }) },
  ],
  sleeping: [
    { layer: "sleep-curled-tail", origin: "left bottom", duration: 1100,
      reaction: [{}, { rotate: "-6deg" }, { rotate: "2deg" }, { rotate: "-3deg" }, {}] },
  ],
  graduating: [
    { layer: "graduate-mortarboard", duration: 940,
      reaction: [{}, { translate: "-45px 30px", rotate: "-24deg" }, { translate: "8px 0", rotate: "10deg" }, {}] },
    { layer: "graduate-diploma,graduate-hands", reaction: [{}, { translate: "0 -15px" }, {}] },
  ],
  empty: [
    { layer: ".head", move: x => ({ translate: shift(12 * x, -21) }) },
    { layer: ".prop", origin: "center bottom", move: x => ({ scale: "1.13", rotate: `${x * 16}deg` }) },
  ],
  error: [
    { layer: ".prop", origin: "center bottom", reaction: [{}, { scale: "1.11" }, { scale: "1" }, { scale: "1.06" }, {}] },
    { layer: ".head", reaction: [{}, { translate: "0 -16px" }, { translate: "0 0" }, { translate: "0 -5px" }, {}] },
  ],
  loading: [
    { layer: ".spinner", reaction: [{ rotate: "0deg" }, { rotate: "360deg" }], duration: 620 },
    { layer: ".loading-hand", reaction: [{}, { translate: "0 -8px" }, {}] },
  ],
};

function bindPointer(host: HTMLElement, scene: DooPose) {
  // The outer span stays still even during a jump or a dash.
  const area = host.parentElement!;
  const pupils = host.querySelectorAll<SVGGElement>(".pupil");
  const tracks = scene === "default" ? [] : pointerTracks[scene].flatMap(track =>
    layers(host, track.layer).map(target => {
      if (target !== host) target.style.transformBox = "fill-box";
      target.style.transformOrigin = track.origin ?? "center";
      if (track.move) target.style.transition = "translate 150ms ease-out, rotate 150ms ease-out, scale 150ms ease-out";
      return { target, track };
    }));
  pupils.forEach(p => { p.style.transition = "transform .12s ease-out"; });
  let reactions: Animation[] = [];

  function move(event: PointerEvent) {
    const rect = area.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (scene === "default") {
      const x = event.clientX - rect.left - rect.width * .25;
      const y = event.clientY - rect.top - rect.height * .35;
      const distance = Math.max(60, Math.hypot(x, y));
      pupils.forEach(pupil => {
        const far = pupil.classList.contains("far");
        pupil.style.transform = "translate(" + (13 * x / distance - 10) * (far ? .46 : 1) +
          "px," + (10 * y / distance - 4) * (far ? .4 : 1) + "px)";
      });
      return;
    }
    const axis = (v: number) => Math.max(-1, Math.min(1, 2 * v - 1));
    const x = axis((event.clientX - rect.left) / rect.width);
    const y = axis((event.clientY - rect.top) / rect.height);
    for (const { target, track } of tracks) {
      if (track.move) Object.assign(target.style, track.move(x, y));
    }
  }

  function react(event: PointerEvent) {
    move(event);
    if (typeof host.animate !== "function") return;
    reactions.forEach(a => a.cancel());
    reactions = [];
    for (const { target, track } of tracks) {
      if (track.reaction) reactions.push(target.animate(track.reaction, {
        duration: track.duration ?? 680, easing: "ease-in-out",
      }));
    }
  }

  function reset() {
    pupils.forEach(p => { p.style.transform = ""; });
    for (const { target, track } of tracks) {
      if (track.move) target.style.translate = target.style.rotate = target.style.scale = "";
    }
  }

  function release(event: PointerEvent) {
    if (event.pointerType === "touch") reset();
  }

  // Only the waving pose watches the pointer beyond the illustration.
  const surface: HTMLElement = scene === "default" ? document.documentElement : area;
  surface.addEventListener("pointermove", move);
  area.addEventListener("pointerenter", react);
  area.addEventListener("pointerdown", react);
  surface.addEventListener("pointerleave", reset);
  surface.addEventListener("pointercancel", reset);
  surface.addEventListener("pointerup", release);
  window.addEventListener("blur", reset);
  return () => {
    surface.removeEventListener("pointermove", move);
    area.removeEventListener("pointerenter", react);
    area.removeEventListener("pointerdown", react);
    surface.removeEventListener("pointerleave", reset);
    surface.removeEventListener("pointercancel", reset);
    surface.removeEventListener("pointerup", release);
    window.removeEventListener("blur", reset);
    reactions.forEach(a => a.cancel());
    pupils.forEach(p => { p.style.transition = ""; });
    tracks.forEach(({ target }) => { target.style.transition = ""; });
    reset();
  };
}

type DrawingProps = MotionProps & { scene: DooPose };

function Drawing({ svg, scene, color, animated, interactive }: DrawingProps & { svg: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefix = "doo-" + useId().replace(/[^\w-]/g, "") + "-";
  // Only bundled artwork enters the markup. Scope gradient and clip IDs per instance.
  const markup = useMemo(() => ({
    __html: (color === "original" ? svg : tint(svg))
      .replace(/(\bid="|url\(#|href="#)/g, "$1" + prefix)
      .replace("<svg ", '<svg style="width:100%;height:100%;display:block" '),
  }), [svg, color, prefix]);

  useEffect(() => {
    if (!animated && !interactive) return;
    const host = ref.current!;
    const eyes = host.querySelector<SVGGElement>(".eyes, [data-blink]");
    const chest = host.querySelector<SVGGElement>("[data-breathe]");
    let unbind: (() => void) | undefined;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let idle: Animation[] = [];
    let blink: Animation | undefined;
    let timer: number;

    // Close along the local eye line, including when Doo tilts its head.
    function schedule(eyeLayer: SVGGElement) {
      timer = window.setTimeout(() => {
        if (!document.hidden) {
          const angle = Number(eyeLayer.dataset.blink ?? 0);
          const closed = `rotate(${angle}deg) scaleY(.06) rotate(${-angle}deg)`;
          blink = eyeLayer.animate([
            { transform: "none" },
            { transform: closed, offset: .42 },
            { transform: closed, offset: .52 },
            { transform: "none" },
          ], { duration: 175, easing: "ease-in-out" });
        }
        schedule(eyeLayer);
      }, 3000 + Math.random() * 4000);
    }

    function stop() {
      clearTimeout(timer);
      idle.forEach(animation => animation.cancel());
      idle = [];
      blink?.cancel();
      unbind?.();
      unbind = undefined;
    }
    function sync() {
      stop();
      if (reduced.matches) return;
      if (animated && typeof host.animate === "function") {
        idle = playIdle(host, scene);
        // Dedicated layers keep breathing independent of the prop and gesture tracks.
        // Waving and sleeping already have their own breathing cycles.
        if (chest) {
          chest.style.transformBox = "fill-box";
          chest.style.transformOrigin = "center bottom";
          const duration = 3400 + Math.random() * 1000;
          idle.push(chest.animate([
            { transform: "none" },
            { transform: "scale(1.006, 1.024)", offset: .43 },
            { transform: "none" },
          ], { duration, delay: -Math.random() * duration, iterations: Infinity, easing: "ease-in-out" }));
        }
        if (eyes) {
          eyes.style.transformBox = "fill-box";
          eyes.style.transformOrigin = "center";
          schedule(eyes);
        }
      }
      if (interactive) unbind = bindPointer(host, scene);
    }
    sync();
    reduced.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      stop();
    };
  }, [markup, animated, interactive, scene]);

  return <span ref={ref} aria-hidden="true" style={{ display: "block", width: "100%", height: "100%" }}
    dangerouslySetInnerHTML={markup} />;
}

export function Doo({ pose = "default", size = 160, animated, interactive, color = "theme", style, ...props }: DooProps) {
  const Art = pose === "default" ? null : poses[pose];
  const motion = { animated, interactive, color, scene: pose };
  const labeled = props["aria-label"] || props["aria-labelledby"];
  return (
    <span data-slot="doo" data-pose={pose} role={labeled ? "img" : undefined} aria-hidden={labeled ? undefined : true}
      {...props} style={{ display: "inline-block", verticalAlign: "middle", width: size, maxWidth: "100%",
        aspectRatio: Art ? "1" : "440 / 285", ...style }}>
      {Art ? <Suspense fallback={null}><Art {...motion} /></Suspense> : <Drawing svg={waving} {...motion} />}
    </span>
  );
}
