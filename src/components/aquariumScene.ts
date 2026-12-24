import type { SeaCreatureId } from "../types";

export interface AquariumFishEntity {
  uid: string;
  species: SeaCreatureId;
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseSize: number;
  phase: number;
  facing: 1 | -1;
  happyTimer: number;
  fedCount: number;
}

export type RareVisitorKind =
  | "mermaid"
  | "rainbow_dragon"
  | "crystal_angel"
  | "aurora_jelly";

export interface RareVisitorEntity {
  id: number;
  kind: RareVisitorKind;
  name: string;
  greeting: string;
  x: number;
  y: number;
  baseY: number;
  speed: number;
  facing: 1 | -1;
  phase: number;
  greetCooldown: number;
  sparkleTimer: number;
  size: number;
}

export interface SparkleDot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

export interface FoodPelletEntity {
  id: number;
  x: number;
  y: number;
  vy: number;
  color: string;
  swayPhase: number;
  radius: number;
}

export interface WaterBubble {
  x: number;
  y: number;
  radius: number;
  speed: number;
  sway: number;
}

export interface FloatingReaction {
  x: number;
  y: number;
  vy: number;
  life: number;
  maxLife: number;
  text: string;
  color: string;
  isHeart?: boolean;
}

export interface WaterRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
}

