export interface CloudEntity {
  id: number;
  x: number;
  y: number;
  radius: number;
  speed: number;
  label: string;
  tint: string;
  strokeTint: string;
  driftPhase: number;
  isMini?: boolean;
}

export interface BossEntity {
  wave: number;
  name: string;
  x: number;
  y: number;
  targetY: number;
  radius: number;
  hp: number;
  maxHp: number;
  vx: number;
  hitFlash: number;
  wobble: number;
  dropTimer: number;
}

const BOSS_NAMES = [
  "Mây Giông Mệt Mỏi",
  "Trùm Áp Lực",
  "Bóng Mây Lo Âu",
  "Vua Bão Quá Tải",
];

export function createBossEntity(wave: number, width: number): BossEntity {
  const name = BOSS_NAMES[(wave - 1) % BOSS_NAMES.length];
  const maxHp = 6 + (wave - 1) * 2;
  return {
    wave,
    name: wave > BOSS_NAMES.length ? `${name} Lv.${wave}` : name,
    x: width / 2,
    y: -76,
    targetY: 96,
    radius: 52,
    hp: maxHp,
    maxHp,
    vx: 66 + Math.min(60, (wave - 1) * 14),
    hitFlash: 0,
    wobble: 0,
    dropTimer: 2.2,
  };
}

export interface BulletEntity {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
}

export interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  gravity: number;
  shape: "circle" | "star" | "petal";
  rotation: number;
  vRot: number;
}

export interface PopRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  color: string;
}

export interface FloatingText {
  x: number;
  y: number;
  vy: number;
  life: number;
  maxLife: number;
  text: string;
  color: string;
  size: number;
  isBold?: boolean;
}

export interface AmbientCloud {
  xRatio: number;
  yRatio: number;
  scale: number;
  speed: number;
}

export interface MeadowFlower {
  xRatio: number;
  hillLayer: "mid" | "front";
  yOffset: number;
  color: string;
  size: number;
  phase: number;
}

export interface Butterfly {
  x: number;
  y: number;
  anchorXRatio: number;
  anchorYRatio: number;
  phase: number;
  speed: number;
  color: string;
}

export function getCastleLevel(score: number): number {
  return 1 + Math.floor(Math.max(0, score) / 15);
}

export function getCastleTitle(level: number): string {
  if (level <= 1) return "Nhà đá nhỏ";
  if (level === 2) return "Hai tháp canh";
  if (level === 3) return "Vườn hoa xinh";
  if (level === 4) return "Cung điện nhỏ";
  if (level === 5) return "Lâu đài cầu vồng";
  return `Thiên đường mây +${level - 6}`;
}

export function createAmbientClouds(): AmbientCloud[] {
  return [
    { xRatio: 0.12, yRatio: 0.14, scale: 1.05, speed: 0.012 },
    { xRatio: 0.42, yRatio: 0.09, scale: 0.8, speed: 0.009 },
    { xRatio: 0.72, yRatio: 0.18, scale: 1.2, speed: 0.014 },
    { xRatio: 0.9, yRatio: 0.11, scale: 0.75, speed: 0.01 },
    { xRatio: 0.28, yRatio: 0.28, scale: 0.65, speed: 0.008 },
    { xRatio: 0.62, yRatio: 0.31, scale: 0.72, speed: 0.011 },
  ];
}

export function createMeadowFlowers(): MeadowFlower[] {
  const palette = ["#FFF59D", "#FFB7C5", "#FFFFFF", "#FFD08A", "#C9B8FF", "#FF9EB5"];
  const flowers: MeadowFlower[] = [];
  for (let i = 0; i < 24; i += 1) {
    const hillLayer = i % 2 === 0 ? "front" : "mid";
    flowers.push({
      xRatio: 0.03 + ((i * 0.041 + (i % 3) * 0.012) % 0.94),
      hillLayer,
      yOffset: (i % 5) * 6 + 6,
      color: palette[i % palette.length],
      size: 2.8 + (i % 3) * 0.9,
      phase: i * 1.1,
    });
  }
  return flowers;
}

