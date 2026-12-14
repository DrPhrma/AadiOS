import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface GlobePoint {
  x: number;
  y: number;
  z: number;
  isLand: boolean;
  isCity: boolean;
}

interface Satellite {
  ring: number;
  angle: number;
  speed: number;
  size: number;
}

interface GreatCircleArc {
  from: [number, number]; // [lon, lat]
  to: [number, number];
  progress: number;
  speed: number;
}

// High-detail continent & major island polygons [lon, lat]
const CONTINENTS: [number, number][][] = [
  // North & Central America
  [
    [-168, 65], [-162, 70], [-156, 71], [-140, 70], [-130, 70], [-120, 69],
    [-105, 70], [-94, 71], [-82, 70], [-78, 63], [-66, 62], [-56, 53],
    [-53, 47], [-60, 46], [-66, 44], [-70, 42], [-75, 35], [-80, 31],
    [-81, 25], [-83, 29], [-88, 30], [-94, 29], [-97, 26], [-96, 19],
    [-91, 18], [-88, 21], [-87, 16], [-84, 14], [-83, 10], [-78, 8],
    [-82, 9], [-86, 11], [-92, 14], [-100, 17], [-106, 21], [-110, 24],
    [-114, 30], [-117, 32], [-121, 35], [-124, 41], [-124, 48], [-129, 54],
    [-136, 58], [-146, 60], [-153, 59], [-161, 56], [-166, 61],
  ],
  // Cuba & Hispaniola
  [[-84, 22], [-75, 20], [-74, 21], [-80, 23]],
  [[-74, 19], [-68, 18], [-69, 20], [-73, 20]],
  // Greenland & Iceland
  [[-52, 60], [-43, 60], [-36, 65], [-21, 70], [-18, 77], [-24, 82], [-48, 83], [-64, 78], [-58, 68]],
  [[-24, 65], [-14, 66], [-14, 64], [-22, 63]],
  // South America
  [
    [-78, 9], [-74, 11], [-69, 12], [-62, 10], [-54, 5], [-50, 1],
    [-42, -3], [-35, -6], [-37, -13], [-40, -21], [-45, -24], [-48, -28],
    [-53, -34], [-58, -38], [-64, -42], [-67, -50], [-68, -55], [-74, -53],
    [-75, -45], [-73, -36], [-71, -26], [-70, -18], [-77, -12], [-81, -5],
    [-79, 2],
  ],
  // UK & Ireland
  [[-6, 50], [-5, 55], [-5, 58], [-2, 58], [1, 53], [1, 51]],
  [[-10, 52], [-9, 55], [-6, 55], [-6, 52]],
  // Continental Europe + Scandinavia + Italy + Iberia + Greece
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [7, 54], [9, 57],
    [11, 56], [5, 60], [8, 64], [15, 69], [25, 71], [31, 70], [42, 67],
    [56, 67], [60, 62], [52, 50], [44, 44], [38, 45], [31, 46], [28, 42],
    [24, 38], [22, 37], [19, 40], [16, 38], [13, 42], [11, 44], [8, 44],
    [3, 43], [0, 39], [-5, 36],
  ],
  // Africa
  [
    [-17, 15], [-16, 22], [-12, 28], [-6, 35], [5, 37], [11, 37], [13, 33],
    [20, 32], [32, 31], [37, 22], [43, 12], [51, 12], [47, 5], [41, -2],
    [40, -10], [36, -18], [35, -24], [30, -31], [24, -34], [18, -35],
    [15, -27], [13, -17], [12, -8], [9, -1], [9, 4], [2, 6], [-7, 4],
    [-14, 9], [-17, 14],
  ],
  // Madagascar
  [[44, -25], [47, -25], [50, -13], [46, -15]],
  // Asia (Arabia, India, SE Asia, China, Korea, Siberia)
  [
    [27, 41], [36, 41], [44, 42], [52, 46], [58, 66], [70, 72], [88, 75],
    [108, 76], [132, 73], [158, 70], [178, 66], [170, 61], [162, 56],
    [156, 51], [142, 54], [138, 47], [132, 43], [128, 35], [126, 38],
    [122, 39], [121, 32], [121, 25], [115, 22], [108, 20], [109, 13],
    [105, 9], [103, 2], [100, 7], [98, 15], [94, 17], [90, 22], [85, 19],
    [80, 12], [78, 8], [75, 14], [72, 20], [68, 23], [61, 25], [56, 26],
    [49, 29], [54, 24], [59, 22], [52, 16], [44, 13], [40, 20], [35, 29],
    [35, 36],
  ],
  // Sri Lanka & Taiwan & Philippines
  [[80, 9], [82, 8], [81, 6], [79, 7]],
  [[120, 22], [122, 25], [121, 25], [120, 23]],
  [[120, 18], [123, 14], [126, 7], [122, 7], [120, 14]],
  // Japan
  [[130, 31], [134, 34], [139, 35], [141, 40], [145, 44], [141, 45], [139, 39], [135, 35], [130, 33]],
  // Indonesia & Papua New Guinea
  [[96, 5], [104, -1], [106, -6], [102, -4], [97, 1]],
  [[109, 2], [117, 6], [118, -3], [111, -3]],
  [[132, -2], [141, -3], [150, -10], [144, -8], [135, -5]],
  // Australia & Tasmania & New Zealand
  [
    [114, -22], [121, -18], [130, -12], [136, -12], [137, -15], [141, -16],
    [143, -11], [146, -17], [151, -23], [153, -28], [150, -37], [144, -39],
    [138, -36], [132, -32], [124, -34], [115, -34], [113, -26],
  ],
  [[145, -41], [148, -41], [147, -43], [145, -43]],
  [[167, -46], [172, -41], [178, -37], [175, -41], [170, -45]],
];