export function drawAquariumFish(
  ctx: CanvasRenderingContext2D,
  fish: AquariumFishEntity,
  timeSec: number
) {
  const bob = Math.sin(timeSec * 2.4 + fish.phase) * 3.2;
  const wag = Math.sin(timeSec * (fish.happyTimer > 0 ? 14 : 6.2) + fish.phase) * 0.22;
  const scaleBounce = fish.happyTimer > 0 ? 1 + Math.sin(fish.happyTimer * Math.PI * 3) * 0.14 : 1;

  ctx.save();
  ctx.translate(fish.x, fish.y + bob);
  ctx.scale(fish.facing * scaleBounce, scaleBounce);
  const r = fish.size;

  // Soft glow when happy/recently fed
  if (fish.happyTimer > 0) {
    ctx.save();
    ctx.globalAlpha = Math.min(0.45, fish.happyTimer * 0.4);
    ctx.fillStyle = "#FFF3B0";
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  switch (fish.species) {
    case "clownfish": {
      // Tail
      ctx.save();
      ctx.translate(-r * 0.8, 0);
      ctx.rotate(wag);
      ctx.fillStyle = "#FF7E3E";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-r * 0.48, -r * 0.38);
      ctx.lineTo(-r * 0.4, 0);
      ctx.lineTo(-r * 0.48, r * 0.38);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Body
      ctx.fillStyle = "#FF7E3E";
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.9, r * 0.54, 0, 0, Math.PI * 2);
      ctx.fill();

      // White stripes
      ctx.strokeStyle = "#FFF9F2";
      ctx.lineWidth = r * 0.2;
      ctx.beginPath();
      ctx.moveTo(-r * 0.25, -r * 0.45);
      ctx.quadraticCurveTo(-r * 0.15, 0, -r * 0.25, r * 0.45);
      ctx.moveTo(r * 0.22, -r * 0.45);
      ctx.quadraticCurveTo(r * 0.3, 0, r * 0.22, r * 0.45);
      ctx.stroke();

      // Top fin
      ctx.fillStyle = "#FF9A62";
      ctx.beginPath();
      ctx.ellipse(-r * 0.05, -r * 0.52, r * 0.32, r * 0.18, -0.2, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, r * 0.52, -r * 0.1, r * 0.11);
      break;
    }

    case "shark": {
      // Tail
      ctx.save();
      ctx.translate(-r * 0.95, 0);
      ctx.rotate(wag);
      ctx.fillStyle = "#6B9CC3";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-r * 0.55, -r * 0.48);
      ctx.lineTo(-r * 0.25, 0);
      ctx.lineTo(-r * 0.52, r * 0.36);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Dorsal fin
      ctx.fillStyle = "#5B8DB5";
      ctx.beginPath();
      ctx.moveTo(-r * 0.12, -r * 0.42);
      ctx.lineTo(r * 0.05, -r * 0.95);
      ctx.lineTo(r * 0.32, -r * 0.38);
      ctx.closePath();
      ctx.fill();

      // Body
      ctx.fillStyle = "#6B9CC3";
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.08, r * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Pale belly
      ctx.fillStyle = "#EBF4FB";
      ctx.beginPath();
      ctx.ellipse(r * 0.08, r * 0.22, r * 0.85, r * 0.25, 0, 0, Math.PI);
      ctx.fill();

      // Friendly smile
      ctx.strokeStyle = "#365773";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(r * 0.65, r * 0.14, r * 0.18, 0.2, Math.PI * 0.8);
      ctx.stroke();
      drawCuteEye(ctx, r * 0.65, -r * 0.12, r * 0.1);
      break;
    }

    case "orca": {
      // Tail
      ctx.save();
      ctx.translate(-r * 0.95, 0);
      ctx.rotate(wag);
      ctx.fillStyle = "#282D3C";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-r * 0.5, -r * 0.45);
      ctx.lineTo(-r * 0.22, 0);
      ctx.lineTo(-r * 0.5, r * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Tall dorsal fin
      ctx.fillStyle = "#282D3C";
      ctx.beginPath();
      ctx.moveTo(-r * 0.15, -r * 0.44);
      ctx.lineTo(0, -r * 1.02);
      ctx.lineTo(r * 0.25, -r * 0.4);
      ctx.closePath();
      ctx.fill();

      // Body
      ctx.fillStyle = "#282D3C";
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.1, r * 0.54, 0, 0, Math.PI * 2);
      ctx.fill();

      // White belly & signature eye patch
      ctx.fillStyle = "#F8FAFC";
      ctx.beginPath();
      ctx.ellipse(r * 0.12, r * 0.25, r * 0.8, r * 0.26, 0, 0, Math.PI);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(r * 0.44, -r * 0.16, r * 0.22, r * 0.11, -0.25, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, r * 0.68, -r * 0.1, r * 0.09);
      break;
    }

    case "otter": {
      // Swimming tail
      ctx.save();
      ctx.translate(-r * 0.82, r * 0.1);
      ctx.rotate(wag);
      ctx.fillStyle = "#8C6247";
      ctx.beginPath();
      ctx.ellipse(-r * 0.24, 0, r * 0.35, r * 0.16, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Body
      ctx.fillStyle = "#9D7356";
      ctx.beginPath();
      ctx.ellipse(0, r * 0.06, r * 0.86, r * 0.46, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#EBD6C3";
      ctx.beginPath();
      ctx.ellipse(r * 0.04, r * 0.18, r * 0.58, r * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();

      // Cute round head & ears
      ctx.fillStyle = "#9D7356";
      ctx.beginPath();
      ctx.arc(r * 0.62, -r * 0.18, r * 0.38, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(r * 0.42, -r * 0.48, r * 0.13, 0, Math.PI * 2);
      ctx.arc(r * 0.78, -r * 0.46, r * 0.13, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#EBD6C3";
      ctx.beginPath();
      ctx.ellipse(r * 0.68, -r * 0.1, r * 0.23, r * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#3F2A1D";
      ctx.beginPath();
      ctx.ellipse(r * 0.74, -r * 0.15, r * 0.09, r * 0.06, 0, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, r * 0.62, -r * 0.24, r * 0.08);
      break;
    }

    case "dolphin": {
      ctx.save();
      ctx.translate(-r * 0.9, r * 0.06);
      ctx.rotate(wag);
      ctx.fillStyle = "#5CB5E6";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-r * 0.45, -r * 0.36);
      ctx.lineTo(-r * 0.2, 0);
      ctx.lineTo(-r * 0.45, r * 0.36);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "#489FD1";
      ctx.beginPath();
      ctx.moveTo(-r * 0.1, -r * 0.42);
      ctx.quadraticCurveTo(r * 0.04, -r * 0.85, r * 0.24, -r * 0.36);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = "#5CB5E6";
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.96, r * 0.44, -0.05, 0, Math.PI * 2);
      ctx.fill();
      // Snout
      ctx.beginPath();
      ctx.ellipse(r * 0.95, r * 0.06, r * 0.28, r * 0.13, 0.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#E6F7FF";
      ctx.beginPath();
      ctx.ellipse(r * 0.1, r * 0.2, r * 0.72, r * 0.2, 0, 0, Math.PI);
      ctx.fill();
      drawCuteEye(ctx, r * 0.56, -r * 0.1, r * 0.09);
      break;
    }

    case "turtle": {
      // Flippers
      ctx.fillStyle = "#7DC488";
      ctx.beginPath();
      ctx.ellipse(-r * 0.35, r * 0.36, r * 0.25, r * 0.13, -0.4 + wag, 0, Math.PI * 2);
      ctx.ellipse(r * 0.32, r * 0.36, r * 0.32, r * 0.14, 0.4 + wag, 0, Math.PI * 2);
      ctx.fill();

      // Head
      ctx.beginPath();
      ctx.arc(r * 0.76, -r * 0.04, r * 0.28, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, r * 0.84, -r * 0.1, r * 0.08);

      // Shell
      ctx.fillStyle = "#4E9F6E";
      ctx.beginPath();
      ctx.arc(0, r * 0.08, r * 0.72, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#CBE9B4";
      ctx.fillRect(-r * 0.72, r * 0.06, r * 1.44, r * 0.15);
      break;
    }

    case "pufferfish": {
      ctx.save();
      ctx.translate(-r * 0.78, 0);
      ctx.rotate(wag);
      ctx.fillStyle = "#E3B146";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-r * 0.36, -r * 0.28);
      ctx.lineTo(-r * 0.36, r * 0.28);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      const puff = 1 + Math.sin(timeSec * 3 + fish.phase) * 0.04;
      ctx.fillStyle = "#F4CE6A";
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.76 * puff, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFF6D1";
      ctx.beginPath();
      ctx.ellipse(r * 0.1, r * 0.28, r * 0.48, r * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, r * 0.38, -r * 0.12, r * 0.13);
      ctx.fillStyle = "#F48FB1";
      ctx.beginPath();
      ctx.ellipse(r * 0.56, r * 0.12, r * 0.1, r * 0.07, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case "jellyfish": {
      // Flowing tentacles
      for (let t = -1.5; t <= 1.5; t += 1) {
        const tx = t * r * 0.26;
        const sway = Math.sin(timeSec * 4.5 + fish.phase + t) * r * 0.16;
        ctx.strokeStyle = t % 2 === 0 ? "#C5A3F7" : "#DFC7FF";
        ctx.lineWidth = Math.max(2, r * 0.1);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tx, r * 0.14);
        ctx.quadraticCurveTo(tx + sway, r * 0.55, tx - sway * 0.7, r * 0.92);
        ctx.stroke();
      }
      // Bell dome
      ctx.fillStyle = "#C5A3F7";
      ctx.beginPath();
      ctx.arc(0, r * 0.1, r * 0.68, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#F3E8FF";
      ctx.globalAlpha = 0.75;
      ctx.beginPath();
      ctx.arc(-r * 0.2, -r * 0.2, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      drawCuteEye(ctx, -r * 0.18, -r * 0.06, r * 0.08);
      drawCuteEye(ctx, r * 0.2, -r * 0.06, r * 0.08);
      break;
    }

    case "narwhal": {
      // Golden spiral horn
      ctx.fillStyle = "#F6C95E";
      ctx.beginPath();
      ctx.moveTo(r * 0.78, -r * 0.18);
      ctx.lineTo(r * 1.48, -r * 0.42);
      ctx.lineTo(r * 0.84, -r * 0.05);
      ctx.closePath();
      ctx.fill();

      ctx.save();
      ctx.translate(-r * 0.85, 0);
      ctx.rotate(wag);
      ctx.fillStyle = "#88B6E8";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-r * 0.42, -r * 0.34);
      ctx.lineTo(-r * 0.42, r * 0.34);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "#88B6E8";
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.9, r * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#EEF6FF";
      ctx.beginPath();
      ctx.ellipse(r * 0.08, r * 0.22, r * 0.68, r * 0.22, 0, 0, Math.PI);
      ctx.fill();
      drawCuteEye(ctx, r * 0.5, -r * 0.08, r * 0.1);
      break;
    }

    case "octopus": {
      for (let k = -1.5; k <= 1.5; k += 1) {
        const ax = k * r * 0.28;
        const wiggle = Math.sin(timeSec * 5 + k + fish.phase) * r * 0.14;
        ctx.strokeStyle = "#F28AA8";
        ctx.lineWidth = Math.max(3, r * 0.18);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(ax, r * 0.18);
        ctx.quadraticCurveTo(ax + wiggle, r * 0.55, ax - wiggle * 0.6, r * 0.82);
        ctx.stroke();
      }
      ctx.fillStyle = "#F28AA8";
      ctx.beginPath();
      ctx.arc(0, -r * 0.08, r * 0.62, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, -r * 0.18, -r * 0.06, r * 0.09);
      drawCuteEye(ctx, r * 0.22, -r * 0.06, r * 0.09);
      break;
    }

    case "penguin": {
      // Streamlined swimming penguin
      ctx.fillStyle = "#343E57";
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.88, r * 0.46, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.ellipse(r * 0.1, r * 0.18, r * 0.66, r * 0.25, 0, 0, Math.PI);
      ctx.fill();
      // Beak
      ctx.fillStyle = "#F5A33E";
      ctx.beginPath();
      ctx.moveTo(r * 0.82, -r * 0.06);
      ctx.lineTo(r * 1.18, r * 0.04);
      ctx.lineTo(r * 0.82, r * 0.14);
      ctx.closePath();
      ctx.fill();
      // Flipper
      ctx.fillStyle = "#262E42";
      ctx.beginPath();
      ctx.ellipse(0, r * 0.12, r * 0.32, r * 0.13, wag * 1.5, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, r * 0.58, -r * 0.12, r * 0.09);
      break;
    }

    case "whale": {
      ctx.save();
      ctx.translate(-r * 1.05, 0);
      ctx.rotate(wag);
      ctx.fillStyle = "#5386C9";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-r * 0.48, -r * 0.4);
      ctx.lineTo(-r * 0.22, 0);
      ctx.lineTo(-r * 0.48, r * 0.4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = "#5386C9";
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 1.18, r * 0.62, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#DCEBFF";
      ctx.beginPath();
      ctx.ellipse(r * 0.12, r * 0.26, r * 0.9, r * 0.3, 0, 0, Math.PI);
      ctx.fill();
      drawCuteEye(ctx, r * 0.68, -r * 0.06, r * 0.1);
      break;
    }

    case "manta": {
      ctx.strokeStyle = "#4C6B94";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-r * 0.65, 0);
      ctx.lineTo(-r * 1.32, wag * r);
      ctx.stroke();

      const flap = Math.sin(timeSec * 3.6 + fish.phase) * r * 0.16;
      ctx.fillStyle = "#4C6B94";
      ctx.beginPath();
      ctx.moveTo(r * 0.85, 0);
      ctx.quadraticCurveTo(r * 0.1, -r * 0.95 + flap, -r * 0.72, 0);
      ctx.quadraticCurveTo(r * 0.1, r * 0.95 - flap, r * 0.85, 0);
      ctx.fill();

      ctx.fillStyle = "#E8F0FA";
      ctx.globalAlpha = 0.78;
      ctx.beginPath();
      ctx.ellipse(r * 0.14, 0, r * 0.42, r * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      drawCuteEye(ctx, r * 0.56, -r * 0.16, r * 0.08);
      break;
    }

    case "crab": {
      const pinch = Math.sin(timeSec * 6 + fish.phase) * 0.16;
      // Legs
      ctx.strokeStyle = "#D94E34";
      ctx.lineWidth = Math.max(2.2, r * 0.12);
      ctx.lineCap = "round";
      [-0.75, -0.45, 0.45, 0.75].forEach((lx) => {
        ctx.beginPath();
        ctx.moveTo(lx * r * 0.7, r * 0.25);
        ctx.lineTo(lx * r * 1.15, r * 0.62);
        ctx.stroke();
      });
      // Claws
      ctx.save();
      ctx.translate(-r * 0.75, -r * 0.22);
      ctx.rotate(-0.3 + pinch);
      ctx.fillStyle = "#F06449";
      ctx.beginPath();
      ctx.arc(0, -r * 0.3, r * 0.26, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.translate(r * 0.75, -r * 0.22);
      ctx.rotate(0.3 - pinch);
      ctx.fillStyle = "#F06449";
      ctx.beginPath();
      ctx.arc(0, -r * 0.3, r * 0.26, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // Shell body
      ctx.fillStyle = "#F06449";
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.85, r * 0.54, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFD7C9";
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.ellipse(0, r * 0.16, r * 0.52, r * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      drawCuteEye(ctx, -r * 0.3, -r * 0.5, r * 0.12);
      drawCuteEye(ctx, r * 0.3, -r * 0.5, r * 0.12);
      break;
    }

    case "scallop": {
      const open = 0.08 + (Math.sin(timeSec * 2.2 + fish.phase) + 1) * 0.1;
      ctx.fillStyle = "#F497B6";
      ctx.beginPath();
      ctx.arc(0, r * 0.05, r * 0.78, Math.PI - open, open, false);
      ctx.closePath();
      ctx.fill();
      // Glowing pearl
      ctx.fillStyle = "#FFF9F2";
      ctx.shadowColor = "#FFF9F2";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(0, r * 0.06, r * 0.28, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      // Lower shell lip
      ctx.fillStyle = "#FAD1E0";
      ctx.beginPath();
      ctx.ellipse(0, r * 0.3, r * 0.76, r * 0.24, 0, 0, Math.PI);
      ctx.fill();
      drawCuteEye(ctx, -r * 0.2, -r * 0.26, r * 0.075);
      drawCuteEye(ctx, r * 0.2, -r * 0.26, r * 0.075);
      break;
    }

    case "starfish": {
      ctx.save();
      ctx.rotate(Math.sin(timeSec * 1.4 + fish.phase) * 0.18);
      ctx.fillStyle = "#FF8C5A";
      ctx.beginPath();
      for (let i = 0; i < 10; i += 1) {
        const ang = (i * Math.PI) / 5 - Math.PI / 2;
        const rad = i % 2 === 0 ? r * 0.92 : r * 0.42;
        const px = Math.cos(ang) * rad;
        const py = Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      drawCuteEye(ctx, -r * 0.18, -r * 0.04, r * 0.085);
      drawCuteEye(ctx, r * 0.18, -r * 0.04, r * 0.085);
      ctx.restore();
      break;
    }

    case "lobster": {
      ctx.save();
      ctx.translate(-r * 0.95, 0);
      ctx.rotate(wag);
      ctx.fillStyle = "#D1453D";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-r * 0.42, -r * 0.34);
      ctx.lineTo(-r * 0.42, r * 0.34);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      // Segmented red body
      ctx.fillStyle = "#E85D55";
      ctx.beginPath();
      ctx.ellipse(-r * 0.35, 0, r * 0.42, r * 0.32, 0, 0, Math.PI * 2);
      ctx.ellipse(r * 0.25, -r * 0.04, r * 0.52, r * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
      // Whiskers
      ctx.strokeStyle = "#F0736C";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(r * 0.72, -r * 0.1);
      ctx.quadraticCurveTo(r * 1.15, -r * 0.55, r * 1.35, -r * 0.65);
      ctx.stroke();
      // Claw
      ctx.fillStyle = "#E85D55";
      ctx.beginPath();
      ctx.arc(r * 0.6, r * 0.4, r * 0.24, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, r * 0.58, -r * 0.18, r * 0.09);
      break;
    }

    case "hermit_crab": {
      // Spiral shell
      ctx.fillStyle = "#E8C29B";
      ctx.beginPath();
      ctx.arc(-r * 0.2, -r * 0.08, r * 0.68, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#C99667";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-r * 0.22, -r * 0.08, r * 0.34, 0.3, Math.PI * 1.7);
      ctx.stroke();
      // Cute crab peeking out
      ctx.fillStyle = "#F29E5E";
      ctx.beginPath();
      ctx.arc(r * 0.48, r * 0.12, r * 0.36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F06449";
      ctx.beginPath();
      ctx.arc(r * 0.85, r * 0.12, r * 0.19, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, r * 0.56, -r * 0.04, r * 0.09);
      break;
    }

    case "axolotl": {
      ctx.save();
      ctx.translate(-r * 0.86, 0);
      ctx.rotate(wag);
      ctx.fillStyle = "#F9B4CE";
      ctx.beginPath();
      ctx.ellipse(-r * 0.3, 0, r * 0.45, r * 0.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // Fluffy pink gills
      ctx.strokeStyle = "#E06D97";
      ctx.lineWidth = Math.max(2.4, r * 0.12);
      ctx.lineCap = "round";
      [-0.45, -0.1, 0.25].forEach((gy) => {
        ctx.beginPath();
        ctx.moveTo(r * 0.42, gy * r);
        ctx.lineTo(r * 0.12, (gy - 0.35) * r);
        ctx.stroke();
      });
      // Body & round head
      ctx.fillStyle = "#FBCFE8";
      ctx.beginPath();
      ctx.ellipse(-r * 0.06, 0.05 * r, r * 0.72, r * 0.42, 0, 0, Math.PI * 2);
      ctx.arc(r * 0.52, -r * 0.04, r * 0.42, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, r * 0.68, -r * 0.1, r * 0.09);
      break;
    }

    case "seal": {
      ctx.save();
      ctx.translate(-r * 0.9, r * 0.1);
      ctx.rotate(wag);
      ctx.fillStyle = "#94A3B8";
      ctx.beginPath();
      ctx.ellipse(-r * 0.25, 0, r * 0.36, r * 0.16, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      ctx.fillStyle = "#CBD5E1";
      ctx.beginPath();
      ctx.ellipse(0, r * 0.04, r * 0.92, r * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F8FAFC";
      ctx.beginPath();
      ctx.ellipse(r * 0.1, r * 0.24, r * 0.66, r * 0.26, 0, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = "#334155";
      ctx.beginPath();
      ctx.arc(r * 0.86, -r * 0.02, r * 0.08, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, r * 0.6, -r * 0.12, r * 0.09);
      break;
    }

    case "sea_dragon": {
      ctx.save();
      ctx.translate(-r * 0.92, 0);
      ctx.rotate(wag);
      ctx.fillStyle = "#6EE7B7";
      ctx.beginPath();
      ctx.ellipse(-r * 0.24, -r * 0.12, r * 0.32, r * 0.16, -0.4, 0, Math.PI * 2);
      ctx.ellipse(-r * 0.24, r * 0.14, r * 0.28, r * 0.14, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      // Leafy crest
      ctx.fillStyle = "#FCD34D";
      ctx.beginPath();
      ctx.ellipse(-r * 0.1, -r * 0.52, r * 0.24, r * 0.16, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#38B2AC";
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.88, r * 0.4, 0, 0, Math.PI * 2);
      ctx.ellipse(r * 0.88, -r * 0.08, r * 0.36, r * 0.12, -0.1, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, r * 0.52, -r * 0.08, r * 0.09);
      break;
    }

    case "mermaid": {
      // Shimmering tail fin
      ctx.save();
      ctx.translate(-r * 0.88, r * 0.12);
      ctx.rotate(wag * 1.1);
      ctx.fillStyle = "#2DD4BF";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-r * 0.5, -r * 0.52, -r * 0.85, -r * 0.3);
      ctx.quadraticCurveTo(-r * 0.55, 0, -r * 0.85, r * 0.34);
      ctx.quadraticCurveTo(-r * 0.48, r * 0.5, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      // Tail
      ctx.fillStyle = "#2DD4BF";
      ctx.beginPath();
      ctx.moveTo(-r * 0.9, r * 0.12);
      ctx.quadraticCurveTo(-r * 0.3, -r * 0.2, r * 0.22, -r * 0.14);
      ctx.lineTo(r * 0.2, r * 0.22);
      ctx.quadraticCurveTo(-r * 0.3, r * 0.3, -r * 0.9, r * 0.12);
      ctx.closePath();
      ctx.fill();
      // Torso & hair
      ctx.fillStyle = "#FDE2CF";
      ctx.beginPath();
      ctx.ellipse(r * 0.38, -r * 0.04, r * 0.28, r * 0.19, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F472B6";
      ctx.beginPath();
      ctx.arc(r * 0.44, -r * 0.02, r * 0.13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FB7185";
      ctx.beginPath();
      ctx.ellipse(r * 0.06, -r * 0.36, r * 0.48, r * 0.2, -0.12, 0, Math.PI * 2);
      ctx.fill();
      // Head
      ctx.fillStyle = "#FDE2CF";
      ctx.beginPath();
      ctx.arc(r * 0.66, -r * 0.26, r * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FB7185";
      ctx.beginPath();
      ctx.arc(r * 0.62, -r * 0.34, r * 0.23, Math.PI * 0.85, Math.PI * 1.9);
      ctx.fill();
      drawCuteEye(ctx, r * 0.74, -r * 0.27, r * 0.06);
      break;
    }

    case "merman": {
      // Sapphire tail fin
      ctx.save();
      ctx.translate(-r * 0.88, r * 0.12);
      ctx.rotate(wag * 1.1);
      ctx.fillStyle = "#0284C7";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-r * 0.5, -r * 0.52, -r * 0.85, -r * 0.3);
      ctx.quadraticCurveTo(-r * 0.55, 0, -r * 0.85, r * 0.34);
      ctx.quadraticCurveTo(-r * 0.48, r * 0.5, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      // Tail
      ctx.fillStyle = "#38BDF8";
      ctx.beginPath();
      ctx.moveTo(-r * 0.9, r * 0.12);
      ctx.quadraticCurveTo(-r * 0.3, -r * 0.2, r * 0.22, -r * 0.14);
      ctx.lineTo(r * 0.2, r * 0.22);
      ctx.quadraticCurveTo(-r * 0.3, r * 0.3, -r * 0.9, r * 0.12);
      ctx.closePath();
      ctx.fill();
      // Torso & golden necklace
      ctx.fillStyle = "#F8D5BC";
      ctx.beginPath();
      ctx.ellipse(r * 0.38, -r * 0.04, r * 0.3, r * 0.21, -0.15, 0, Math.PI * 2);
      ctx.fill();
      // Head & ocean-blue hair
      ctx.fillStyle = "#F8D5BC";
      ctx.beginPath();
      ctx.arc(r * 0.66, -r * 0.26, r * 0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1D4ED8";
      ctx.beginPath();
      ctx.arc(r * 0.62, -r * 0.36, r * 0.24, Math.PI * 0.78, Math.PI * 1.95);
      ctx.fill();
      // Tiny golden trident held forward
      ctx.strokeStyle = "#FACC15";
      ctx.lineWidth = Math.max(2, r * 0.09);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(r * 0.74, r * 0.25);
      ctx.lineTo(r * 1.15, -r * 0.2);
      ctx.moveTo(r * 1.02, -r * 0.25);
      ctx.lineTo(r * 1.15, -r * 0.2);
      ctx.lineTo(r * 1.18, -r * 0.05);
      ctx.stroke();
      drawCuteEye(ctx, r * 0.74, -r * 0.27, r * 0.06);
      break;
    }

    case "sea_lion": {
      // Sweeping rear tail flippers
      ctx.save();
      ctx.translate(-r * 0.92, r * 0.14);
      ctx.rotate(wag);
      ctx.fillStyle = "#8C5D38";
      ctx.beginPath();
      ctx.ellipse(-r * 0.24, -r * 0.12, r * 0.3, r * 0.13, -0.3, 0, Math.PI * 2);
      ctx.ellipse(-r * 0.24, r * 0.12, r * 0.3, r * 0.13, 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Sleek body
      ctx.fillStyle = "#B07D52";
      ctx.beginPath();
      ctx.ellipse(0, r * 0.08, r * 0.94, r * 0.44, -0.06, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#EDD5BE";
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.ellipse(r * 0.12, r * 0.26, r * 0.64, r * 0.2, 0, 0, Math.PI);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Long active front flipper
      ctx.fillStyle = "#9A6940";
      ctx.beginPath();
      ctx.ellipse(r * 0.22, r * 0.34, r * 0.22, r * 0.42, 0.5 + wag * 0.9, 0, Math.PI * 2);
      ctx.fill();

      // Neck & cute barking head
      ctx.fillStyle = "#B07D52";
      ctx.beginPath();
      ctx.arc(r * 0.66, -r * 0.22, r * 0.36, 0, Math.PI * 2);
      ctx.fill();
      // Tiny external ear flap
      ctx.fillStyle = "#8C5D38";
      ctx.beginPath();
      ctx.ellipse(r * 0.42, -r * 0.34, r * 0.07, r * 0.13, -0.4, 0, Math.PI * 2);
      ctx.fill();
      // Muzzle & whiskers
      ctx.fillStyle = "#EDD5BE";
      ctx.beginPath();
      ctx.ellipse(r * 0.92, -r * 0.16, r * 0.22, r * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#3B2414";
      ctx.beginPath();
      ctx.arc(r * 1.08, -r * 0.2, r * 0.075, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#6B4423";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(r * 0.92, -r * 0.12);
      ctx.lineTo(r * 1.22, -r * 0.08);
      ctx.moveTo(r * 0.9, -r * 0.07);
      ctx.lineTo(r * 1.18, r * 0.04);
      ctx.stroke();
      drawCuteEye(ctx, r * 0.72, -r * 0.28, r * 0.085);
      break;
    }

    case "sperm_whale": {
      // Tail fluke
      ctx.save();
      ctx.translate(-r * 1.12, 0.04 * r);
      ctx.rotate(wag);
      ctx.fillStyle = "#4A5A7A";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-r * 0.46, -r * 0.42);
      ctx.lineTo(-r * 0.2, 0);
      ctx.lineTo(-r * 0.46, r * 0.42);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Iconic squared forehead body
      ctx.fillStyle = "#4A5A7A";
      ctx.beginPath();
      ctx.moveTo(-r * 1.14, 0.04 * r);
      ctx.quadraticCurveTo(-r * 0.55, -r * 0.58, r * 0.48, -r * 0.58);
      ctx.lineTo(r * 1.06, -r * 0.58);
      ctx.quadraticCurveTo(r * 1.22, -r * 0.58, r * 1.22, -r * 0.36);
      ctx.lineTo(r * 1.22, r * 0.22);
      ctx.quadraticCurveTo(r * 1.22, r * 0.38, r * 1.02, r * 0.38);
      ctx.lineTo(-r * 0.15, r * 0.42);
      ctx.quadraticCurveTo(-r * 0.78, r * 0.36, -r * 1.14, 0.04 * r);
      ctx.closePath();
      ctx.fill();

      // Lower pale jaw & subtle smile
      ctx.fillStyle = "#DCE3F0";
      ctx.beginPath();
      ctx.roundRect(r * 0.22, r * 0.34, r * 0.9, r * 0.16, r * 0.08);
      ctx.fill();

      // Pectoral flipper
      ctx.fillStyle = "#374561";
      ctx.beginPath();
      ctx.ellipse(-r * 0.02, r * 0.34, r * 0.26, r * 0.13, 0.4 + wag * 0.5, 0, Math.PI * 2);
      ctx.fill();

      drawCuteEye(ctx, r * 0.56, r * 0.08, r * 0.09);
      break;
    }

    case "seahorse":
    default: {
      ctx.strokeStyle = "#F6C25B";
      ctx.lineWidth = Math.max(5, r * 0.34);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(r * 0.1, -r * 0.55);
      ctx.bezierCurveTo(r * 0.55, -r * 0.2, r * 0.35, r * 0.25, -r * 0.1, r * 0.55);
      ctx.stroke();

      // Snout
      ctx.fillStyle = "#F6C25B";
      ctx.beginPath();
      ctx.ellipse(r * 0.38, -r * 0.54, r * 0.28, r * 0.11, 0, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, r * 0.24, -r * 0.62, r * 0.08);
      break;
    }
  }

  ctx.restore();
}

function drawCuteEye(ctx: CanvasRenderingContext2D, x: number, y: number, r: number) {
  ctx.fillStyle = "#1E293B";
  ctx.beginPath();
  ctx.arc(x, y, Math.max(2, r), 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(x + r * 0.3, y - r * 0.3, Math.max(1, r * 0.38), 0, Math.PI * 2);
  ctx.fill();
}

export function drawRareVisitor(
  ctx: CanvasRenderingContext2D,
  visitor: RareVisitorEntity,
  timeSec: number
) {
  const r = visitor.size;
  const bob = Math.sin(timeSec * 2.1 + visitor.phase) * 4;
  const sway = Math.sin(timeSec * 4.2 + visitor.phase) * 0.18;

  ctx.save();
  ctx.translate(visitor.x, visitor.y + bob);
  ctx.scale(visitor.facing, 1);

  // Soft enchanting aura
  const auraGrad = ctx.createRadialGradient(0, 0, r * 0.15, 0, 0, r * 1.9);
  if (visitor.kind === "mermaid") {
    auraGrad.addColorStop(0, "rgba(186, 255, 240, 0.36)");
    auraGrad.addColorStop(0.55, "rgba(255, 200, 230, 0.16)");
  } else if (visitor.kind === "rainbow_dragon") {
    auraGrad.addColorStop(0, "rgba(255, 238, 150, 0.36)");
    auraGrad.addColorStop(0.55, "rgba(255, 160, 210, 0.16)");
  } else if (visitor.kind === "crystal_angel") {
    auraGrad.addColorStop(0, "rgba(190, 240, 255, 0.38)");
    auraGrad.addColorStop(0.55, "rgba(210, 190, 255, 0.16)");
  } else {
    auraGrad.addColorStop(0, "rgba(215, 185, 255, 0.4)");
    auraGrad.addColorStop(0.55, "rgba(145, 245, 230, 0.16)");
  }
  auraGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = auraGrad;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.9, 0, Math.PI * 2);
  ctx.fill();

  switch (visitor.kind) {
    case "mermaid": {
      // Shimmering undulating tail fin
      ctx.save();
      ctx.translate(-r * 0.92, r * 0.14);
      ctx.rotate(sway * 1.2);
      const finGrad = ctx.createLinearGradient(0, 0, -r * 0.95, 0);
      finGrad.addColorStop(0, "#2DD4BF");
      finGrad.addColorStop(1, "#A78BFA");
      ctx.fillStyle = finGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-r * 0.55, -r * 0.62, -r * 0.95, -r * 0.38);
      ctx.quadraticCurveTo(-r * 0.6, 0, -r * 0.95, r * 0.42);
      ctx.quadraticCurveTo(-r * 0.52, r * 0.6, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Tail body
      const tailGrad = ctx.createLinearGradient(-r * 0.9, 0, r * 0.25, 0);
      tailGrad.addColorStop(0, "#14B8A6");
      tailGrad.addColorStop(0.55, "#2DD4BF");
      tailGrad.addColorStop(1, "#5EEAD4");
      ctx.fillStyle = tailGrad;
      ctx.beginPath();
      ctx.moveTo(-r * 0.96, r * 0.14);
      ctx.quadraticCurveTo(-r * 0.35, -r * 0.2, r * 0.22, -r * 0.16);
      ctx.lineTo(r * 0.2, r * 0.24);
      ctx.quadraticCurveTo(-r * 0.35, r * 0.32, -r * 0.96, r * 0.14);
      ctx.closePath();
      ctx.fill();

      // Subtle iridescent scales
      ctx.strokeStyle = "rgba(255,255,255,0.45)";
      ctx.lineWidth = 1.2;
      for (let s = 0; s < 3; s += 1) {
        ctx.beginPath();
        ctx.arc(-r * (0.1 + s * 0.24), r * 0.05, r * 0.1, -Math.PI * 0.4, Math.PI * 0.4);
        ctx.stroke();
      }

      // Upper torso & seashell top
      ctx.fillStyle = "#FDE2CF";
      ctx.beginPath();
      ctx.ellipse(r * 0.38, -r * 0.04, r * 0.3, r * 0.2, -0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F472B6";
      ctx.beginPath();
      ctx.arc(r * 0.44, -r * 0.02, r * 0.14, 0, Math.PI * 2);
      ctx.fill();

      // Billowing pastel coral hair (behind head)
      const hairWave = Math.sin(timeSec * 3.8 + visitor.phase) * r * 0.16;
      const hairGrad = ctx.createLinearGradient(r * 0.65, -r * 0.45, -r * 0.55, -r * 0.1);
      hairGrad.addColorStop(0, "#F97316");
      hairGrad.addColorStop(0.5, "#FB7185");
      hairGrad.addColorStop(1, "#FDBA74");
      ctx.fillStyle = hairGrad;
      ctx.beginPath();
      ctx.moveTo(r * 0.52, -r * 0.54);
      ctx.quadraticCurveTo(r * 0.05, -r * 0.68 + hairWave, -r * 0.48, -r * 0.4 + hairWave * 0.8);
      ctx.quadraticCurveTo(-r * 0.2, -r * 0.16, r * 0.22, -r * 0.22);
      ctx.quadraticCurveTo(r * 0.5, -r * 0.2, r * 0.52, -r * 0.54);
      ctx.closePath();
      ctx.fill();

      // Head
      ctx.fillStyle = "#FDE2CF";
      ctx.beginPath();
      ctx.arc(r * 0.68, -r * 0.28, r * 0.27, 0, Math.PI * 2);
      ctx.fill();

      // Top hair bangs & cute starfish crown
      ctx.fillStyle = "#FB7185";
      ctx.beginPath();
      ctx.arc(r * 0.64, -r * 0.36, r * 0.25, Math.PI * 0.85, Math.PI * 1.92);
      ctx.fill();
      ctx.fillStyle = "#FDE047";
      ctx.beginPath();
      ctx.arc(r * 0.68, -r * 0.52, r * 0.08, 0, Math.PI * 2);
      ctx.fill();

      // Rosy cheek, smile & eye
      ctx.fillStyle = "rgba(251, 113, 133, 0.45)";
      ctx.beginPath();
      ctx.ellipse(r * 0.72, -r * 0.18, r * 0.07, r * 0.045, 0, 0, Math.PI * 2);
      ctx.fill();
      drawCuteEye(ctx, r * 0.78, -r * 0.29, r * 0.055);
      ctx.strokeStyle = "#9D4B5D";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(r * 0.82, -r * 0.2, r * 0.08, 0.15, Math.PI * 0.75);
      ctx.stroke();

      // Reaching arm holding a glowing pearl
      ctx.strokeStyle = "#FDE2CF";
      ctx.lineWidth = Math.max(4, r * 0.13);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(r * 0.48, -r * 0.02);
      ctx.quadraticCurveTo(r * 0.76, r * 0.06, r * 0.98, -r * 0.08);
      ctx.stroke();
      ctx.fillStyle = "#FFF7E8";
      ctx.shadowColor = "#FFFFFF";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(r * 1.04, -r * 0.11, r * 0.11, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      break;
    }

    case "rainbow_dragon": {
      // Flowing ribbon tail
      const ribbonWave = Math.sin(timeSec * 5.2 + visitor.phase) * r * 0.24;
      const tailGrad = ctx.createLinearGradient(r * 0.4, 0, -r * 1.45, 0);
      tailGrad.addColorStop(0, "#FDE047");
      tailGrad.addColorStop(0.35, "#FB7185");
      tailGrad.addColorStop(0.7, "#A78BFA");
      tailGrad.addColorStop(1, "#38BDF8");
      ctx.fillStyle = tailGrad;
      ctx.beginPath();
      ctx.moveTo(-r * 0.35, -r * 0.26);
      ctx.quadraticCurveTo(-r * 0.95, -r * 0.65 + ribbonWave, -r * 1.45, -r * 0.15 + ribbonWave);
      ctx.quadraticCurveTo(-r * 1.05, r * 0.48 - ribbonWave * 0.5, -r * 0.35, r * 0.26);
      ctx.closePath();
      ctx.fill();

      // Golden body
      const bodyGrad = ctx.createLinearGradient(-r * 0.7, -r * 0.4, r * 0.9, r * 0.4);
      bodyGrad.addColorStop(0, "#F59E0B");
      bodyGrad.addColorStop(0.5, "#FDE68A");
      bodyGrad.addColorStop(1, "#FB7185");
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.92, r * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rainbow dorsal fin
      ctx.fillStyle = "rgba(255, 255, 255, 0.55)";
      ctx.beginPath();
      ctx.moveTo(-r * 0.45, -r * 0.32);
      ctx.quadraticCurveTo(-r * 0.05, -r * 0.88, r * 0.38, -r * 0.3);
      ctx.closePath();
      ctx.fill();

      // Long whiskers
      ctx.strokeStyle = "#FEF08A";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(r * 0.86, 0);
      ctx.quadraticCurveTo(r * 1.24, -r * 0.28 + ribbonWave * 0.5, r * 1.38, r * 0.04);
      ctx.moveTo(r * 0.84, r * 0.08);
      ctx.quadraticCurveTo(r * 1.18, r * 0.32 - ribbonWave * 0.4, r * 1.32, r * 0.2);
      ctx.stroke();

      drawCuteEye(ctx, r * 0.56, -r * 0.09, r * 0.095);
      break;
    }

    case "crystal_angel": {
      // Translucent elongated top/bottom sails
      const wingGrad = ctx.createLinearGradient(0, -r * 1.15, 0, r * 1.15);
      wingGrad.addColorStop(0, "rgba(186, 230, 253, 0.92)");
      wingGrad.addColorStop(0.5, "rgba(233, 213, 255, 0.92)");
      wingGrad.addColorStop(1, "rgba(167, 243, 208, 0.92)");
      ctx.fillStyle = wingGrad;
      ctx.beginPath();
      ctx.moveTo(r * 0.95, 0);
      ctx.quadraticCurveTo(r * 0.05, -r * 0.85, -r * 0.95, -r * 1.18 + sway * r);
      ctx.quadraticCurveTo(-r * 0.45, 0, -r * 0.95, r * 1.18 - sway * r);
      ctx.quadraticCurveTo(r * 0.05, r * 0.85, r * 0.95, 0);
      ctx.closePath();
      ctx.fill();

      // Crystal shimmer stripes
      ctx.strokeStyle = "rgba(255,255,255,0.75)";
      ctx.lineWidth = r * 0.14;
      ctx.beginPath();
      ctx.moveTo(-r * 0.18, -r * 0.52);
      ctx.lineTo(-r * 0.32, r * 0.52);
      ctx.moveTo(r * 0.24, -r * 0.36);
      ctx.lineTo(r * 0.14, r * 0.36);
      ctx.stroke();

      drawCuteEye(ctx, r * 0.56, -r * 0.06, r * 0.085);
      break;
    }

    case "aurora_jelly": {
      // Glowing aurora ribbon tentacles
      const tentColors = ["#A78BFA", "#5EEAD4", "#F9A8D4", "#93C5FD"];
      for (let i = 0; i < 4; i += 1) {
        const tx = (-0.36 + i * 0.24) * r;
        const wv = Math.sin(timeSec * 4.5 + i + visitor.phase) * r * 0.22;
        ctx.strokeStyle = tentColors[i];
        ctx.lineWidth = Math.max(2.6, r * 0.1);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tx, r * 0.12);
        ctx.bezierCurveTo(tx + wv, r * 0.55, tx - wv, r * 0.95, tx + wv * 0.5, r * 1.28);
        ctx.stroke();
      }
      // Crown dome
      const domeGrad = ctx.createRadialGradient(-r * 0.15, -r * 0.3, r * 0.05, 0, 0, r * 0.85);
      domeGrad.addColorStop(0, "#FFFFFF");
      domeGrad.addColorStop(0.45, "#C4B5FD");
      domeGrad.addColorStop(1, "#5EEAD4");
      ctx.fillStyle = domeGrad;
      ctx.beginPath();
      ctx.arc(0, r * 0.12, r * 0.72, Math.PI, 0);
      ctx.closePath();
      ctx.fill();

      // Tiny golden tiara star on top
      ctx.fillStyle = "#FDE047";
      ctx.beginPath();
      ctx.arc(0, -r * 0.64, r * 0.09, 0, Math.PI * 2);
      ctx.fill();

      drawCuteEye(ctx, -r * 0.18, -r * 0.1, r * 0.075);
      drawCuteEye(ctx, r * 0.2, -r * 0.1, r * 0.075);
      break;
    }
  }

  ctx.restore();
}

export function drawAquariumBackdrop(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  timeSec: number,
  isDark: boolean,
  bubbles: WaterBubble[]
) {
  // 1. Water gradient
  const waterGrad = ctx.createLinearGradient(0, 0, 0, h);
  if (isDark) {
    waterGrad.addColorStop(0, "#193860");
    waterGrad.addColorStop(0.55, "#152D4F");
    waterGrad.addColorStop(1, "#0E2038");
  } else {
    waterGrad.addColorStop(0, "#9AE6F8");
    waterGrad.addColorStop(0.55, "#60C6EA");
    waterGrad.addColorStop(1, "#3DA3D6");
  }
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, 0, w, h);

  // 2. Gentle sunlight caustics / shafts from top
  ctx.save();
  for (let i = 0; i < 5; i += 1) {
    const beamX = w * (0.1 + i * 0.2) + Math.sin(timeSec * 0.5 + i) * 18;
    const beamGrad = ctx.createLinearGradient(beamX, 0, beamX + 45, h * 0.8);
    beamGrad.addColorStop(0, isDark ? "rgba(180,225,255,0.08)" : "rgba(255,255,240,0.28)");
    beamGrad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(beamX - 24, 0);
    ctx.lineTo(beamX + 34, 0);
    ctx.lineTo(beamX + 95, h * 0.85);
    ctx.lineTo(beamX - 10, h * 0.85);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // 2.5 Distant soft reef ridge silhouette for depth
  ctx.fillStyle = isDark ? "rgba(26, 56, 86, 0.72)" : "rgba(56, 152, 198, 0.42)";
  ctx.beginPath();
  ctx.moveTo(0, h - 20);
  ctx.quadraticCurveTo(w * 0.1, h - 105, w * 0.22, h - 62);
  ctx.quadraticCurveTo(w * 0.36, h - 118, w * 0.5, h - 70);
  ctx.quadraticCurveTo(w * 0.68, h - 112, w * 0.82, h - 68);
  ctx.quadraticCurveTo(w * 0.92, h - 104, w, h - 52);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // 3. Back layer kelp / seagrass stalks
  const backKelp = [
    { x: w * 0.05, h: 92, w: 6 },
    { x: w * 0.11, h: 118, w: 7 },
    { x: w * 0.21, h: 74, w: 6 },
    { x: w * 0.43, h: 68, w: 5 },
    { x: w * 0.64, h: 78, w: 6 },
    { x: w * 0.8, h: 108, w: 7 },
    { x: w * 0.88, h: 96, w: 6 },
    { x: w * 0.95, h: 116, w: 7 },
  ];
  backKelp.forEach((k, idx) => {
    const sway = Math.sin(timeSec * 1.5 + idx * 0.85) * 11;
    ctx.strokeStyle = isDark ? "#1F685F" : "#2DA87B";
    ctx.lineWidth = k.w;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(k.x, h - 16);
    ctx.bezierCurveTo(
      k.x + sway * 0.8,
      h - 16 - k.h * 0.38,
      k.x - sway * 0.6,
      h - 16 - k.h * 0.72,
      k.x + sway * 0.45,
      h - 16 - k.h
    );
    ctx.stroke();
  });

  // 3.5 Back layer branching staghorn & fan corals
  const drawBranchCoral = (
    cx: number,
    baseY: number,
    scale: number,
    color: string,
    phase: number
  ) => {
    const sway = Math.sin(timeSec * 1.1 + phase) * 1.8 * scale;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Main trunk
    ctx.lineWidth = 7 * scale;
    ctx.beginPath();
    ctx.moveTo(cx, baseY);
    ctx.quadraticCurveTo(cx + sway * 0.5, baseY - 24 * scale, cx + sway, baseY - 48 * scale);
    ctx.stroke();

    // Side branches
    ctx.lineWidth = 5 * scale;
    ctx.beginPath();
    ctx.moveTo(cx + sway * 0.35, baseY - 20 * scale);
    ctx.quadraticCurveTo(cx - 18 * scale, baseY - 34 * scale, cx - 22 * scale + sway, baseY - 52 * scale);
    ctx.moveTo(cx + sway * 0.45, baseY - 26 * scale);
    ctx.quadraticCurveTo(cx + 18 * scale, baseY - 36 * scale, cx + 22 * scale + sway, baseY - 56 * scale);
    ctx.stroke();

    // Twig tips
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(cx - 12 * scale + sway * 0.5, baseY - 36 * scale);
    ctx.lineTo(cx - 8 * scale + sway, baseY - 58 * scale);
    ctx.moveTo(cx + 14 * scale + sway * 0.5, baseY - 40 * scale);
    ctx.lineTo(cx + 10 * scale + sway, baseY - 64 * scale);
    ctx.stroke();
    ctx.restore();
  };

  const drawFanCoral = (cx: number, baseY: number, radius: number, color: string) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    const rays = 7;
    for (let i = 0; i < rays; i += 1) {
      const ang = -Math.PI + 0.3 + (i / (rays - 1)) * (Math.PI - 0.6);
      const tx = cx + Math.cos(ang) * radius;
      const ty = baseY + Math.sin(ang) * radius;
      ctx.lineWidth = i === 3 ? 3.2 : 2.2;
      ctx.beginPath();
      ctx.moveTo(cx, baseY);
      ctx.quadraticCurveTo(cx + Math.cos(ang) * radius * 0.45, baseY + Math.sin(ang) * radius * 0.65, tx, ty);
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(tx, ty, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const drawTubeCoral = (cx: number, baseY: number, heights: number[], bodyColor: string, rimColor: string) => {
    const startX = cx - ((heights.length - 1) * 11) / 2;
    heights.forEach((th, idx) => {
      const tx = startX + idx * 11;
      const topY = baseY - th;
      ctx.fillStyle = bodyColor;
      ctx.beginPath();
      ctx.roundRect(tx - 5, topY, 10, th + 6, [5, 5, 2, 2]);
      ctx.fill();
      ctx.fillStyle = rimColor;
      ctx.beginPath();
      ctx.ellipse(tx, topY + 1.5, 4.5, 2.3, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const drawMoundCoral = (cx: number, cy: number, scale: number, color: string, hiColor: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, 13 * scale, Math.PI, 0);
    ctx.arc(cx - 12 * scale, cy + 2 * scale, 9 * scale, Math.PI, 0);
    ctx.arc(cx + 12 * scale, cy + 2 * scale, 9 * scale, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = hiColor;
    ctx.beginPath();
    ctx.arc(cx - 3 * scale, cy - 5 * scale, 3 * scale, 0, Math.PI * 2);
    ctx.arc(cx + 8 * scale, cy - 2 * scale, 2.5 * scale, 0, Math.PI * 2);
    ctx.arc(cx - 12 * scale, cy - 1 * scale, 2 * scale, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawAnemone = (cx: number, baseY: number, color: string, tipColor: string, phase: number) => {
    ctx.save();
    for (let i = -3; i <= 3; i += 1) {
      const bend = Math.sin(timeSec * 2.8 + phase + i * 0.6) * 5;
      const tx = cx + i * 5.2 + bend;
      const ty = baseY - 22 - (3 - Math.abs(i)) * 4;
      ctx.strokeStyle = color;
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(cx + i * 2.4, baseY);
      ctx.quadraticCurveTo(cx + i * 4.5, baseY - 12, tx, ty);
      ctx.stroke();
      ctx.fillStyle = tipColor;
      ctx.beginPath();
      ctx.arc(tx, ty, 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  const drawStarfish = (cx: number, cy: number, r: number, color: string) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, 0.55);
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const ang = (i * Math.PI) / 5 - Math.PI / 2;
      const rad = i % 2 === 0 ? r : r * 0.44;
      const px = Math.cos(ang) * rad;
      const py = Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  // Rich back coral reef row
  drawBranchCoral(w * 0.16, h - 24, 1.15, isDark ? "#D96C90" : "#FF758F", 0.2);
  drawFanCoral(w * 0.29, h - 22, 34, isDark ? "#A975E6" : "#C084FC");
  drawTubeCoral(w * 0.39, h - 22, [28, 42, 34, 24], isDark ? "#E08B52" : "#FB923C", isDark ? "#FFD4A8" : "#FFEDD5");
  drawBranchCoral(w * 0.53, h - 24, 1.0, isDark ? "#E29B47" : "#FBBF24", 1.1);
  drawFanCoral(w * 0.61, h - 24, 30, isDark ? "#E66D8A" : "#FB7185");
  drawTubeCoral(w * 0.72, h - 20, [32, 46, 28], isDark ? "#9E78E0" : "#A78BFA", isDark ? "#EDE9FE" : "#F5F3FF");
  drawBranchCoral(w * 0.84, h - 22, 1.2, isDark ? "#43A89A" : "#2DD4BF", 2.0);

  // 4. Soft sandy ocean floor
  const sandY = h - 42;
  const sandGrad = ctx.createLinearGradient(0, sandY, 0, h);
  if (isDark) {
    sandGrad.addColorStop(0, "#374357");
    sandGrad.addColorStop(1, "#252F40");
  } else {
    sandGrad.addColorStop(0, "#FCE6B4");
    sandGrad.addColorStop(1, "#EED08E");
  }
  ctx.fillStyle = sandGrad;
  ctx.beginPath();
  ctx.moveTo(0, sandY + 8);
  ctx.quadraticCurveTo(w * 0.28, sandY - 8, w * 0.55, sandY + 6);
  ctx.quadraticCurveTo(w * 0.82, sandY + 18, w, sandY + 4);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // Foreground kelp accents
  const frontKelp = [w * 0.08, w * 0.14, w * 0.86, w * 0.92];
  frontKelp.forEach((kx, idx) => {
    const height = 62 + (idx % 2) * 28;
    const sway = Math.sin(timeSec * 1.9 + idx) * 10;
    ctx.strokeStyle = isDark ? "#2D8070" : "#42B883";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(kx, h - 18);
    ctx.quadraticCurveTo(kx + sway, h - 18 - height * 0.5, kx - sway * 0.4, h - 18 - height);
    ctx.stroke();
  });

  // Foreground colorful reef mounds, anemones, pebbles & starfish
  drawMoundCoral(w * 0.24, h - 22, 1.1, isDark ? "#D9759B" : "#FF8FA3", isDark ? "#F7BACF" : "#FFE0E6");
  drawAnemone(w * 0.34, h - 20, isDark ? "#3EA89F" : "#34D399", isDark ? "#A7F3D0" : "#FEF08A", 0.5);
  drawMoundCoral(w * 0.48, h - 18, 0.92, isDark ? "#A27FD9" : "#BFA0F5", isDark ? "#E0D1FA" : "#F3E8FF");
  drawAnemone(w * 0.67, h - 18, isDark ? "#E37BA0" : "#F472B6", isDark ? "#FBCFE8" : "#FFFBEB", 1.8);
  drawMoundCoral(w * 0.77, h - 18, 1.05, isDark ? "#E09A5C" : "#FFB76B", isDark ? "#FFE0BA" : "#FFF1DE");
  drawAnemone(w * 0.08, h - 16, isDark ? "#CF7AB5" : "#E879F9", isDark ? "#F5D0FE" : "#FEF9C3", 2.4);

  // Smooth pebbles scattered across sand
  const pebbles = [
    { x: w * 0.19, y: h - 12, rx: 9, ry: 4.5 },
    { x: w * 0.31, y: h - 10, rx: 7, ry: 3.5 },
    { x: w * 0.44, y: h - 9, rx: 10, ry: 4 },
    { x: w * 0.58, y: h - 12, rx: 8, ry: 3.8 },
    { x: w * 0.73, y: h - 9, rx: 9, ry: 4 },
    { x: w * 0.9, y: h - 11, rx: 8, ry: 4 },
  ];
  ctx.fillStyle = isDark ? "rgba(130, 148, 178, 0.42)" : "rgba(214, 176, 114, 0.68)";
  pebbles.forEach((p) => {
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Cute starfish resting on the sand
  drawStarfish(w * 0.28, h - 12, 10, isDark ? "#F08C6B" : "#FF7B54");
  drawStarfish(w * 0.63, h - 11, 8.5, isDark ? "#EAB308" : "#F59E0B");

  // 5. Rising bubbles
  bubbles.forEach((b) => {
    ctx.save();
    ctx.strokeStyle = isDark ? "rgba(210,235,255,0.45)" : "rgba(255,255,255,0.68)";
    ctx.fillStyle = isDark ? "rgba(210,235,255,0.12)" : "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });
}
