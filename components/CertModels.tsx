"use client";
/**
 * CertModels
 * ----------
 * "CompTIA certs" section, styled like a game's character select: three cards,
 * each with a 3D model on a stand. Earned certs move and can be dragged to
 * spin. A cert still being studied is grey, chained, and does not move at all.
 *
 * Text, dates and status: content.comptia in lib/content.ts. To unlock a cert,
 * change its status to "earned" there: it turns into clear glass and moves.
 * To link a card to its Credly badge, fill in its badgeUrl there.
 *
 * Speed: the 3D library is only downloaded after the page itself has finished
 * loading and this section is near. Only cards on screen are drawn, one
 * renderer draws all three, and slow devices get a lower drawing resolution.
 * Visitors who prefer reduced motion get still models.
 */
import { useEffect, useRef, useState } from "react";
import { content } from "@/lib/content";
import type { CertModelId } from "@/lib/certModels";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export default function CertModels() {
  const { comptia } = content;
  const boxRef = useRef<HTMLDivElement>(null);
  const canvases = useRef<(HTMLCanvasElement | null)[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const host = boxRef.current;
    if (!host) return;
    let cancelled = false;
    let cleanup = () => {};

    const start = async () => {
      const [THREE, { buildCertModel, buildStage, studio }] = await Promise.all([
        import("three"),
        import("@/lib/certModels"),
      ]);
      if (cancelled) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true });
      cleanup = () => {
        renderer.dispose();
        renderer.forceContextLoss();
      };
      renderer.toneMapping = THREE.NeutralToneMapping; // keeps the red a true red
      renderer.shadowMap.enabled = true;
      // The glass redraws the scene behind it just to bend it. Half size looks
      // the same and is the biggest speed gain here.
      renderer.transmissionResolutionScale = 0.5;
      const pmrem = new THREE.PMREMGenerator(renderer);
      const environment = pmrem.fromScene(studio(), 0.02).texture;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
      const off = new AbortController();

      const views = comptia.items.flatMap((item, i) => {
        const canvas = canvases.current[i];
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return [];
        const locked = item.status !== "earned";
        const body = buildCertModel(item.model as CertModelId, locked);
        const scene = new THREE.Scene();
        scene.environment = environment;
        scene.environmentIntensity = locked ? 0.6 : 1;
        buildStage(scene, locked);
        scene.add(body);
        const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
        camera.position.set(0, 0.95, 7.2);
        camera.lookAt(0, -0.17, 0);

        const view = { canvas, ctx, scene, camera, body, locked, onScreen: false, spin: 0, target: 0 };
        if (!locked) {
          // Drag sideways to spin; vertical swipes still scroll the page.
          // The model eases toward `target`, so it glides instead of jumping.
          let last: number | null = null;
          let lastTime = 0;
          let speed = 0; // radians per second
          canvas.addEventListener("pointerdown", (e) => {
            last = e.clientX;
            lastTime = e.timeStamp;
            speed = 0;
            canvas.setPointerCapture(e.pointerId);
          }, { signal: off.signal });
          canvas.addEventListener("pointermove", (e) => {
            if (last === null) return;
            const turn = (e.clientX - last) * 0.012;
            speed = speed * 0.6 + (turn / Math.max((e.timeStamp - lastTime) / 1000, 0.004)) * 0.4;
            view.target += turn;
            last = e.clientX;
            lastTime = e.timeStamp;
            if (reduce.matches) {
              view.spin = view.target;
              draw(clock);
            }
          }, { signal: off.signal });
          for (const type of ["pointerup", "pointercancel"] as const) {
            canvas.addEventListener(type, (e) => {
              // Let go while moving: it keeps gliding a little, then settles.
              if (last !== null && !reduce.matches && e.timeStamp - lastTime < 80) {
                view.target += Math.max(-1.6, Math.min(1.6, speed * 0.22));
              }
              last = null;
            }, { signal: off.signal });
          }
        }
        return [view];
      });

      const draw = (t: number, all = false) => {
        for (const v of views) {
          if (!all && (v.locked || !v.onScreen)) continue;
          v.body.rotation.y = v.locked ? -0.28 : Math.sin(t * 0.7) * 0.36 + v.spin;
          renderer.render(v.scene, v.camera);
          v.ctx.drawImage(renderer.domElement, 0, 0, v.canvas.width, v.canvas.height);
        }
      };

      let raf = 0;
      let clock = 0;
      let previous = 0;
      let quality = 2; // drawing resolution, see resize()
      let frames = 0;
      let slowTime = 0;
      const loop = (now: number) => {
        const gap = (now - previous) / 1000;
        const dt = Math.max(0, Math.min(gap, 0.05));
        previous = now;
        clock += dt;
        for (const v of views) v.spin += (v.target - v.spin) * (1 - Math.exp(-dt * 9));
        draw(clock);
        // Struggling device (under about 45 frames a second): draw fewer pixels.
        frames++;
        slowTime += dt;
        if (frames === 60) {
          if (slowTime / frames > 0.022 && quality > 1) {
            quality -= 0.5;
            resize();
          }
          frames = slowTime = 0;
        }
        raf = requestAnimationFrame(loop);
      };
      const update = () => {
        cancelAnimationFrame(raf);
        if (!reduce.matches && views.some((v) => v.onScreen && !v.locked)) {
          previous = performance.now();
          frames = slowTime = 0;
          raf = requestAnimationFrame(loop);
        } else draw(clock);
      };

      const resize = () => {
        const width = views[0]?.canvas.clientWidth ?? 0;
        const size = Math.round(width * Math.min(window.devicePixelRatio || 1, 2));
        if (!size) return;
        // Normally draw at 2x, then shrink on ordinary screens: smoother edges.
        renderer.setSize(Math.round(width * quality), Math.round(width * quality), false);
        for (const v of views) {
          v.canvas.width = v.canvas.height = size;
          v.ctx.imageSmoothingQuality = "high";
        }
        draw(clock, true);
      };
      // Prepare the materials in the background so the page does not freeze.
      for (const v of views) await renderer.compileAsync(v.scene, v.camera);
      if (cancelled) return;

      const ro = new ResizeObserver(resize);
      ro.observe(host);
      resize();
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          const view = views.find((v) => v.canvas === e.target);
          if (view) view.onScreen = e.isIntersecting;
        }
        update();
      });
      for (const v of views) io.observe(v.canvas);
      reduce.addEventListener("change", update, { signal: off.signal });
      setReady(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        off.abort();
        environment.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
      };
    };

    // Wait until the section is close AND the page itself has finished loading
    // before downloading the 3D library, so the hero always comes first.
    const whenIdle = () => {
      if (cancelled) return;
      // No WebGL (very old device): the cards keep their plain text label.
      const go = () => void (cancelled || start().catch(() => {}));
      if ("requestIdleCallback" in window) window.requestIdleCallback(go, { timeout: 1500 });
      else setTimeout(go, 300);
    };
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        if (document.readyState === "complete") whenIdle();
        else window.addEventListener("load", whenIdle, { once: true });
      },
      { rootMargin: "500px" },
    );
    near.observe(host);

    return () => {
      cancelled = true;
      near.disconnect();
      window.removeEventListener("load", whenIdle);
      cleanup();
    };
  }, [comptia.items]);

  return (
    <section id="comptia" className="container-page py-20 sm:py-24">
      <SectionHeading title={comptia.heading} kicker={comptia.kicker} intro={comptia.intro} />
      <Reveal className="mt-10">
        <div
          ref={boxRef}
          className="grid gap-5 rounded-3xl border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-white/[0.03] sm:p-6 md:grid-cols-3"
        >
          {comptia.items.map((item, i) => {
            const locked = item.status !== "earned";
            return (
              <article
                key={item.name}
                className={`overflow-hidden rounded-2xl border bg-ink ${locked ? "border-white/10" : "border-[#d3121f]/50"}`}
              >
                <div
                  className="relative aspect-square w-full bg-gradient-to-b from-[#98a0af] via-[#b9bfcb] to-[#e6eaf2]"
                >
                  {!ready ? (
                    <span aria-hidden="true" className={`absolute inset-0 grid place-items-center text-6xl font-extrabold ${locked ? "text-slate-500" : "text-[#d10f1e]"}`}>
                      {item.short}
                    </span>
                  ) : null}
                  <canvas
                    ref={(el) => {
                      canvases.current[i] = el;
                    }}
                    role="img"
                    aria-label={item.alt}
                    className={`absolute inset-0 h-full w-full touch-pan-y ${locked ? "" : "cursor-grab active:cursor-grabbing"}`}
                  />
                </div>
                <div className="group relative border-t border-white/10 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className={`text-lg font-bold ${locked ? "text-slate-300" : "text-white"}`}>{item.name}</h3>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        locked ? "bg-blue-500/15 text-blue-300 ring-1 ring-inset ring-blue-400/30" : "bg-[#c8101d] text-white"
                      }`}
                    >
                      {locked ? <span aria-hidden="true" className="h-2 w-2 rounded-full bg-blue-400 motion-safe:animate-pulse" /> : <CheckIcon />}
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-400">{item.detail}</p>
                  {item.badgeUrl ? (
                    // The link covers the whole text area; the model above stays draggable.
                    <a
                      href={item.badgeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${comptia.badgeLabel}: ${item.name} (opens in a new tab)`}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-300 after:absolute after:inset-0 group-hover:text-white group-hover:underline"
                    >
                      {comptia.badgeLabel}
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : item.badgeNote ? (
                    <p className="mt-3 text-sm text-slate-400">{item.badgeNote}</p>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
