/**
 * certModels
 * ----------
 * Builds the three 3D glass awards for the CompTIA certs section, entirely in
 * code (no downloaded model files, no CompTIA logos):
 *   aplus   = clear glass hexagon
 *   netplus = clear glass disc
 *   secplus = solid grey shield (locked)
 * Small props around each one hint at the topic: PC + printer, patch panel +
 * switch, and (grey) chain + padlock, key and firewall.
 * Each stands on a base in a light photo studio (`buildStage`), lit by
 * `studio`, which is what the glass reflects. components/CertModels.tsx loads
 * this file only when it is needed.
 *
 * Speed: the props are made of many small parts. `mergeParts` joins the ones
 * that share a material, so the graphics chip gets a few big pieces per model
 * instead of a hundred small ones. The look does not change.
 */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries, toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

export type CertModelId = "aplus" | "netplus" | "secplus";

const RED = "#d10f1e";
const FLOOR = -1.28;

/* ---------- Lettering ---------- */
// Outlines of the few letters we need, from Inter ExtraBold (the site font,
// SIL Open Font License), so the 3D text matches the rest of the site.
const GLYPHS: Record<string, { w: number; d: string }> = {
  "+": { w: 685, d: "M413 226L599 226L599 360L413 360L413 549L272 549L272 360L87 360L87 226L272 226L272 36L413 36Z" },
  A: { w: 769, d: "M262 155L504 155L553 0L747 0L496 728L266 728L23 0L215 0ZM302 286L312 318C327 371 342 427 355 486C363 520 371 555 379 591C388 555 396 521 405 487C420 427 436 371 452 318L462 286Z" },
  c: { w: 595, d: "M406 3C435 13 460 26 482 43C504 60 521 81 535 105C548 129 557 157 561 187L404 213C402 198 398 185 393 174C387 162 381 152 373 144C365 136 356 130 346 126C335 122 324 120 312 120C290 120 271 126 256 138C241 151 229 168 221 191C213 214 209 241 209 272C209 303 213 330 221 353C229 375 241 393 256 405C271 417 290 423 312 423C324 423 335 421 345 417C356 413 365 407 372 399C380 391 387 382 392 371C397 360 401 347 404 333L561 359C557 389 548 415 534 439C521 463 503 484 481 500C459 517 434 530 405 539C376 548 344 553 309 553C252 553 203 541 163 517C122 494 90 461 68 419C46 376 35 327 35 271C35 215 46 166 68 124C90 82 122 49 163 25C203 2 252 -10 309 -10C344 -10 377 -6 406 3Z" },
  e: { w: 600, d: "M428 9C462 22 490 39 512 63C535 86 551 113 560 144L408 169C403 157 396 147 387 139C378 130 368 124 355 120C343 115 329 113 313 113C291 113 272 118 255 127C239 136 226 150 216 169C208 186 204 207 203 231L568 231L568 274C568 319 561 359 548 394C535 429 517 458 493 481C470 505 442 523 410 535C378 547 343 553 304 553C250 553 202 541 162 517C121 494 90 461 68 419C46 376 35 327 35 271C35 213 46 162 68 120C90 78 122 46 163 24C204 1 253 -10 310 -10C355 -10 394 -4 428 9ZM204 331C205 346 209 360 215 373C223 391 234 405 249 414C265 424 283 429 306 429C328 429 347 424 361 415C376 405 388 391 395 373C401 360 404 346 406 331Z" },
  N: { w: 765, d: "M233 301C233 320 233 343 232 370C230 398 228 428 226 461C225 478 224 495 223 513C232 494 240 476 247 460C261 432 274 405 288 380C301 355 316 329 333 301L519 0L709 0L709 728L532 728L532 418C532 397 533 371 535 340C536 309 538 278 540 245C541 233 542 222 543 211C537 226 531 240 525 254C513 282 500 308 488 331C475 355 462 377 449 399L246 728L57 728L57 0L233 0Z" },
  S: { w: 660, d: "M492 17C535 34 568 59 591 92C614 126 625 165 625 211C625 240 620 266 610 290C600 313 586 334 567 352C548 369 524 385 497 398C469 410 438 421 403 428L340 443C318 448 300 454 283 460C267 467 255 476 246 486C237 496 232 509 232 524C232 537 236 550 244 560C252 571 264 579 279 585C295 591 314 594 337 594C371 594 398 587 417 572C437 558 447 537 449 511L615 511C615 555 603 595 580 629C557 663 525 690 484 709C443 728 394 737 338 737C283 737 234 728 191 709C149 690 115 664 91 630C66 597 54 557 54 512C54 457 72 414 108 381C144 349 193 325 256 311L333 293C360 287 382 280 399 273C416 265 429 257 438 247C446 237 450 225 450 211C450 196 446 182 437 171C427 159 414 150 397 143C380 137 359 133 335 133C309 133 286 137 267 145C247 153 231 165 220 181C209 197 202 217 200 240L35 240C36 184 49 138 74 101C99 64 134 36 179 18C224 -1 277 -10 338 -10C398 -10 449 -1 492 17Z" },
  t: { w: 382, d: "M310 -5C328 -3 346 1 365 6L343 131C339 129 331 128 321 126C310 125 302 124 296 124C281 124 270 128 263 135C256 142 252 153 252 167L252 419L351 419L351 546L252 546L252 676L82 676L82 546L10 546L10 419L82 419L82 152C82 100 97 60 127 33C157 6 201 -8 259 -8C275 -8 292 -7 310 -5Z" },
};