function pointInPoly(lon: number, lat: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isContinent(lon: number, lat: number): boolean {
  for (const poly of CONTINENTS) {
    if (pointInPoly(lon, lat, poly)) return true;
  }
  return false;
}

function latLonToVec(lonDeg: number, latDeg: number): [number, number, number] {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  return [
    Math.cos(lat) * Math.cos(lon),
    -Math.sin(lat),
    Math.cos(lat) * Math.sin(lon),
  ];
}

function buildEarthSphere(count: number): GlobePoint[] {
  const pts: GlobePoint[] = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const radius = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * radius;
    const z = Math.sin(theta) * radius;

    const lat = (Math.asin(-y) * 180) / Math.PI;
    const lon = (Math.atan2(z, x) * 180) / Math.PI;
    const land = isContinent(lon, lat);

    pts.push({
      x,
      y,
      z,
      isLand: land,
      isCity: land && i % 41 === 0,
    });
  }
  return pts;
}

/**
 * High-definition interactive 3D Earth & Satellite Telemetry Globe on HTML5 Canvas.
 * Features 5,200+ dot-matrix landmass points, 3D graticule meridians/parallels,
 * great-circle network arcs, 3 orbiting mini-satellites with solar wings, and
 * interactive click-and-drag + hover 3D rotation.
 */
