"use client";

import { useEffect, useId, useRef, type ComponentPropsWithoutRef } from "react";

export const dooLessonStates = [
  "idle",
  "correct",
  "incorrect",
  "encourage",
  "thinking",
  "idea",
  "waiting",
  "completed",
] as const;
export type DooLessonState = (typeof dooLessonStates)[number];
export type DooLessonProps = Omit<ComponentPropsWithoutRef<"svg">, "children" | "dangerouslySetInnerHTML"> & {
  state?: DooLessonState;
  size?: number;
  animated?: boolean;
  shading?: boolean;
};

/** A controlled reaction. The cue remains visible until state changes. */
export function DooLesson({
  state = "idle",
  size = 128,
  animated = true,
  shading = true,
  style,
  ...props
}: DooLessonProps) {
  const id = "lesson-" + useId().replace(/[^\w-]/g, "") + "-";
  const svg = useRef<SVGSVGElement>(null);
  const target = useRef(state);
  useEffect(() => {
    target.current = state;
  }, [state]);
  const labelled = props["aria-label"] || props["aria-labelledby"];
  // React owns the outer SVG. Its child group is dedicated to this instance's artwork.
  const first = useRef(state);
  const poster = renderFrame(first.current, 860, 860, shading, id);
  useEffect(() => {
    const stage = svg.current!;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true,
      frame = 0,
      last = 0,
      clock = 0,
      age = 0,
      exit = 0,
      current = target.current;
    const paint = (still = false) => {
      // All markup is internal. Neither labels nor user-supplied strings enter the SVG.
      stage.innerHTML = still
        ? renderFrame(target.current, 860, 860, shading, id)
        : renderFrame(current, age, clock, shading, id, 1 - exit);
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (last && now - last < 32) return;
      const dt = last ? Math.min(65, now - last) : 0;
      last = now;
      clock += dt;
      if (current !== target.current) {
        exit = current === "idle" ? 1 : Math.min(1, exit + dt / 155);
        if (exit >= 1) {
          current = target.current;
          age = 0;
          exit = 0;
        }
      } else exit = Math.max(0, exit - dt / 155);
      age += dt;
      paint();
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (!animated || media.matches) {
        paint(true);
        return;
      }
      if (visible && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            sync();
          });
    observer?.observe(stage);
    media.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      media.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [animated, shading, id]);
  useEffect(() => {
    if (!animated || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      svg.current!.innerHTML = renderFrame(state, 860, 860, shading, id);
  }, [state, animated, shading, id]);
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      style={{ height: "auto", ...style }}
      viewBox="0 0 640 640"
      aria-hidden={labelled ? undefined : true}
      role={labelled ? "img" : undefined}
      data-slot="doo-lesson"
      data-state={state}
      {...props}
      ref={svg}
      dangerouslySetInnerHTML={{ __html: poster }}
    />
  );
}

// Doo. Each joint is animated in its parent's local coordinates.
// Local time drives the action. The independent clock never resets on a cut.
function renderFrame(
  action: DooLessonState,
  age: number,
  clock: number,
  lit: boolean,
  id: string,
  weight = 1,
) {
  // Keep the cue on screen after its entrance, with independent breathing and prop motion.
  const t = Math.min(age, 1720);
  const yes = Number(action === "correct"),
    no = Number(action === "incorrect"),
    go = Number(action === "encourage");
  const think = Number(action === "thinking"),
    idea = Number(action === "idea"),
    wait = Number(action === "waiting"),
    win = Number(action === "completed");
  const active = action !== "idle",
    happyFace = yes || win;
  const sin = Math.sin,
    min = Math.min,
    max = Math.max;
  function ease(a: number, b: number, x = t) {
    const u = max(0, min(1, (x - a) / (b - a)));
    return u * u * (3 - 2 * u);
  }
  const hold = (a: number, b: number, c: number, d: number, x = t) => ease(a, b, x) - ease(c, d, x);
  const beat = (a: number, b: number, c: number, x = t) => hold(a, b, b, c, x);
  // Foot targets stay fixed. The hips lead, then shoulders, hands and tail follow.
  const rhythm = (clock * Math.PI) / 1600;
  const breath = sin(rhythm),
    drift = sin(rhythm * 0.5);
  const show = active ? hold(90, 570, 1860, 2310) * weight : 0;
  const lift = active ? hold(140, 555, 1800, 2290) * weight : 0;
  const pop = lift + weight * (0.075 * beat(405, 565, 730) - 0.023 * beat(570, 736, 890));
  const shrink = no * show,
    sorrow = shrink;
  const celebrate = yes || win;
  function reaction(delay: number) {
    const u = t - delay;
    const peak = (a: number, b: number, c: number) => beat(a, b, c, u);
    const bounce =
      celebrate * (peak(165, 460, 830) + 0.41 * peak(705, 942, 1290) + win * 0.75 * peak(1210, 1470, 1770));
    const press =
      celebrate * (peak(0, 175, 315) + 0.59 * peak(465, 706, 963) + win * 0.48 * peak(1020, 1230, 1430));
    const nod = go * (peak(230, 465, 690) + 0.7 * peak(795, 980, 1190));
    const shrug = no * hold(245, 735, 1170, 1690, u);
    const aha = idea * (peak(200, 516, 884) + 0.23 * peak(860, 1080, 1330));
    const rock = wait * hold(0, 380, 1600, 2020, u) * sin(u * 0.0054);
    const ponder = think * hold(100, 645, 1370, 1940, u);
    return {
      bounce: bounce * weight,
      press: press * weight,
      nod: nod * weight,
      shrug: shrug * weight,
      aha: aha * weight,
      rock: rock * weight,
      ponder: ponder * weight,
    };
  }
  const hip = reaction(0),
    shoulder = reaction(65),
    headBeat = reaction(115),
    trail = reaction(155);
  const dx =
    4 * drift +
    11 * hip.rock +
    9 * hip.ponder -
    5 * hip.shrug +
    6 * hip.nod -
    6 * hip.aha +
    win * 8 * show * sin(0.006 * t);
  const dy =
    4 * breath +
    12 * hip.press -
    9 * hip.bounce +
    12 * hip.shrug +
    7 * hip.nod -
    6 * hip.aha +
    idea * weight * 8 * beat(0, 191, 355) +
    4 * hip.ponder +
    3 * hip.rock ** 2;
  const lean =
    0.8 * drift +
    2.5 * shoulder.rock +
    2.5 * shoulder.ponder +
    3 * shoulder.shrug +
    3 * shoulder.nod -
    1.8 * shoulder.aha -
    1.5 * shoulder.bounce +
    win * show * 2 * sin(t * 0.006 - 0.4);
  const nod =
    0.95 * sin(rhythm - 0.5) +
    show * (no ? 5 + 3 * sin(t * 0.012) : think ? -6 : go ? -4 : wait ? -2 : idea ? -3 : 0) +
    3 * headBeat.press -
    3 * headBeat.bounce +
    4 * headBeat.nod -
    2 * headBeat.aha +
    2 * headBeat.rock;
  const wag =
    3.5 * sin(rhythm - 0.9) +
    6 * trail.bounce -
    4 * trail.press -
    6 * trail.shrug +
    5 * trail.aha +
    4 * trail.ponder +
    3 * trail.rock +
    5 * trail.nod;
  const colors: Record<string, string> = {
    skin: "#58d51d",
    far: lit ? "#47c21d" : "#58d51d",
    light: "#82e633",
    belly: "#b2f748",
    stripe: "#10a32b",
    tail: "#0b922d",
    twist: "#8bef1c",
    white: "#fff",
    ink: "#065443",
    blush: "#ffa258",
    tongue: "#ff796e",
  };
  const paint = (k: string) => colors[k] || k;
  const path = (k: string, d: string, attrs = "") =>
    '<path fill="' + paint(k) + '" d="' + d + '" ' + attrs + "/>";
  const line = (k: string, w: number, d: string) =>
    '<path fill="none" stroke="' +
    paint(k) +
    '" stroke-width="' +
    w +
    '" stroke-linejoin="round" stroke-linecap="round" d="' +
    d +
    '"/>';
  const group = (tr: string, s: string) => '<g transform="' + tr + '">' + s + "</g>";
  const tr = (x: number, y: number, r = 0) => "translate(" + x + " " + y + ") rotate(" + r + ")";
  const oval = (k: string, x: number, y: number, a: number, b = a, r = 0) =>
    '<ellipse fill="' + paint(k) + '" transform="' + tr(x, y, r) + '" rx="' + a + '" ry="' + b + '"/>';
  const clip = (name: string, d: string, s: string) =>
    '<clipPath id="' +
    id +
    name +
    '"><path d="' +
    d +
    '"/></clipPath><g clip-path="url(#' +
    id +
    name +
    ')">' +
    s +
    "</g>";
  // Pelvis is the origin for the spine and tail. Feet have world-space targets.
  const px = 380 + dx,
    py = 450 + dy;
  const spine = tr(px, py, lean) + " translate(-380 -450)";
  const tail = group(
    tr(px - 69, py + 8, wag) + " translate(-311 -458)",
    path(
      "tail",
      "M332 392 C240 456 151 406 169 347 C184 299 244 337 218 367 Q215 332 190 352 C158 395 244 453 275 378 C308 296 207 231 139 306 C62 392 117 539 287 506 Q330 495 332 392Z",
    ) +
      oval("tail", 207, 355, 68, 61) +
      path(
        "twist",
        "M304 402 C231 453 156 439 147 378 C137 313 201 292 232 329 C261 365 214 410 194 384 C181 368 196 350 206 364 C217 380 225 352 207 342 C168 324 149 391 203 413 Q239 429 304 402Z",
      ),
  );
  function leg(s: number) {
    const near = s < 0;
    const hx = px + (near ? -50 : 50),
      hy = py + 2;
    const ax = near ? 312 : 450;
    const ay = 540;
    const length = Math.hypot(ax - hx, ay - hy);
    const flex = Math.sqrt(max(0, 47.5 ** 2 - length ** 2 / 4));
    const kx = (hx + ax) / 2 + (flex * (near ? 0.43 : 0.74) * (ay - hy)) / length;
    const ky = (hy + ay) / 2 - (flex * (near ? 0.43 : 0.74) * (ax - hx)) / length;

    const tone = near ? "skin" : "far";
    return (
      line(tone, 60, "M" + hx + " " + hy + "L" + kx + " " + ky + "L" + ax + " " + ay) +
      group(
        tr(ax, ay),
        path(
          tone,
          "M-30 -7 C-31 8 -53 6 -51 26 C-50 38 -31 39 -19 34 Q-2 47 17 34 C39 42 55 32 49 18 Q45 8 29 -1Z",
        ) +
          (lit
            ? path(
                near ? "#46bf19" : "#39b31e",
                "M-51 24 Q-47 33 -20 27 Q-3 37 17 27 Q40 32 50 19 C55 32 39 42 17 34 Q-2 47 -19 34 C-31 39 -50 38 -51 24Z",
              )
            : ""),
      )
    );
  }
  const torsoShape = "M325 319 C312 365 264 414 277 471 C291 533 425 519 456 473 Q482 435 455 326 Z";
  const torso =
    path("skin", torsoShape) +
    clip(
      "sides",
      torsoShape,
      oval("belly", 406, 457, 46, 65, 46) +
        path("stripe", "M276 335 Q327 350 356 390 Q364 416 268 362 Z M263 388 Q349 432 312 435 L259 422Z"),
    );
  const at = (x: number, y: number, r: number, k: number, s: string) =>
    group(tr(x, y, r) + " scale(" + k + ")", s);
  const bright = "#ffbf10",
    blue = "#27b5f6",
    gold = "#ff9d00",
    red = "#ff505a";
  const dots = () => [-1, 0, 1].map((i) => oval(blue, 39 * i, -9 * sin(age * 0.009 - i * 1.1), 12)).join("");
  const star =
    path(
      bright,
      "M-10 -53 Q0 -71 10 -53 L25 -26 L55 -22 Q74 -19 60 -5 L38 17 L43 48 Q47 66 28 57 L0 43 L-28 57 Q-47 66 -43 48 L-38 17 L-60 -5 Q-74 -19 -55 -22 L-25 -26Z",
    ) + line("#ffea7f", 9, "M-26 -9 L-15 -11 L-5 -30");
  const bulb =
    oval("#ffd52b", 0, -14, 45) +
    path(bright, "M-38 10 Q-21 29 -21 43 H21 Q21 28 38 10Z") +
    line("#fff7aa", 10, "M-27 -18 Q-24 -35 -9 -39") +
    line("#f9930c", 6, "M-12 0 L0 15 L12 0 M0 15 V40") +
    line("#197fae", 13, "M-12 54H12") +
    line(blue, 13, "M-18 40H18");
  const glass = group(
    "rotate(" + 180 * ease(320, 780, age % 960) + ")",
    path("#b7edff", "M-40 -48H40 Q41 -17 14 0 Q41 17 40 48H-40 Q-41 17 -14 0 Q-41 -17 -40 -48Z") +
      path(bright, "M-24 -30 H24 Q20 -16 0 -5 Q-20 -16 -24 -30 M-26 37 Q0 4 26 37Z") +
      line("#177ca9", 15, "M-43 -50H43 M-43 50H43") +
      line(gold, 4, "M0 -6V24"),
  );
  const cup =
    line(gold, 13, "M-34 -40H-61Q-61 2 -25 1 M34 -40H61Q61 2 25 1 M0 9V45 M-23 48H23") +
    path("#ffca09", "M-41 -54H41V-23A41 41 0 0 1-41 -23Z") +
    at(0, -22, 0, 0.33, star.replace(bright, "#fff4a8")) +
    line("#1474a4", 14, "M-32 59H32");
  const symbol = yes
    ? line("#20bd52", 24, "M-46 0L-15 31L47 -35")
    : no
      ? line(red, 24, "M-36 -36L36 36 M36 -36L-36 36")
      : go
        ? star
        : idea
          ? bulb
          : wait
            ? glass
            : win
              ? cup
              : dots();
  // Rotate two fixed segments rather than resizing the hand or stretching the elbow.
  function arm(s: number, shadow = false) {
    const tone = shadow ? "#13782c" : s < 0 ? "skin" : "far";
    const near = s < 0;
    const a = reaction(near ? 84 : 117),
      b = reaction(near ? 139 : 165);
    const raise = win ? 26 : 17;
    const swing =
      17 +
      3 * sin(rhythm - 0.6) +
      s * 3 * drift +
      raise * a.bounce -
      6 * a.press +
      a.shrug * 7 +
      a.aha * 16 -
      s * 6 * a.rock +
      (near ? 8 : 1) * a.ponder +
      go * (near ? 3 : 14) * show;
    const bend =
      -6 +
      3 * sin(rhythm - 1.1) +
      b.bounce * 8 -
      14 * b.shrug +
      8 * b.aha +
      (near ? -11 : -3) * b.ponder +
      (near ? 3 : 11) * b.nod;
    const wrist = 5 * sin(rhythm - 1.4) + 6 * trail.bounce - 7 * trail.shrug;
    const palm =
      oval(tone, 0, 0, 27, 24) +
      [-1, 0, 1].map((i) => oval(tone, i * 17, 15 - 3 * a.shrug, 13, 17, -i * 10)).join("");
    const shine = lit && !shadow && near ? line("light", 8, "M11 5 Q14 17 12 29") : "";
    const forearm = line(tone, 42, "M0 0V49") + shine + group(tr(0, 49, -wrist), palm);
    const upper = line(tone, 44, "M0 0V52") + group(tr(0, 52, -bend), forearm);
    const y = 366 + 4 * breath + 6 * a.shrug - 6 * a.bounce - 5 * a.aha - 4 * a.nod;
    return group(tr(near ? 323 : 447, y) + " scale(" + s + " 1) rotate(" + -swing + ")", upper);
  }
  const bubble =
    path(
      "#d6e6ed",
      "M-111 5Q-111 -88 0 -88Q111 -88 111 4Q111 33 93 56L109 91Q112 100 101 97L51 83Q26 92 0 92Q-111 92 -111 5Z",
    ) +
    path("white", "M-104 0Q-104 -81 0 -81Q104 -81 104 0Q104 31 85 51L99 86L50 73Q29 82 0 82Q-104 82 -104 0Z");
  const cloud =
    oval("#d6e6ed", 80, 105, 10) +
    oval("#d6e6ed", 53, 81, 17) +
    oval("#d6e6ed", 0, 4, 103, 72) +
    oval("white", 0, 0, 97, 66) +
    dots();
  const floating =
    lift > 0
      ? at(
          think ? 110 : 125,
          126 + 5 * sin(age * 0.005),
          -6,
          pop * (think ? 0.89 : 1),
          think ? cloud : idea || wait ? at(0, 0, wait ? 0 : -7, 1.24, symbol) : bubble + symbol,
        )
      : "";
  const twinkle = (x: number, y: number, k: number, c: string) =>
    at(x, y, 0, k, path(c, "M0 -25Q4 -3 21 0Q4 4 0 25Q-5 4 -21 0Q-5 -4 0 -25"));
  let effects = "";
  if (active && show > 0) {
    if (yes || go || win)
      effects = [
        [573, 122],
        [510, 61],
        [58, 253],
        [580, 301],
      ]
        .map(([x, y], i) =>
          twinkle(x, y, show * (0.73 + 0.41 * sin(age * 0.01 + i * 2)), i % 2 ? bright : "#ffcf18"),
        )
        .join("");
    if (idea)
      effects = [-90, -45, 0, 45, 90]
        .map((i) => at(125, 129, i, pop, line(bright, 11, "M0 -94V-" + (109 + 7 * sin(t * 0.01)))))
        .join("");
    if (no)
      effects = at(
        286,
        173 + 44 * ease(390, 1200),
        15,
        weight * hold(390, 635, 1230, 1550),
        path(blue, "M0 -28 Q-35 18 0 23Q35 18 0 -28") + oval("#cbfaff", -6, 9, 4, 6),
      );
    if (win)
      for (let i = 0; i < 20; i++) {
        const q = (age / 1650 + i * 0.327) % 1;
        effects += at(
          42 + i * 29 + 16 * sin(q * 8 + i),
          10 + q * 535,
          q * 420 + i * 31,
          show * sin(q * Math.PI),
          line([blue, red, bright, "#aa73ec"][i % 4], 10, "M0 0V17"),
        );
      }
  }
  const skull =
    "M279 201 C266 152 232 87 280 68 C315 53 382 90 425 133 C503 144 547 227 524 284 C498 353 398 385 321 339 C265 309 253 257 279 201Z";
  const laugh = show * (happyFace || go ? 1 : idea ? 0.61 : 0);
  const wink = go * weight * hold(455, 585, 1100, 1250);
  const blink =
    beat(2190, 2260, 2350, clock % 3710) * (1 - show * (1 - ease(1420, 1690))) +
    (think || wait) * weight * beat(1290, 1360, 1440);
  const gaze = shrink,
    headSink = shrink;
  function eye(far: boolean) {
    const smile = happyFace * weight * hold(395, 498, 1400, 1510);
    const happy = far ? max(wink, smile) : smile;
    const shut = max(happy, blink * (1 - max(laugh, sorrow)));
    const cx = far ? 479 : 368,
      cy = far ? 204 : 224;
    const rx = far ? 30 : 55,
      ry = far ? 46 : 57;
    const eyeShape = "M-55 0A55 57 0 1 1 55 0A55 57 0 1 1 -55 0Z";
    const slit =
      "M-60 " + (-65 + (far ? 11 : 37) * sorrow) + " L60 " + (-65 + (far ? 38 : 11) * sorrow) + " V70 H-60Z";
    const look = (think || idea || wait) * show * (1 - 0.13 * hip.rock),
      x = (far ? 11 : 20) - 8 * gaze - 39 * look,
      y = 6 + 26 * gaze - 8 * laugh - 20 * look;
    const lid = 58 * max(0, 1 - shut / 0.65);
    const open = clip(
      "o" + far,
      eyeShape,
      clip(
        "lid" + far,
        slit,
        clip(
          "shut" + far,
          "M-56 " + -lid + " H56 V" + lid + " H-56Z",
          oval("white", 0, 0, 55, 57) +
            oval("ink", x, y, far ? 33 : 32, 37) +
            oval("#fff", x - 12, y - 4, 7, 16, 7) +
            oval("#fff", x + 11, y - 20, 4) +
            oval("#fff", x - 10, y - 14, 7, 9),
        ),
      ),
    );
    const face =
      (happy > 0 ? oval("white", 0, 0, 55, 57 - 11 * happy) : "") +
      (shut < 0.65 ? open : "") +
      (shut > 0.65
        ? line("#055142", 12 * ease(0.65, 0.87, shut), "M-41 11 Q-8 " + (11 - 61 * happy) + " 40 5")
        : "");
    return group(
      tr(cx, cy, far ? -21 : -8) + " scale(" + rx / 55 + " " + ry / 57 + ")",
      face +
        (sorrow
          ? group(
              tr(far ? 10 : -10, -43, far ? 31 : -21) + " scale(" + sorrow + ")",
              line("#075540", 10, "M-30 -5 Q0 7 30 -5"),
            )
          : ""),
    );
  }
  const mouthD = "M-27 -10 C-30 -21 -19 -13 -6 -14 Q9 -14 21 -23 C35 -30 36 23 13 32 Q-17 43 -27 -10Z";
  const mouth = group(
    tr(452, 279 - 3 * laugh, -3),
    laugh > 0.25
      ? group(
          "scale(1 " + laugh + ")",
          path("ink", mouthD) + clip("tongueMask", mouthD, oval("tongue", 2, 31, 26, 20)),
        )
      : line("#005441", 9, "M-22 0 Q-3 " + (23 - 46 * sorrow - 24 * show * (think || wait)) + " 22 0"),
  );
  const face = group(
    tr(-7 * headSink, 16 * headSink),
    oval("blush", 343, 298, 29, 18, -1) +
      oval("blush", 516, 260, 19, 14, -19) +
      eye(false) +
      eye(true) +
      mouth,
  );
  const neck =
    tr(386, 345 + 8 * shrink + 2 * sin(rhythm - 0.55) + 3 * headBeat.nod - 3 * headBeat.aha, nod) +
    " translate(-386 -345)";
  const head = group(
    neck,
    path("skin", skull) +
      clip(
        "head",
        skull,
        path("belly", "M387 325 Q475 331 517 291 C497 344 423 380 381 344 Q362 327 387 325") + face,
      ),
  );
  // Only the torso receives the moving chin and near arm silhouettes.
  const contact = lit
    ? clip(
        "contact",
        torsoShape,
        '<g opacity=".30">' +
          group("translate(0 14) " + neck, path("#13782c", skull)) +
          group("translate(10 7)", arm(-1, true)) +
          "</g>",
      )
    : "";
  const shade = '<g opacity=".12">' + oval("#285931", 348, 572, 202, 13) + "</g>";
  return (
    shade +
    tail +
    leg(1) +
    leg(-1) +
    group(spine, arm(1) + torso + contact + head + arm(-1)) +
    floating +
    effects
  );
}