function letters(text: string, width: number, depth: number, bevel = 0.014) {
  const path = new THREE.ShapePath();
  let x = 0;
  for (const ch of text) {
    const glyph = GLYPHS[ch];
    for (const [, cmd, args] of glyph.d.matchAll(/([MLQC])([^MLQCZ]*)/g)) {
      const n = (args.match(/-?\d+/g) ?? []).map((v, i) => +v + (i % 2 ? 0 : x));
      if (cmd === "M") path.moveTo(n[0], n[1]);
      else if (cmd === "L") path.lineTo(n[0], n[1]);
      else if (cmd === "Q") path.quadraticCurveTo(n[0], n[1], n[2], n[3]);
      else path.bezierCurveTo(n[0], n[1], n[2], n[3], n[4], n[5]);
    }
    x += glyph.w - 14;
  }
  const s = width / x;
  const geometry = new THREE.ExtrudeGeometry(path.toShapes(), {
    depth: depth / s, bevelEnabled: true, bevelSize: bevel / s, bevelThickness: bevel / s, bevelSegments: 4, curveSegments: 12,
  });
  geometry.scale(s, s, s);
  geometry.computeBoundingBox();
  const b = geometry.boundingBox!;
  geometry.translate(-(b.min.x + b.max.x) / 2, -(b.min.y + b.max.y) / 2, 0);
  return toCreasedNormals(geometry, 0.55);
}

/* ---------- Glass outlines ---------- */
function hexagon(R: number, r: number) {
  const s = new THREE.Shape();
  const corner = (i: number) => {
    const a = Math.PI / 2 + (i * Math.PI) / 3;
    return new THREE.Vector2(Math.cos(a) * R, Math.sin(a) * R);
  };
  for (let i = 0; i < 6; i++) {
    const c = corner(i);
    const a = c.clone().add(corner(i - 1).sub(c).setLength(r));
    const b = c.clone().add(corner(i + 1).sub(c).setLength(r));
    if (i) s.lineTo(a.x, a.y);
    else s.moveTo(a.x, a.y);
    s.quadraticCurveTo(c.x, c.y, b.x, b.y);
  }
  s.closePath();
  return s;
}
function disc(R: number) {
  return new THREE.Shape(
    Array.from({ length: 900 }, (_, i) => {
      const a = (i / 900) * Math.PI * 2;
      return new THREE.Vector2(Math.cos(a) * R, Math.sin(a) * R);
    }),
  );
}
function shield(k: number) {
  const s = new THREE.Shape();
  s.moveTo(0, 1.05 * k);
  s.bezierCurveTo(0.3 * k, 0.93 * k, 0.6 * k, 0.85 * k, 0.9 * k, 0.83 * k);
  s.bezierCurveTo(0.96 * k, 0, 0.68 * k, -0.72 * k, 0, -1.08 * k);
  s.bezierCurveTo(-0.68 * k, -0.72 * k, -0.96 * k, 0, -0.9 * k, 0.83 * k);
  s.bezierCurveTo(-0.6 * k, 0.85 * k, -0.3 * k, 0.93 * k, 0, 1.05 * k);
  return s;
}