export function createButterflies(): Butterfly[] {
  return [
    { x: 0, y: 0, anchorXRatio: 0.36, anchorYRatio: 0.64, phase: 0.4, speed: 1.8, color: "#FFE082" },
    { x: 0, y: 0, anchorXRatio: 0.65, anchorYRatio: 0.62, phase: 2.1, speed: 2.1, color: "#FFB7D5" },
    { x: 0, y: 0, anchorXRatio: 0.52, anchorYRatio: 0.54, phase: 3.7, speed: 1.6, color: "#B3E5FC" },
  ];
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function drawStarPath(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  spikes: number,
  outerR: number,
  innerR: number
) {
  let rot = -Math.PI / 2;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
  for (let i = 0; i < spikes; i += 1) {
    ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
    rot += step;
    ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
    rot += step;
  }
  ctx.closePath();
}

function drawFlag(
  ctx: CanvasRenderingContext2D,
  poleX: number,
  poleTopY: number,
  poleHeight: number,
  color: string,
  time: number,
  phase: number
) {
  ctx.strokeStyle = "#7D6A56";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(poleX, poleTopY);
  ctx.lineTo(poleX, poleTopY + poleHeight);
  ctx.stroke();

  const wave = Math.sin(time * 4 + phase) * 2.2;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(poleX, poleTopY);
  ctx.quadraticCurveTo(poleX + 7, poleTopY + 1 + wave, poleX + 14, poleTopY + 4 + wave * 0.6);
  ctx.lineTo(poleX, poleTopY + 8);
  ctx.closePath();
  ctx.fill();
}

function drawFluffyCloud(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  topColor: string,
  shadeColor: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Soft underside shadow puff
  ctx.fillStyle = shadeColor;
  ctx.beginPath();
  ctx.ellipse(0, 7, 36, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Main fluffy body
  ctx.fillStyle = topColor;
  ctx.beginPath();
  ctx.arc(-20, 2, 16, 0, Math.PI * 2);
  ctx.arc(-4, -8, 20, 0, Math.PI * 2);
  ctx.arc(16, -2, 17, 0, Math.PI * 2);
  ctx.arc(28, 5, 11, 0, Math.PI * 2);
  ctx.arc(-31, 6, 10, 0, Math.PI * 2);
  ctx.fill();

  // Flat soft base
  ctx.fillRect(-31, 4, 59, 10);
  ctx.restore();
}

function drawTree(
  ctx: CanvasRenderingContext2D,
  x: number,
  groundY: number,
  scale: number,
  isDark: boolean,
  hasBlossoms: boolean
) {
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(scale, scale);

  // Soft shadow on grass
  ctx.fillStyle = isDark ? "rgba(18, 42, 32, 0.45)" : "rgba(45, 120, 58, 0.22)";
  ctx.beginPath();
  ctx.ellipse(0, 2, 18, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Trunk
  ctx.fillStyle = isDark ? "#6D4F3D" : "#9C6E4E";
  drawRoundedRect(ctx, -4.5, -24, 9, 25, 3);
  ctx.fill();

  // Canopy puffs
  ctx.fillStyle = isDark ? "#31735A" : "#4EBE5B";
  ctx.beginPath();
  ctx.arc(-10, -29, 12, 0, Math.PI * 2);
  ctx.arc(10, -29, 12, 0, Math.PI * 2);
  ctx.arc(0, -40, 15, 0, Math.PI * 2);
  ctx.fill();

  // Sunlit highlight on canopy
  ctx.fillStyle = isDark ? "#469474" : "#7BE079";
  ctx.beginPath();
  ctx.arc(-4, -44, 8, 0, Math.PI * 2);
  ctx.arc(8, -33, 6.5, 0, Math.PI * 2);
  ctx.fill();

  if (hasBlossoms) {
    ctx.fillStyle = "#FFB7CE";
    const spots = [
      [-9, -31],
      [2, -45],
      [11, -27],
      [-3, -29],
    ];
    for (const [bx, by] of spots) {
      ctx.beginPath();
      ctx.arc(bx, by, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawBush(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  isDark: boolean,
  bloomColor?: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  ctx.fillStyle = isDark ? "#2E6B52" : "#43AB54";
  ctx.beginPath();
  ctx.arc(-10, -5, 9, 0, Math.PI * 2);
  ctx.arc(0, -10, 11, 0, Math.PI * 2);
  ctx.arc(11, -5, 8.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = isDark ? "#428E6C" : "#6ED46F";
  ctx.beginPath();
  ctx.arc(-2, -13, 6, 0, Math.PI * 2);
  ctx.arc(9, -7, 4.5, 0, Math.PI * 2);
  ctx.fill();

  if (bloomColor) {
    ctx.fillStyle = bloomColor;
    ctx.beginPath();
    ctx.arc(-8, -8, 2.4, 0, Math.PI * 2);
    ctx.arc(3, -12, 2.4, 0, Math.PI * 2);
    ctx.arc(10, -6, 2.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawArchedWindow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
  lit: boolean,
  isDark: boolean
) {
  ctx.save();
  const x = cx - w / 2;
  const y = cy - h / 2;
  ctx.fillStyle = lit ? "#FFE382" : isDark ? "#FFD86B" : "#8CC9F5";
  ctx.strokeStyle = isDark ? "#7E6D8F" : "#C8B8A2";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(cx, y + w / 2, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Soft window glint
  ctx.fillStyle = lit || isDark ? "rgba(255,255,255,0.65)" : "rgba(255,255,255,0.55)";
  ctx.beginPath();
  ctx.ellipse(cx - w * 0.16, y + h * 0.36, w * 0.13, h * 0.18, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCastle(
  ctx: CanvasRenderingContext2D,
  cx: number,
  baseY: number,
  level: number,
  time: number,
  bounceScale: number,
  upgradeGlow: number,
  isDark: boolean
) {
  ctx.save();

  // Rainbow behind castle starting at Level 5!
  if (level >= 5) {
    ctx.save();
    ctx.globalAlpha = isDark ? 0.38 : 0.62;
    const rbRadius = Math.min(185, 118 + Math.min(level - 5, 4) * 10);
    const colors = ["#FF8FB1", "#FFD07B", "#FFF299", "#8AE6A2", "#8BD3FF", "#C3A8FF"];
    colors.forEach((col, i) => {
      ctx.strokeStyle = col;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.arc(cx, baseY + 6, rbRadius - i * 6.8, Math.PI, 0);
      ctx.stroke();
    });
    ctx.restore();
  }

  // Radiant golden aura pulse during upgrade
  if (upgradeGlow > 0) {
    ctx.save();
    const glowR = 70 + (1 - upgradeGlow) * 95;
    const aura = ctx.createRadialGradient(cx, baseY - 52, 8, cx, baseY - 52, glowR);
    aura.addColorStop(0, `rgba(255, 232, 128, ${upgradeGlow * 0.72})`);
    aura.addColorStop(0.55, `rgba(255, 198, 224, ${upgradeGlow * 0.34})`);
    aura.addColorStop(1, "rgba(255, 240, 170, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(cx, baseY - 52, glowR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Ground shadow
  ctx.fillStyle = isDark ? "rgba(18, 42, 32, 0.42)" : "rgba(44, 118, 56, 0.22)";
  const shadowW = level >= 3 ? 98 : level >= 2 ? 72 : 44;
  ctx.beginPath();
  ctx.ellipse(cx, baseY + 3, shadowW, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Apply bounce transform anchored to castle bottom
  ctx.translate(cx, baseY);
  ctx.scale(bounceScale, 2 - bounceScale * 0.99 > 0 ? bounceScale : 1);

  const wallColor = isDark ? "#EAE1F5" : "#FFFBF0";
  const wallShade = isDark ? "#C7B8DB" : "#EFE1CB";
  const trimColor = isDark ? "#B7A6CC" : "#E1CEB3";
  const roofMain = level >= 5 ? "#F279A4" : level >= 3 ? "#EF859C" : "#F28FA4";
  const roofAccent = level >= 4 ? "#5E98F5" : "#76B1FA";
  const gold = "#F5C242";
  const windowsLit = isDark || level >= 5;

  // Cobblestone path from gate curving down (Level 3+)
  if (level >= 3) {
    ctx.fillStyle = isDark ? "#B3A6BE" : "#F1DFC2";
    ctx.beginPath();
    ctx.moveTo(-12, 0);
    ctx.quadraticCurveTo(-18, 22, -26, 44);
    ctx.lineTo(26, 44);
    ctx.quadraticCurveTo(18, 22, 12, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = isDark ? "#9789A6" : "#DEC59E";
    ctx.beginPath();
    ctx.ellipse(-4, 12, 5, 2.2, 0.1, 0, Math.PI * 2);
    ctx.ellipse(5, 20, 6, 2.5, -0.1, 0, Math.PI * 2);
    ctx.ellipse(-6, 30, 7, 2.8, 0.08, 0, Math.PI * 2);
    ctx.fill();
  }

  // Level 6+: Soft floating cloud turrets on far left & right
  if (level >= 6) {
    const floatY = Math.sin(time * 2.2) * 3.5;
    for (const dir of [-1, 1]) {
      const fx = dir * 108;
      const fy = -54 + floatY * dir;

      // Support puff cloud
      drawFluffyCloud(ctx, fx, fy + 20, 0.42, isDark ? "#D7E1FA" : "#FFFFFF", isDark ? "#A9B6DC" : "#E1F2FC");

      // Tiny turret
      ctx.fillStyle = wallColor;
      ctx.strokeStyle = trimColor;
      ctx.lineWidth = 1.2;
      drawRoundedRect(ctx, fx - 10, fy - 12, 20, 28, 3);
      ctx.fill();
      ctx.stroke();

      // Spire roof
      ctx.fillStyle = roofAccent;
      ctx.beginPath();
      ctx.moveTo(fx - 13, fy - 11);
      ctx.lineTo(fx, fy - 33);
      ctx.lineTo(fx + 13, fy - 11);
      ctx.closePath();
      ctx.fill();

      // Little golden star cap
      ctx.fillStyle = gold;
      drawStarPath(ctx, fx, fy - 35, 5, 5.2, 2.5);
      ctx.fill();

      drawArchedWindow(ctx, fx, fy + 2, 6.5, 10, true, isDark);

      // Gentle bunting rope connecting floating turret to castle
      ctx.strokeStyle = "#F5C242";
      ctx.lineWidth = 1.3;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(dir * 66, -38);
      ctx.quadraticCurveTo(dir * 86, -30 + floatY * 0.4, fx - dir * 10, fy - 4);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // Level 3+: Extended outer courtyard walls & battlements
  if (level >= 3) {
    ctx.fillStyle = wallShade;
    drawRoundedRect(ctx, -78, -32, 156, 32, 4);
    ctx.fill();
    ctx.fillStyle = wallColor;
    drawRoundedRect(ctx, -76, -30, 152, 29, 3);
    ctx.fill();

    // Crenellations along outer wall
    ctx.fillStyle = wallColor;
    ctx.strokeStyle = trimColor;
    ctx.lineWidth = 1;
    for (let x = -72; x <= 60; x += 14) {
      drawRoundedRect(ctx, x, -38, 9, 9, 1.5);
      ctx.fill();
      ctx.stroke();
    }

    // Small decorative side windows
    drawArchedWindow(ctx, -58, -14, 7, 11, windowsLit, isDark);
    drawArchedWindow(ctx, 58, -14, 7, 11, windowsLit, isDark);
  }

  // Level 4+: Side royal wall banners
  if (level >= 4) {
    for (const dir of [-1, 1]) {
      const bx = dir * 56;
      ctx.fillStyle = roofAccent;
      ctx.beginPath();
      ctx.moveTo(bx - 5.5, -28);
      ctx.lineTo(bx + 5.5, -28);
      ctx.lineTo(bx + 5.5, -10);
      ctx.lineTo(bx, -5);
      ctx.lineTo(bx - 5.5, -10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = gold;
      ctx.beginPath();
      ctx.arc(bx, -19, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Level 2+: Left & right side watchtowers
  if (level >= 2) {
    const towerOffset = level >= 3 ? 66 : 42;
    const towerHeight = level >= 4 ? 66 : 54;
    const towerW = level >= 4 ? 26 : 22;

    for (const dir of [-1, 1]) {
      const tx = dir * towerOffset;

      // Tower shaft
      ctx.fillStyle = wallColor;
      ctx.strokeStyle = trimColor;
      ctx.lineWidth = 1.4;
      drawRoundedRect(ctx, tx - towerW / 2, -towerHeight, towerW, towerHeight, 3);
      ctx.fill();
      ctx.stroke();

      // Tower shadow stripe
      ctx.fillStyle = wallShade;
      ctx.fillRect(tx + towerW / 2 - 5, -towerHeight + 2, 4.5, towerHeight - 3);

      // Tower rim ledge
      ctx.fillStyle = trimColor;
      drawRoundedRect(ctx, tx - towerW / 2 - 3, -towerHeight - 4, towerW + 6, 6, 2);
      ctx.fill();

      // Conical roof
      ctx.fillStyle = level >= 5 ? roofAccent : dir < 0 ? roofAccent : roofMain;
      ctx.beginPath();
      ctx.moveTo(tx - towerW / 2 - 5, -towerHeight - 3);
      ctx.lineTo(tx, -towerHeight - (level >= 4 ? 34 : 26));
      ctx.lineTo(tx + towerW / 2 + 5, -towerHeight - 3);
      ctx.closePath();
      ctx.fill();

      // Golden trim band on roof for Level 4+
      if (level >= 4) {
        ctx.strokeStyle = gold;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tx - towerW / 2 - 4, -towerHeight - 4);
        ctx.lineTo(tx + towerW / 2 + 4, -towerHeight - 4);
        ctx.stroke();
      }

      // Tower pennant flag
      drawFlag(
        ctx,
        tx,
        -towerHeight - (level >= 4 ? 49 : 40),
        16,
        dir < 0 ? "#FF8DB2" : "#FFD166",
        time,
        dir * 1.4
      );

      // Tower windows
      drawArchedWindow(ctx, tx, -towerHeight + 16, 7, 11, windowsLit, isDark);
      if (level >= 4) {
        drawArchedWindow(ctx, tx, -towerHeight + 36, 7, 10, windowsLit, isDark);
      }
    }
  }

  // Central Keep (grows taller & grander with level!)
  const keepW = level >= 4 ? 66 : level >= 2 ? 56 : 52;
  const keepH = level >= 4 ? 76 : level >= 2 ? 60 : 48;

  ctx.fillStyle = wallColor;
  ctx.strokeStyle = trimColor;
  ctx.lineWidth = 1.6;
  drawRoundedRect(ctx, -keepW / 2, -keepH, keepW, keepH, 5);
  ctx.fill();
  ctx.stroke();

  // Gentle side shading on keep
  ctx.fillStyle = wallShade;
  ctx.fillRect(keepW / 2 - 10, -keepH + 3, 9, keepH - 4);

  // Subtle brick accents
  ctx.fillStyle = trimColor;
  ctx.globalAlpha = 0.45;
  ctx.fillRect(-keepW / 2 + 8, -keepH + 22, 10, 3);
  ctx.fillRect(keepW / 2 - 20, -keepH + 38, 11, 3);
  ctx.globalAlpha = 1;

  // Keep crenellated top rim
  ctx.fillStyle = trimColor;
  drawRoundedRect(ctx, -keepW / 2 - 3, -keepH - 4, keepW + 6, 6, 2);
  ctx.fill();

  // Main Keep Roof
  const roofTipY = -keepH - (level >= 4 ? 42 : level >= 2 ? 32 : 26);
  ctx.fillStyle = roofMain;
  ctx.beginPath();
  ctx.moveTo(-keepW / 2 - 7, -keepH - 3);
  ctx.lineTo(0, roofTipY);
  ctx.lineTo(keepW / 2 + 7, -keepH - 3);
  ctx.closePath();
  ctx.fill();

  // Roof sunlit half
  ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
  ctx.beginPath();
  ctx.moveTo(-keepW / 2 - 7, -keepH - 3);
  ctx.lineTo(0, roofTipY);
  ctx.lineTo(-4, -keepH - 3);
  ctx.closePath();
  ctx.fill();

  // Golden roof trim for Level 4+
  if (level >= 4) {
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-keepW / 2 - 6, -keepH - 3);
    ctx.lineTo(keepW / 2 + 6, -keepH - 3);
    ctx.stroke();
  }

  // Grand central spire for Level 4+
  if (level >= 4) {
    ctx.fillStyle = wallColor;
    ctx.strokeStyle = trimColor;
    ctx.lineWidth = 1.2;
    drawRoundedRect(ctx, -10, roofTipY - 12, 20, 22, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = roofAccent;
    ctx.beginPath();
    ctx.moveTo(-13, roofTipY - 10);
    ctx.lineTo(0, roofTipY - 38);
    ctx.lineTo(13, roofTipY - 10);
    ctx.closePath();
    ctx.fill();
    drawFlag(ctx, 0, roofTipY - 56, 19, level >= 5 ? "#FFD166" : "#FF7AA2", time, 0);
  } else {
    drawFlag(ctx, 0, roofTipY - 18, 19, "#6DB2FF", time, 0);
  }

  // Level 5+: Golden star crown above top spire
  if (level >= 5) {
    const crownY = roofTipY - 62;
    ctx.save();
    ctx.translate(0, crownY + Math.sin(time * 3) * 2);
    ctx.fillStyle = gold;
    drawStarPath(ctx, 0, 0, 5, 8.5, 4);
    ctx.fill();
    ctx.fillStyle = "#FFF7CC";
    ctx.beginPath();
    ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Level 6+: Orbiting sparkling stars around spire (more stars as level rises!)
  if (level >= 6) {
    const starCount = Math.min(8, 3 + (level - 6));
    const orbitY = roofTipY - 12;
    for (let i = 0; i < starCount; i += 1) {
      const a = time * 1.4 + (i * Math.PI * 2) / starCount;
      const sx = Math.cos(a) * 58;
      const sy = orbitY + Math.sin(a) * 14;
      ctx.save();
      ctx.fillStyle = i % 2 === 0 ? "#FFE270" : "#FFD1E3";
      drawStarPath(ctx, sx, sy, 4, 5.2, 2.1);
      ctx.fill();
      ctx.restore();
    }
  }

  // Rose window / crest on keep
  if (level >= 4) {
    ctx.fillStyle = "#9CD3FF";
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -keepH + 22, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = windowsLit ? "#FFE78C" : "#FFD6E7";
    ctx.beginPath();
    ctx.arc(0, -keepH + 22, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Keep windows
  if (level === 1) {
    drawArchedWindow(ctx, -12, -30, 8, 12, windowsLit, isDark);
    drawArchedWindow(ctx, 12, -30, 8, 12, windowsLit, isDark);
  } else {
    drawArchedWindow(ctx, -17, -keepH + 40, 8.5, 13, windowsLit, isDark);
    drawArchedWindow(ctx, 17, -keepH + 40, 8.5, 13, windowsLit, isDark);
    if (level >= 4) {
      drawArchedWindow(ctx, 0, -keepH + 44, 10, 14, true, isDark);
    }
  }

  // Castle arched wooden gate / door
  const doorW = level >= 3 ? 22 : 18;
  const doorH = level >= 3 ? 26 : 21;
  ctx.fillStyle = level >= 4 ? "#8E5E44" : "#9E6E4E";
  ctx.strokeStyle = level >= 4 ? gold : trimColor;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, -doorH + doorW / 2, doorW / 2, Math.PI, 0);
  ctx.lineTo(doorW / 2, 0);
  ctx.lineTo(-doorW / 2, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Door split line & handles
  ctx.strokeStyle = "#6C4530";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, -doorH);
  ctx.lineTo(0, 0);
  ctx.stroke();
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.arc(-3.5, -doorH * 0.38, 1.6, 0, Math.PI * 2);
  ctx.arc(3.5, -doorH * 0.38, 1.6, 0, Math.PI * 2);
  ctx.fill();

  // Cozy warm lanterns beside the gate for Level 3+
  if (level >= 3) {
    for (const dir of [-1, 1]) {
      const lx = dir * (doorW / 2 + 8);
      ctx.fillStyle = "rgba(255, 224, 120, 0.32)";
      ctx.beginPath();
      ctx.arc(lx, -13, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFE066";
      ctx.beginPath();
      ctx.arc(lx, -13, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Cute bushes / flower planters flanking castle base
  if (level >= 2) {
    drawBush(ctx, -keepW / 2 - 4, 2, 0.72, isDark, level >= 3 ? "#FFB7CE" : undefined);
    drawBush(ctx, keepW / 2 + 4, 2, 0.72, isDark, level >= 3 ? "#FFF08A" : undefined);
  }
  if (level >= 3) {
    drawBush(ctx, -82, 3, 0.88, isDark, "#FFB7CE");
    drawBush(ctx, 82, 3, 0.88, isDark, "#C5B4FF");
  }

  ctx.restore();
}

function drawBoss(
  ctx: CanvasRenderingContext2D,
  boss: BossEntity,
  timeSec: number,
  isDark: boolean
) {
  ctx.save();
  const shakeX = boss.hitFlash > 0 ? Math.sin(timeSec * 65) * 4.5 * boss.hitFlash : 0;
  const bx = boss.x + shakeX;
  const by = boss.y + Math.sin(timeSec * 2.6) * 4;
  const hpRatio = Math.max(0, boss.hp / Math.max(1, boss.maxHp));
  const isDizzy = hpRatio <= 0.4;

  // Soft rain streaks beneath the storm boss
  ctx.strokeStyle = isDark ? "rgba(170, 200, 255, 0.45)" : "rgba(105, 130, 195, 0.42)";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  for (let i = -2; i <= 2; i += 1) {
    const rx = bx + i * 16;
    const ryOff = ((timeSec * 70 + i * 17) % 24);
    ctx.beginPath();
    ctx.moveTo(rx, by + 34 + ryOff);
    ctx.lineTo(rx - 3, by + 44 + ryOff);
    ctx.stroke();
  }

  // Boss aura behind cloud
  const auraR = boss.radius * 1.48;
  const aura = ctx.createRadialGradient(bx, by, 14, bx, by, auraR);
  aura.addColorStop(
    0,
    boss.hitFlash > 0 ? "rgba(255, 240, 160, 0.72)" : "rgba(95, 82, 155, 0.32)"
  );
  aura.addColorStop(1, "rgba(95, 82, 155, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(bx, by, auraR, 0, Math.PI * 2);
  ctx.fill();

  // Golden lightning crown accent
  ctx.fillStyle = "#FFD147";
  ctx.strokeStyle = "#B45309";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(bx - 18, by - 36);
  ctx.lineTo(bx - 12, by - 55);
  ctx.lineTo(bx - 3, by - 42);
  ctx.lineTo(bx + 4, by - 58);
  ctx.lineTo(bx + 11, by - 41);
  ctx.lineTo(bx + 19, by - 52);
  ctx.lineTo(bx + 16, by - 34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Main puffy storm cloud body
  const baseFill =
    boss.hitFlash > 0 ? "#FFF4D1" : isDark ? "#4D4575" : "#5D5288";
  const highlightFill =
    boss.hitFlash > 0 ? "#FFFFFF" : isDark ? "#6D629C" : "#7D71AB";
  const rimStroke = boss.hitFlash > 0 ? "#FFE066" : "#372F5C";

  ctx.fillStyle = baseFill;
  ctx.strokeStyle = rimStroke;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(bx - 32, by + 6, 26, 0, Math.PI * 2);
  ctx.arc(bx - 14, by - 14, 30, 0, Math.PI * 2);
  ctx.arc(bx + 14, by - 12, 29, 0, Math.PI * 2);
  ctx.arc(bx + 34, by + 8, 24, 0, Math.PI * 2);
  ctx.arc(bx, by + 18, 28, 0, Math.PI * 2);
  ctx.fill();

  // Outer fluffy stroke silhouette
  ctx.beginPath();
  ctx.ellipse(bx, by + 2, 54, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Top highlight puff
  ctx.fillStyle = highlightFill;
  ctx.beginPath();
  ctx.arc(bx - 14, by - 16, 17, 0, Math.PI * 2);
  ctx.arc(bx + 12, by - 15, 14, 0, Math.PI * 2);
  ctx.fill();

  // Cute grumpy/dizzy face
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(bx - 15, by + 2, 7.5, 0, Math.PI * 2);
  ctx.arc(bx + 15, by + 2, 7.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#221B3A";
  if (isDizzy) {
    // Dizzy cross / small surprised eyes
    ctx.strokeStyle = "#221B3A";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(bx - 18, by - 1);
    ctx.lineTo(bx - 12, by + 5);
    ctx.moveTo(bx - 12, by - 1);
    ctx.lineTo(bx - 18, by + 5);
    ctx.moveTo(bx + 12, by - 1);
    ctx.lineTo(bx + 18, by + 5);
    ctx.moveTo(bx + 18, by - 1);
    ctx.lineTo(bx + 12, by + 5);
    ctx.stroke();

    // Surprised wavy mouth
    ctx.fillStyle = "#221B3A";
    ctx.beginPath();
    ctx.ellipse(bx, by + 18, 6.5, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(bx - 14, by + 3, 3.6, 0, Math.PI * 2);
    ctx.arc(bx + 16, by + 3, 3.6, 0, Math.PI * 2);
    ctx.fill();

    // Eyebrows
    ctx.strokeStyle = "#221B3A";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(bx - 24, by - 8);
    ctx.lineTo(bx - 8, by - 3);
    ctx.moveTo(bx + 24, by - 8);
    ctx.lineTo(bx + 8, by - 3);
    ctx.stroke();

    // Grumpy cute pout
    ctx.beginPath();
    ctx.arc(bx, by + 20, 8.5, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }

  // Little lightning bolt badge under the cloud
  ctx.fillStyle = "#FFE066";
  ctx.beginPath();
  ctx.moveTo(bx - 1, by + 28);
  ctx.lineTo(bx - 7, by + 39);
  ctx.lineTo(bx - 1, by + 39);
  ctx.lineTo(bx - 4, by + 50);
  ctx.lineTo(bx + 7, by + 36);
  ctx.lineTo(bx + 1, by + 36);
  ctx.closePath();
  ctx.fill();

  // Boss HP bar & title floating cleanly above the boss
  const barW = 122;
  const barH = 9;
  const barX = bx - barW / 2;
  const barY = by - 73;

  ctx.font = "800 11.5px 'Nunito', 'Be Vietnam Pro', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "bottom";
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = isDark ? "rgba(25, 22, 42, 0.9)" : "rgba(255, 255, 255, 0.95)";
  ctx.strokeText(`${boss.name} (${boss.hp}/${boss.maxHp})`, bx, barY - 3);
  ctx.fillStyle = isDark ? "#FDE68A" : "#3E2F6B";
  ctx.fillText(`${boss.name} (${boss.hp}/${boss.maxHp})`, bx, barY - 3);

  ctx.fillStyle = "rgba(34, 27, 58, 0.75)";
  drawRoundedRect(ctx, barX, barY, barW, barH, 4.5);
  ctx.fill();

  const fillW = Math.max(0, (barW - 2) * hpRatio);
  if (fillW > 0) {
    ctx.fillStyle = hpRatio > 0.4 ? "#F472B6" : "#F59E0B";
    drawRoundedRect(ctx, barX + 1, barY + 1, fillW, barH - 2, 3.5);
    ctx.fill();
  }

  ctx.restore();
}

export interface SceneDrawParams {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  timeSec: number;
  isDark: boolean;
  castleLevel: number;
  bounceScale: number;
  upgradeGlow: number;
  ambientClouds: AmbientCloud[];
  flowers: MeadowFlower[];
  butterflies: Butterfly[];
  worryClouds: CloudEntity[];
  boss: BossEntity | null;
  bullets: BulletEntity[];
  sparks: SparkParticle[];
  popRings: PopRing[];
  floatingTexts: FloatingText[];
  launcherX: number;
}

export function drawCastleShooterScene({
  ctx,
  w,
  h,
  timeSec,
  isDark,
  castleLevel,
  bounceScale,
  upgradeGlow,
  ambientClouds,
  flowers,
  butterflies,
  worryClouds,
  boss,
  bullets,
  sparks,
  popRings,
  floatingTexts,
  launcherX,
}: SceneDrawParams) {
  // 1. Bright cheerful sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.86);
  if (isDark) {
    // Luminous pastel twilight (much brighter than before)
    sky.addColorStop(0, "#2A3E73");
    sky.addColorStop(0.5, "#4A66A6");
    sky.addColorStop(1, "#9BA1D4");
  } else {
    // Bright sunny storybook morning sky
    sky.addColorStop(0, "#55C0F7");
    sky.addColorStop(0.45, "#8DD9FC");
    sky.addColorStop(0.78, "#D4F3FF");
    sky.addColorStop(1, "#FFF8E4");
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // 2. Sun (light mode) or glowing crescent moon + stars (dark mode)
  if (!isDark) {
    const sunX = w * 0.13;
    const sunY = h * 0.18;

    // Rotating gentle sunbeams
    ctx.save();
    ctx.translate(sunX, sunY);
    ctx.rotate(timeSec * 0.08);
    ctx.fillStyle = "rgba(255, 244, 172, 0.24)";
    for (let i = 0; i < 12; i += 1) {
      ctx.rotate(Math.PI / 6);
      ctx.beginPath();
      ctx.moveTo(-6, -34);
      ctx.lineTo(0, -64);
      ctx.lineTo(6, -34);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Soft halo
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 58);
    sunGlow.addColorStop(0, "rgba(255, 246, 176, 0.95)");
    sunGlow.addColorStop(0.55, "rgba(255, 224, 102, 0.35)");
    sunGlow.addColorStop(1, "rgba(255, 240, 170, 0)");
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 58, 0, Math.PI * 2);
    ctx.fill();

    // Sun core
    ctx.fillStyle = "#FFF08A";
    ctx.beginPath();
    ctx.arc(sunX, sunY, 26, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Twinkling stars
    for (let i = 0; i < 18; i += 1) {
      const sx = ((i * 73 + 29) % 100) * 0.01 * w;
      const sy = ((i * 37 + 11) % 48) * 0.01 * h;
      const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(timeSec * 1.8 + i));
      ctx.fillStyle = `rgba(255, 248, 200, ${twinkle})`;
      drawStarPath(ctx, sx, sy, 4, 2.2 + (i % 3) * 0.8, 0.9);
      ctx.fill();
    }

    const moonX = w * 0.13;
    const moonY = h * 0.18;
    const moonGlow = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 46);
    moonGlow.addColorStop(0, "rgba(255, 245, 195, 0.85)");
    moonGlow.addColorStop(1, "rgba(255, 245, 195, 0)");
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, 46, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFF2BD";
    ctx.beginPath();
    ctx.arc(moonX, moonY, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#374F8C";
    ctx.beginPath();
    ctx.arc(moonX + 8, moonY - 5, 17, 0, Math.PI * 2);
    ctx.fill();
  }

  // 3. Soft drifting fluffy white ambient clouds
  const cloudTop = isDark ? "#CFD8F2" : "#FFFFFF";
  const cloudShade = isDark ? "#9CAAD1" : "#E1F3FC";
  for (const ac of ambientClouds) {
    const cx = (((ac.xRatio + timeSec * ac.speed) % 1.26) - 0.13) * w;
    const cy = ac.yRatio * h + Math.sin(timeSec * 0.7 + ac.xRatio * 10) * 3;
    drawFluffyCloud(ctx, cx, cy, ac.scale, cloudTop, cloudShade);
  }

  // 4. Distant bright meadow hill
  const horizonY = h - 78;
  ctx.fillStyle = isDark ? "#3F7D61" : "#97DF8A";
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, horizonY - 8);
  ctx.quadraticCurveTo(w * 0.28, horizonY - 38, w * 0.56, horizonY - 12);
  ctx.quadraticCurveTo(w * 0.82, horizonY - 34, w, horizonY - 6);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // 5. Middle lush meadow hill (castle sits prominently on top of this crest!)
  const midHillY = h - 62;
  ctx.fillStyle = isDark ? "#346E53" : "#6ECD68";
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, midHillY + 8);
  ctx.quadraticCurveTo(w * 0.5, midHillY - 26, w, midHillY + 12);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // Sunlit soft highlight along mid-hill crest
  ctx.strokeStyle = isDark ? "#4D9471" : "#90E682";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, midHillY + 9);
  ctx.quadraticCurveTo(w * 0.5, midHillY - 25, w, midHillY + 13);
  ctx.stroke();

  // Decorative storybook trees flanking the castle
  const treeScale = Math.max(0.75, Math.min(1.05, w / 760));
  drawTree(ctx, w * 0.14, midHillY + 2, treeScale * 0.95, isDark, castleLevel >= 4);
  drawTree(ctx, w * 0.86, midHillY + 4, treeScale * 0.9, isDark, castleLevel >= 3);
  if (w > 540) {
    drawTree(ctx, w * 0.25, midHillY - 2, treeScale * 0.72, isDark, castleLevel >= 5);
    drawTree(ctx, w * 0.75, midHillY - 1, treeScale * 0.72, isDark, castleLevel >= 5);
  }

  // 6. Small Evolving Castle on the grassy hill
  const castleY = midHillY - 4;
  const castleScale = w < 480 ? 0.82 : 0.96;
  ctx.save();
  ctx.translate(w / 2, castleY);
  ctx.scale(castleScale, castleScale);
  drawCastle(ctx, 0, 0, castleLevel, timeSec, bounceScale, upgradeGlow, isDark);
  ctx.restore();

  // 7. Foreground rolling grass bank
  const frontHillY = h - 32;
  ctx.fillStyle = isDark ? "#265742" : "#4DB554";
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, frontHillY + 4);
  ctx.quadraticCurveTo(w * 0.3, frontHillY - 12, w * 0.58, frontHillY + 3);
  ctx.quadraticCurveTo(w * 0.84, frontHillY - 10, w, frontHillY + 6);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fill();

  // Swaying meadow wildflowers & grass tufts
  for (const fl of flowers) {
    const fx = fl.xRatio * w;
    const fy =
      fl.hillLayer === "front"
        ? frontHillY + (fl.yOffset % 22) + 2
        : midHillY + (fl.yOffset % 18) + 8;
    const sway = Math.sin(timeSec * 2 + fl.phase) * 1.6;

    // Tiny grass blades
    ctx.strokeStyle = isDark ? "#3E8B67" : "#3E9946";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(fx, fy + 4);
    ctx.lineTo(fx - 2 + sway, fy - 2);
    ctx.moveTo(fx, fy + 4);
    ctx.lineTo(fx + 2.5 + sway, fy - 1);
    ctx.stroke();

    // Flower petals
    ctx.fillStyle = fl.color;
    ctx.beginPath();
    ctx.arc(fx + sway, fy - 2, fl.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFD166";
    ctx.beginPath();
    ctx.arc(fx + sway, fy - 2, fl.size * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cute butterflies fluttering near the meadow/castle starting at Level 2+
  if (castleLevel >= 2) {
    const activeCount = castleLevel >= 4 ? butterflies.length : 1;
    for (let i = 0; i < activeCount; i += 1) {
      const bf = butterflies[i];
      const bx = bf.anchorXRatio * w + Math.sin(timeSec * bf.speed * 0.45 + bf.phase) * 32;
      const by = bf.anchorYRatio * h + Math.cos(timeSec * bf.speed * 0.65 + bf.phase) * 14;
      const flap = 0.35 + 0.65 * Math.abs(Math.sin(timeSec * 11 + bf.phase));
      ctx.save();
      ctx.translate(bx, by);
      ctx.fillStyle = bf.color;
      ctx.beginPath();
      ctx.ellipse(-3.5, 0, 4.2 * flap, 3, -0.35, 0, Math.PI * 2);
      ctx.ellipse(3.5, 0, 4.2 * flap, 3, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // 8. Gameplay worry bubbles / gloomy clouds
  for (const c of worryClouds) {
    ctx.save();
    ctx.translate(c.x, c.y);

    // Subtle drop shadow
    ctx.fillStyle = isDark ? "rgba(18, 22, 46, 0.3)" : "rgba(63, 88, 128, 0.14)";
    ctx.beginPath();
    ctx.ellipse(0, c.radius * 0.85, c.radius * 0.72, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft puffy target cloud silhouette
    ctx.fillStyle = c.tint;
    ctx.strokeStyle = c.strokeTint;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, c.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Inner bright rim highlight
    ctx.strokeStyle = "rgba(255,255,255,0.68)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-2, -3, c.radius * 0.78, Math.PI * 1.1, Math.PI * 1.72);
    ctx.stroke();

    // Label text
    ctx.fillStyle = "#2E2246";
    ctx.font = c.isMini ? "700 10.5px 'Be Vietnam Pro', sans-serif" : "700 12px 'Be Vietnam Pro', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(c.label, 0, 1);

    ctx.restore();
  }

  // 8b. Storm Cloud Boss!
  if (boss) {
    drawBoss(ctx, boss, timeSec, isDark);
  }

  // 9. Expanding pop rings
  for (const ring of popRings) {
    const t = Math.max(0, ring.life / ring.maxLife);
    ctx.save();
    ctx.globalAlpha = t * 0.8;
    ctx.strokeStyle = ring.color;
    ctx.lineWidth = 3 * t + 1;
    ctx.beginPath();
    ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 10. Glowing star magic bullets
  for (const b of bullets) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.angle);

    // Glow halo
    ctx.fillStyle = "rgba(255, 226, 110, 0.42)";
    ctx.beginPath();
    ctx.arc(0, 0, 11.5, 0, Math.PI * 2);
    ctx.fill();

    // Star bolt
    ctx.fillStyle = "#FFD147";
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 1.4;
    drawStarPath(ctx, 0, 0, 5, 8.2, 4);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  // 11. Spark / confetti / petal particles
  for (const sp of sparks) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, sp.life / sp.maxLife);
    ctx.translate(sp.x, sp.y);
    ctx.rotate(sp.rotation);
    ctx.fillStyle = sp.color;
    if (sp.shape === "star") {
      drawStarPath(ctx, 0, 0, 5, sp.size * 1.35, sp.size * 0.58);
      ctx.fill();
    } else if (sp.shape === "petal") {
      ctx.beginPath();
      ctx.ellipse(0, 0, sp.size * 1.2, sp.size * 0.65, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.beginPath();
      ctx.arc(0, 0, sp.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 12. Cute Flower-Star Shooter Launcher on the foreground grass
  const lx = Math.max(32, Math.min(w - 32, launcherX));
  const ly = h - 22;
  ctx.save();
  // Ground shadow
  ctx.fillStyle = "rgba(20, 60, 30, 0.25)";
  ctx.beginPath();
  ctx.ellipse(lx, ly + 11, 20, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Launcher body
  ctx.fillStyle = "#6D58A8";
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(lx, ly, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Center golden star emblem
  ctx.fillStyle = "#FFE066";
  drawStarPath(ctx, lx, ly - 1, 5, 7.2, 3.2);
  ctx.fill();
  ctx.restore();

  // 13. Floating score & upgrade text
  for (const ft of floatingTexts) {
    const t = Math.max(0, ft.life / ft.maxLife);
    ctx.save();
    ctx.globalAlpha = Math.min(1, t * 1.35);
    ctx.font = `${ft.isBold ? "800" : "700"} ${ft.size}px 'Nunito', 'Be Vietnam Pro', sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.92)";
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  }
}