export function CyberGlobeCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const points = buildEarthSphere(5200);

    // 3 mini-satellites on distinct orbital planes
    const satellites: Satellite[] = [
      { ring: 0, angle: 0.6, speed: 0.0085, size: 1.0 },
      { ring: 1, angle: 2.8, speed: -0.0068, size: 0.9 },
      { ring: 2, angle: 4.4, speed: 0.0102, size: 0.85 },
    ];

    const arcs: GreatCircleArc[] = [
      { from: [-74, 40], to: [0, 51], progress: 0.1, speed: 0.0045 },
      { from: [0, 51], to: [77, 28], progress: 0.45, speed: 0.004 },
      { from: [77, 28], to: [139, 35], progress: 0.7, speed: 0.0048 },
      { from: [-122, 37], to: [139, 35], progress: 0.25, speed: 0.0036 },
      { from: [-46, -23], to: [18, -33], progress: 0.55, speed: 0.0042 },
    ];

    let rafId = 0;
    let rotY = -0.85;
    let rotX = 0.26;
    let velY = 0;
    let velX = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let targetHoverX = 0;
    let targetHoverY = 0;
    let hoverX = 0;
    let hoverY = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = 0;
      velY = 0;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        velY = dx * 0.0065;
        velX = dy * 0.0055;
        rotY += velY;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
        return;
      }

      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetHoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.3;
      targetHoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.22;
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);

    const ringTilts = [
      { rx: 1.15, rz: 0.32, scale: 1.24, alpha: 0.22 },
      { rx: -0.95, rz: -0.48, scale: 1.38, alpha: 0.14 },
      { rx: 0.42, rz: 1.12, scale: 1.16, alpha: 0.17 },
    ];

    const project = (
      x: number,
      y: number,
      z: number,
      cx: number,
      cy: number,
      r: number,
      ry: number,
      rx: number,
    ) => {
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;

      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;

      const perspective = 2.9 / (2.9 - z2 * 0.65);
      return {
        sx: cx + x1 * r * perspective,
        sy: cy + y2 * r * perspective,
        z: z2,
      };
    };

    const ringPoint = (ringIdx: number, angle: number) => {
      const ring = ringTilts[ringIdx];
      const lx = Math.cos(angle) * ring.scale;
      const ly = Math.sin(angle) * ring.scale * Math.cos(ring.rx);
      const lz = Math.sin(angle) * ring.scale * Math.sin(ring.rx);
      const cz = Math.cos(ring.rz);
      const sz = Math.sin(ring.rz);
      return [lx * cz - ly * sz, lx * sz + ly * cz, lz] as const;
    };

    const drawSatellite = (
      sx: number,
      sy: number,
      tangentAngle: number,
      z: number,
      size: number,
    ) => {
      const depthAlpha = Math.max(0.28, Math.min(1, (z + 1.2) * 0.52));
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate(tangentAngle);
      ctx.scale(size, size);
      ctx.globalAlpha = depthAlpha;

      // Solar panel wings (left & right)
      ctx.fillStyle = "rgba(180, 194, 210, 0.85)";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
      ctx.lineWidth = 0.6;
      ctx.fillRect(-10, -1.8, 6.2, 3.6);
      ctx.strokeRect(-10, -1.8, 6.2, 3.6);
      ctx.fillRect(3.8, -1.8, 6.2, 3.6);
      ctx.strokeRect(3.8, -1.8, 6.2, 3.6);

      // Central metallic satellite bus
      ctx.fillStyle = "#f1f5f9";
      ctx.fillRect(-2.6, -2.6, 5.2, 5.2);

      // Telemetry beacon dot
      ctx.beginPath();
      ctx.arc(0, 0, 1.4, 0, Math.PI * 2);
      ctx.fillStyle = "#8fad9c";
      ctx.shadowColor = "rgba(143, 173, 156, 0.95)";
      ctx.shadowBlur = 8;
      ctx.fill();
      ctx.restore();
    };

    const drawFrame = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) {
        if (!reduced) rafId = requestAnimationFrame(drawFrame);
        return;
      }

      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const radius = Math.min(w, h) * 0.335;

      if (!isDragging) {
        velY *= 0.94;
        velX *= 0.94;
        rotY += velY;
        rotX = Math.max(-1.1, Math.min(1.1, rotX + velX));
      }

      hoverX += (targetHoverX - hoverX) * 0.05;
      hoverY += (targetHoverY - hoverY) * 0.05;

      const currentRY = rotY + hoverX;
      const currentRX = rotX + hoverY;

      // Multi-layer atmospheric radial halo
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        radius * 0.2,
        cx,
        cy,
        radius * 1.68,
      );
      halo.addColorStop(0, "rgba(224, 229, 238, 0.13)");
      halo.addColorStop(0.55, "rgba(215, 221, 230, 0.04)");
      halo.addColorStop(1, "rgba(8, 9, 11, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      // Inner sphere shading + crisp atmospheric rim
      const sphereShade = ctx.createRadialGradient(
        cx - radius * 0.28,
        cy - radius * 0.28,
        radius * 0.08,
        cx,
        cy,
        radius * 1.025,
      );
      sphereShade.addColorStop(0, "rgba(30, 35, 46, 0.4)");
      sphereShade.addColorStop(0.7, "rgba(10, 12, 16, 0.62)");
      sphereShade.addColorStop(0.95, "rgba(215, 221, 230, 0.16)");
      sphereShade.addColorStop(1, "rgba(244, 246, 250, 0.3)");
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.02, 0, Math.PI * 2);
      ctx.fillStyle = sphereShade;
      ctx.fill();
      ctx.strokeStyle = "rgba(244, 246, 250, 0.34)";
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // Latitude graticules
      ctx.lineWidth = 0.65;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
      for (const latDeg of [-60, -30, 0, 30, 60]) {
        const lat = (latDeg * Math.PI) / 180;
        const rLat = Math.cos(lat);
        const yLat = -Math.sin(lat);
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= 64; s++) {
          const lon = (s / 64) * Math.PI * 2;
          const p = project(
            Math.cos(lon) * rLat,
            yLat,
            Math.sin(lon) * rLat,
            cx,
            cy,
            radius,
            currentRY,
            currentRX,
          );
          if (p.z > -0.05) {
            if (!started) {
              ctx.moveTo(p.sx, p.sy);
              started = true;
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Longitude meridians (every 30 deg)
      for (let lonDeg = 0; lonDeg < 180; lonDeg += 30) {
        const lon = (lonDeg * Math.PI) / 180;
        ctx.beginPath();
        let started = false;
        for (let s = 0; s <= 64; s++) {
          const a = (s / 64) * Math.PI * 2;
          const p = project(
            Math.cos(a) * Math.cos(lon),
            Math.sin(a),
            Math.cos(a) * Math.sin(lon),
            cx,
            cy,
            radius,
            currentRY,
            currentRX,
          );
          if (p.z > -0.05) {
            if (!started) {
              ctx.moveTo(p.sx, p.sy);
              started = true;
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Orbital rings
      ringTilts.forEach((ring, idx) => {
        ctx.beginPath();
        const steps = 90;
        for (let s = 0; s <= steps; s++) {
          const a = (s / steps) * Math.PI * 2;
          const [tx, ty, tz] = ringPoint(idx, a);
          const p = project(
            tx,
            ty,
            tz,
            cx,
            cy,
            radius,
            currentRY * 0.35,
            currentRX * 0.35,
          );
          if (s === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = `rgba(224, 229, 238, ${ring.alpha})`;
        ctx.lineWidth = idx === 0 ? 1.05 : 0.75;
        ctx.setLineDash(idx === 1 ? [3, 6] : []);
        ctx.stroke();
        ctx.setLineDash([]);
      });

      // Project & depth-sort Earth points
      const projected = points
        .map((pt) => {
          const p = project(pt.x, pt.y, pt.z, cx, cy, radius, currentRY, currentRX);
          return { ...p, isLand: pt.isLand, isCity: pt.isCity };
        })
        .sort((a, b) => a.z - b.z);

      // Render high-definition continent landmass & subtle ocean grid dots
      for (const p of projected) {
        const depth = (p.z + 1) * 0.5;
        if (p.isLand) {
          if (p.z < -0.14) continue;
          const alpha = 0.25 + depth * 0.75;
          const size = p.isCity ? 1.7 + depth * 1.15 : 0.85 + depth * 0.65;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, size, 0, Math.PI * 2);
          ctx.fillStyle =
            p.isCity && depth > 0.65
              ? `rgba(143, 173, 156, ${alpha.toFixed(3)})`
              : `rgba(246, 248, 252, ${alpha.toFixed(3)})`;
          ctx.fill();
        } else if (depth > 0.48) {
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 0.42, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(141, 147, 158, ${(depth * 0.1).toFixed(3)})`;
          ctx.fill();
        }
      }

      // Curved great-circle network arcs & traveling packets
      for (const arc of arcs) {
        if (!reduced) {
          arc.progress = (arc.progress + arc.speed) % 1;
        }
        const v1 = latLonToVec(arc.from[0], arc.from[1]);
        const v2 = latLonToVec(arc.to[0], arc.to[1]);

        ctx.beginPath();
        let started = false;
        const arcSteps = 28;
        let pktPos: { sx: number; sy: number; z: number } | null = null;

        for (let s = 0; s <= arcSteps; s++) {
          const t = s / arcSteps;
          const ix = v1[0] * (1 - t) + v2[0] * t;
          const iy = v1[1] * (1 - t) + v2[1] * t;
          const iz = v1[2] * (1 - t) + v2[2] * t;
          const len = Math.hypot(ix, iy, iz) || 1;
          const lift = 1 + Math.sin(t * Math.PI) * 0.13;
          const p = project(
            (ix / len) * lift,
            (iy / len) * lift,
            (iz / len) * lift,
            cx,
            cy,
            radius,
            currentRY,
            currentRX,
          );
          if (p.z > 0) {
            if (!started) {
              ctx.moveTo(p.sx, p.sy);
              started = true;
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          } else {
            started = false;
          }

          if (Math.abs(t - arc.progress) < 1 / (arcSteps * 1.8)) {
            pktPos = p;
          }
        }
        ctx.strokeStyle = "rgba(143, 173, 156, 0.34)";
        ctx.lineWidth = 1;
        ctx.stroke();

        if (pktPos && pktPos.z > 0.05) {
          ctx.beginPath();
          ctx.arc(pktPos.sx, pktPos.sy, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(244, 246, 250, 0.96)";
          ctx.shadowColor = "rgba(143, 173, 156, 0.9)";
          ctx.shadowBlur = 8;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Render 3 orbiting mini-satellites with solar wings & faint trails
      for (const sat of satellites) {
        if (!reduced) sat.angle += sat.speed;

        // Faint orbital trail behind satellite
        const trailDir = sat.speed >= 0 ? -1 : 1;
        ctx.beginPath();
        for (let t = 0; t <= 12; t++) {
          const ta = sat.angle + trailDir * t * 0.045;
          const [tx, ty, tz] = ringPoint(sat.ring, ta);
          const tp = project(
            tx,
            ty,
            tz,
            cx,
            cy,
            radius,
            currentRY * 0.35,
            currentRX * 0.35,
          );
          if (t === 0) ctx.moveTo(tp.sx, tp.sy);
          else ctx.lineTo(tp.sx, tp.sy);
        }
        ctx.strokeStyle = "rgba(232, 234, 239, 0.35)";
        ctx.lineWidth = 1.1;
        ctx.stroke();

        const [tx, ty, tz] = ringPoint(sat.ring, sat.angle);
        const [tx2, ty2, tz2] = ringPoint(sat.ring, sat.angle + 0.04);
        const p = project(
          tx,
          ty,
          tz,
          cx,
          cy,
          radius,
          currentRY * 0.35,
          currentRX * 0.35,
        );
        const pNext = project(
          tx2,
          ty2,
          tz2,
          cx,
          cy,
          radius,
          currentRY * 0.35,
          currentRX * 0.35,
        );
        const tangentAngle = Math.atan2(pNext.sy - p.sy, pNext.sx - p.sx);
        drawSatellite(p.sx, p.sy, tangentAngle, p.z, sat.size);
      }

      if (!reduced && !isDragging) {
        rotY += 0.0018;
      }
      if (!reduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D Earth and orbiting satellites — drag to rotate"
      className={className}
    />
  );
}