/* ---------- Studio ---------- */
/** Bright studio with softboxes, plus dark strips that draw the glass edges. */
export function studio() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#b4bac6");
  const panel = (w: number, h: number, x: number, y: number, z: number, color: string, power: number) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }),
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  panel(8, 4, 0, 7, 1, "#ffffff", 7);
  panel(1.8, 7, -6, 1.5, 3.5, "#ffffff", 6);
  panel(1.2, 7, 6, 1.5, 2.5, "#ffffff", 5);
  panel(1.4, 9, -4.6, 0, -4, "#1a1d26", 1);
  panel(1.4, 9, 4.6, 0, -4, "#1a1d26", 1);
  panel(1, 9, 3, 0, 6.5, "#2a2e39", 1);
  return scene;
}

function painted(w: number, h: number, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  paint(canvas.getContext("2d")!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Backdrop, floor shadow and lights around one award. */
export function buildStage(scene: THREE.Scene, locked: boolean) {
  scene.background = painted(16, 512, (ctx) => {
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, "#98a0af");
    g.addColorStop(0.55, "#b9bfcb");
    g.addColorStop(0.74, "#ccd2dc");
    g.addColorStop(1, "#e6eaf2");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 16, 512);
  });

  // Soft dark patch where the base meets the floor, plus a hint of red bounce
  const contact = painted(256, 256, (ctx) => {
    const spot = (color: string, alpha: number, r: number) => {
      const g = ctx.createRadialGradient(128, 128, r * 0.25, 128, 128, r);
      g.addColorStop(0, `rgba(${color},${alpha})`);
      g.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
    };
    if (!locked) spot("209,15,30", 0.16, 128);
    spot("22,26,38", 0.62, 92);
  });
  const patch = new THREE.Mesh(
    new THREE.PlaneGeometry(3.5, 2.5),
    new THREE.MeshBasicMaterial({ map: contact, transparent: true, depthWrite: false, toneMapped: false }),
  );
  patch.rotation.x = -Math.PI / 2;
  patch.position.y = FLOOR + 0.002;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShadowMaterial({ color: "#1b2030", opacity: 0.3 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR;
  floor.receiveShadow = true;
  scene.add(floor, patch);

  const key = new THREE.DirectionalLight("#ffffff", locked ? 1.6 : 2.2);
  key.position.set(-2.4, 5, 3.6);
  key.castShadow = true;
  key.shadow.mapSize.set(512, 512);
  Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 2.6, bottom: -2.6, near: 1, far: 13 });
  key.shadow.radius = 4.5;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  scene.add(key);
}

/* ---------- Props ---------- */
const solid = (color: string, roughness = 0.45, metalness = 0.05) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });
// Tiny parts get simpler corners; nobody can see the difference.
const block = (w: number, h: number, d: number, r = 0.015) =>
  new RoundedBoxGeometry(w, h, d, r < 0.012 ? 1 : r < 0.03 ? 2 : 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
function put(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function group(parent: THREE.Object3D, x: number, y: number, z: number, turn = 0) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  g.rotation.y = turn;
  parent.add(g);
  return g;
}
const tube = (points: number[][], radius: number) =>
  new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z))), 90, radius, 14);

/** A+ : a PC on the left, cabled to the printer on the right, which prints the page on screen. */
function computerAndPrinter(body: THREE.Group) {
  const black = solid("#14161c", 0.35);
  const white = solid("#eef0f4", 0.4);
  const grey = solid("#aeb4bf", 0.3, 0.6);

  // The same document appears on the screen and on the printed page
  const page = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "#d10f1e";
    ctx.fillRect(x + w * 0.12, y + h * 0.12, w * 0.5, h * 0.09);
    ctx.fillStyle = "#a9afbb";
    for (let i = 0; i < 6; i++) ctx.fillRect(x + w * 0.12, y + h * (0.31 + i * 0.1), w * (i === 5 ? 0.42 : 0.76), h * 0.035);
  };

  // PC case lying flat, with the monitor standing on it
  const pc = group(body, -1.2, 0, 0.36, 0.32);
  put(pc, block(0.7, 0.13, 0.42, 0.018), black, 0, 0.08, -0.04);
  for (const x of [-0.26, 0.26]) put(pc, block(0.08, 0.02, 0.3, 0.006), grey, x, 0.01, -0.04);
  put(pc, block(0.2, 0.012, 0.01, 0.003), solid("#3a3f4a"), -0.2, 0.1, 0.171);
  for (const x of [-0.27, -0.21]) put(pc, block(0.034, 0.014, 0.01, 0.003), solid("#6d7480"), x, 0.055, 0.171);
  const power = put(pc, new THREE.CylinderGeometry(0.016, 0.016, 0.01, 24), new THREE.MeshBasicMaterial({ color: "#ff2a38", toneMapped: false }), 0.29, 0.08, 0.171);
  power.rotation.x = Math.PI / 2;
  put(pc, block(0.26, 0.018, 0.17, 0.008), grey, 0, 0.154, -0.05);
  put(pc, block(0.06, 0.2, 0.03), grey, 0, 0.25, -0.075);
  put(pc, block(0.8, 0.5, 0.045, 0.018), black, 0, 0.56, -0.03);
  const screen = painted(640, 384, (ctx) => {
    ctx.fillStyle = "#1a1d26";
    ctx.fillRect(0, 0, 640, 384);
    ctx.fillStyle = "#d10f1e";
    ctx.fillRect(0, 0, 640, 36);
    page(ctx, 215, 62, 210, 296);
  });
  const face = put(pc, new THREE.PlaneGeometry(0.755, 0.453), new THREE.MeshBasicMaterial({ map: screen, toneMapped: false }), 0, 0.56, -0.0065);
  face.castShadow = false;
  put(pc, block(0.6, 0.03, 0.2, 0.012), white, -0.04, 0.016, 0.3);
  const keys = new THREE.InstancedMesh(block(0.042, 0.014, 0.038, 0.005), black, 40);
  for (let i = 0; i < 40; i++) {
    keys.setMatrixAt(i, new THREE.Matrix4().makeTranslation(-0.292 + (i % 10) * 0.056, 0.036, 0.232 + Math.floor(i / 10) * 0.046));
  }
  pc.add(keys);
  put(pc, new THREE.SphereGeometry(0.05, 32, 20), white, 0.36, 0.008, 0.31).scale.set(0.75, 0.6, 1.15);

  const printer = group(body, 1.22, 0, 0.42, -0.34);
  put(printer, block(0.76, 0.3, 0.5, 0.045), white, 0, 0.17, 0);
  put(printer, block(0.7, 0.07, 0.44, 0.03), black, 0, 0.335, -0.01);
  put(printer, block(0.54, 0.1, 0.04, 0.01), black, 0, 0.15, 0.24);
  put(printer, block(0.05, 0.022, 0.012, 0.005), new THREE.MeshBasicMaterial({ color: "#ff2a38", toneMapped: false }), 0.29, 0.262, 0.251);
  const paper = new THREE.MeshStandardMaterial({
    roughness: 0.8,
    map: painted(256, 256, (ctx) => page(ctx, 0, 0, 256, 256)),
  });
  // Output tray with the page on it; blank paper feeds in from the back
  put(printer, block(0.52, 0.018, 0.34, 0.008), black, 0, 0.075, 0.38);
  put(printer, new THREE.BoxGeometry(0.4, 0.005, 0.36), paper, 0, 0.1, 0.39).rotation.x = 0.05;
  put(printer, new THREE.BoxGeometry(0.44, 0.34, 0.008), solid("#ffffff", 0.8), 0, 0.5, -0.17).rotation.x = -0.28;

  // One cable, plugged in at the back of the PC and the back of the printer,
  // plus the short one between the monitor and the PC
  const socket = (parent: THREE.Object3D, x: number, y: number, z: number) => put(parent, block(0.075, 0.045, 0.07, 0.01), grey, x, y, z);
  const spot = (parent: THREE.Object3D, x: number, y: number, z: number) => {
    parent.updateMatrix();
    return new THREE.Vector3(x, y, z).applyMatrix4(parent.matrix).toArray();
  };
  socket(pc, 0.12, 0.08, -0.27);
  socket(printer, 0, 0.12, -0.27);
  put(body, tube([
    spot(pc, 0.12, 0.08, -0.29), spot(pc, 0.13, 0.065, -0.38), spot(pc, 0.2, 0.02, -0.52),
    [-0.6, 0.018, -0.6], [0, 0.018, -0.64], [0.6, 0.018, -0.6],
    spot(printer, -0.1, 0.02, -0.52), spot(printer, -0.01, 0.1, -0.38), spot(printer, 0, 0.12, -0.29),
  ], 0.014), black);
  socket(pc, -0.16, 0.08, -0.27);
  put(pc, tube([[-0.16, 0.08, -0.29], [-0.16, 0.12, -0.37], [-0.13, 0.36, -0.26], [-0.12, 0.47, -0.1], [-0.12, 0.5, -0.05]], 0.012), black);
}

/** Net+ : a patch panel on top of a switch, joined by short patch cords (both ends plugged in). */
function switchAndCables(body: THREE.Group) {
  const metal = solid("#1b1e26", 0.38, 0.5);
  const red = solid("#d9141f", 0.42);
  const white = solid("#f1f3f7", 0.42);
  const dark = solid("#07080b", 0.6);
  const steel = solid("#8c93a0", 0.35, 0.7);
  const rack = group(body, 0, 0, 0.8);
  const PORTS = 12;
  const portX = (i: number) => -0.66 + i * 0.12;
  const cord = (i: number) => (i % 6 < 4 ? (i < 6 ? red : white) : null);

  // Side rails hold the two units together
  for (const x of [-0.86, 0.86]) put(rack, block(0.05, 0.56, 0.42, 0.012), steel, x, 0.28, -0.02);
  const UNITS = [0.16, 0.41]; // switch below, patch panel above
  UNITS.forEach((y, unit) => {
    put(rack, block(1.67, 0.215, 0.46, 0.014), metal, 0, y, -0.02);
    put(rack, block(1.67, 0.014, 0.01, 0.004), unit ? steel : red, 0, y + 0.092, 0.211);
    for (let i = 0; i < PORTS; i++) {
      put(rack, block(0.094, 0.084, 0.012, 0.004), steel, portX(i), y - 0.012, 0.211);
      put(rack, block(0.074, 0.062, 0.014, 0.003), dark, portX(i), y - 0.014, 0.213);
      if (!unit) {
        // A switch light is green only when a cord is plugged into its port
        const led = new THREE.MeshBasicMaterial({ color: cord(i) ? "#35e588" : "#3b404b", toneMapped: false });
        put(rack, block(0.028, 0.014, 0.01, 0.003), led, portX(i), y + 0.056, 0.212).castShadow = false;
      }
    }
  });

  // Matching short cords: straight out, one even loop, straight back in
  for (let i = 0; i < PORTS; i++) {
    const color = cord(i);
    if (!color) continue;
    const x = portX(i);
    const top = UNITS[1] - 0.014;
    const low = UNITS[0] - 0.014;
    for (const y of [top, low]) {
      put(rack, block(0.064, 0.052, 0.07, 0.01), color, x, y, 0.245);
      put(rack, new THREE.CylinderGeometry(0.019, 0.025, 0.045, 20), color, x, y, 0.3).rotation.x = Math.PI / 2;
    }
    const loop = new THREE.CurvePath<THREE.Vector3>();
    const v = (y: number, z: number) => new THREE.Vector3(x, y, z);
    loop.add(new THREE.CubicBezierCurve3(v(top, 0.31), v(top, 0.47), v(low, 0.47), v(low, 0.31)));
    put(rack, new THREE.TubeGeometry(loop, 48, 0.0175, 16), color);
  }
}

/** Sec+ : chained and padlocked, with a key and a small firewall. All grey. */
function lockKeyAndFirewall(body: THREE.Group) {
  const pale = solid("#a9afba", 0.36, 0.55);
  const mid = solid("#7b818c", 0.45, 0.35);
  const dark = solid("#474c56", 0.45, 0.35);
  const hole = solid("#17191e", 0.8);

  // Chain across the shield: links alternate flat and on edge
  const N = 21;
  const link = new THREE.InstancedMesh(new THREE.TorusGeometry(0.047, 0.0155, 12, 28), pale, N);
  for (let i = 0; i < N; i++) {
    const u = (i / (N - 1)) * 2 - 1;
    const turn = new THREE.Quaternion().setFromEuler(new THREE.Euler(i % 2 ? Math.PI / 2 - 0.35 : 0.35, 0, Math.atan(0.42 * u), "ZYX"));
    const at = new THREE.Vector3(u * 0.93, 0.92 + 0.22 * u * u, 0.215 - 0.1 * u * u);
    link.setMatrixAt(i, new THREE.Matrix4().compose(at, turn, new THREE.Vector3(1.45, 1, 1)));
  }
  link.castShadow = link.receiveShadow = true;
  body.add(link);

  const lock = group(body, 0, 0.78, 0.33);
  const arch = new THREE.CurvePath<THREE.Vector3>();
  const v = (x: number, y: number) => new THREE.Vector3(x, y, 0);
  arch.add(new THREE.LineCurve3(v(-0.13, -0.03), v(-0.13, 0.13)));
  arch.add(new THREE.CubicBezierCurve3(v(-0.13, 0.13), v(-0.13, 0.31), v(0.13, 0.31), v(0.13, 0.13)));
  arch.add(new THREE.LineCurve3(v(0.13, 0.13), v(0.13, -0.03)));
  put(lock, new THREE.TubeGeometry(arch, 80, 0.036, 18), pale);
  put(lock, block(0.5, 0.4, 0.18, 0.05), dark, 0, -0.17, 0);
  put(lock, new THREE.CylinderGeometry(0.043, 0.043, 0.02, 28), hole, 0, -0.14, 0.09).rotation.x = Math.PI / 2;
  put(lock, block(0.034, 0.12, 0.02, 0.006), hole, 0, -0.205, 0.09);

  // Firewall: staggered bricks with a flame in front
  const wall = group(body, -1.2, 0, 0.36, 0.34);
  for (let row = 0; row < 5; row++) {
    const cuts = row % 2 ? [-0.36, -0.24, 0, 0.24, 0.36] : [-0.36, -0.12, 0.12, 0.36];
    for (let i = 0; i < cuts.length - 1; i++) {
      const w = cuts[i + 1] - cuts[i];
      put(wall, block(w - 0.014, 0.106, 0.15, 0.012), (row + i) % 3 ? mid : dark, cuts[i] + w / 2, 0.06 + row * 0.12, 0);
    }
  }
  const flame = new THREE.Shape();
  flame.moveTo(0, 0);
  flame.bezierCurveTo(-0.2, 0.01, -0.21, 0.19, -0.11, 0.28);
  flame.bezierCurveTo(-0.1, 0.23, -0.08, 0.21, -0.055, 0.2);
  flame.bezierCurveTo(-0.07, 0.31, -0.01, 0.4, 0.05, 0.45);
  flame.bezierCurveTo(0.04, 0.34, 0.17, 0.26, 0.17, 0.14);
  flame.bezierCurveTo(0.17, 0.05, 0.1, 0, 0, 0);
  put(wall, new THREE.ExtrudeGeometry(flame, { depth: 0.03, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 4, curveSegments: 24 }), solid("#c6cbd4", 0.45), 0, 0.09, 0.09);

  // Key: tip on the floor, shaft resting on the edge of the base
  const key = group(body, 1.075, 0.02, 0.3);
  key.rotation.z = 0.6;
  put(key, new THREE.TorusGeometry(0.13, 0.036, 16, 48), pale, 0, 0.75, 0);
  put(key, new THREE.CylinderGeometry(0.03, 0.03, 0.63, 24), pale, 0, 0.315, 0);
  put(key, block(0.13, 0.05, 0.036, 0.008), pale, 0.07, 0.06, 0);
  put(key, block(0.1, 0.05, 0.036, 0.008), pale, 0.055, 0.15, 0);
}

const PROPS: Record<CertModelId, (body: THREE.Group) => void> = {
  aplus: computerAndPrinter,
  netplus: switchAndCables,
  secplus: lockKeyAndFirewall,
};

/* ---------- Merging ---------- */
/** Joins all parts that share the same kind of material into one mesh each. */
function mergeParts(body: THREE.Group) {
  const groups = new Map<string, { material: THREE.Material; shadow: boolean; parts: THREE.BufferGeometry[] }>();
  const done: THREE.Object3D[] = [];
  body.updateMatrixWorld(true);
  const toBody = body.matrixWorld.clone().invert();

  body.traverse((o) => {
    if (!(o instanceof THREE.Mesh)) return;
    const m = o.material as THREE.MeshPhysicalMaterial;
    if (m.transmission) return; // the glass stays on its own
    const key = [m.type, m.color.getHex(), m.roughness, m.metalness, m.clearcoat, m.map?.uuid, m.transparent, o.castShadow].join();
    const entry = groups.get(key) ?? { material: m, shadow: o.castShadow, parts: [] };
    groups.set(key, entry);

    const place = toBody.clone().multiply(o.matrixWorld);
    const copies = o instanceof THREE.InstancedMesh ? o.count : 1;
    for (let i = 0; i < copies; i++) {
      const g = new THREE.BufferGeometry();
      for (const name of ["position", "normal", "uv"]) g.setAttribute(name, o.geometry.getAttribute(name).clone());
      g.setIndex(o.geometry.index ? o.geometry.index.clone() : Array.from({ length: g.getAttribute("position").count }, (_, n) => n));
      if (o instanceof THREE.InstancedMesh) {
        const own = new THREE.Matrix4();
        o.getMatrixAt(i, own);
        g.applyMatrix4(own);
      }
      entry.parts.push(g.applyMatrix4(place));
    }
    done.push(o);
  });

  done.forEach((o) => o.removeFromParent());
  for (const { material, shadow, parts } of groups.values()) {
    const mesh = new THREE.Mesh(mergeGeometries(parts), material);
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    body.add(mesh);
  }
}

/* ---------- The awards ---------- */
const NAMES: Record<CertModelId, { text: string; width: number; outline: () => THREE.Shape }> = {
  aplus: { text: "A+", width: 1.0, outline: () => hexagon(1, 0.03) },
  netplus: { text: "Net+", width: 1.36, outline: () => disc(0.93) },
  secplus: { text: "Sec+", width: 1.2, outline: () => shield(0.93) },
};

export function buildCertModel(id: CertModelId, locked: boolean) {
  const { text, width, outline } = NAMES[id];
  const body = new THREE.Group();
  body.scale.setScalar(1.02);
  body.position.y = FLOOR;

  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, y: number, z = 0, shadow = true) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0, y, z);
    mesh.castShadow = shadow;
    mesh.receiveShadow = shadow;
    body.add(mesh);
  };
  const matte = (color: string) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.05 });
  const polished = (color: string) =>
    new THREE.MeshPhysicalMaterial({ color, roughness: 0.4, clearcoat: 0.45, clearcoatRoughness: 0.12, envMapIntensity: 0.75 });

  // Two-part base: polished black block with a red plate on top
  add(new RoundedBoxGeometry(1.5, 0.34, 0.8, 5, 0.03), locked ? matte("#4e535c") : polished("#0c0d11"), 0.17);
  add(new RoundedBoxGeometry(1.5, 0.06, 0.8, 4, 0.014), locked ? matte("#737983") : polished(RED), 0.37);

  // Glass slab with polished, angled edges
  const slab = toCreasedNormals(
    new THREE.ExtrudeGeometry(outline(), {
      depth: 0.18, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: locked ? 6 : 1, curveSegments: 48,
    }),
    0.4,
  );
  const glass = new THREE.MeshPhysicalMaterial({
    color: "#ffffff", roughness: 0, metalness: 0, transmission: 1, thickness: 0.45, ior: 1.5, dispersion: 0.6,
    attenuationColor: new THREE.Color("#ffe6e7"), attenuationDistance: 3, envMapIntensity: 1.35, side: THREE.DoubleSide,
    depthWrite: false, // so the lettering also shows through from behind
  });
  add(slab, locked ? matte("#6f757f") : glass, 1.38, -0.09, locked);

  // Raised lettering on the front of the glass
  const ink = locked ? matte("#c3c8d0") : polished(RED);
  // Drawn after the glass, otherwise the glass shows a doubled copy of it.
  ink.transparent = !locked;
  add(letters(text, width, 0.05), ink, 1.38, 0.155);

  PROPS[id](body);
  mergeParts(body);
  return body;
}
