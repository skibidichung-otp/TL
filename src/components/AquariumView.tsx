import { Eye, EyeOff, Fish, Sparkles, Utensils } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SEA_CREATURES } from "../data/wellnessData";
import type { SeaCreatureId } from "../types";
import { sfx } from "../utils/sfx";
import { SeaCreatureSvg } from "./SeaCreatureSvg";
import {
  type AquariumFishEntity,
  type FloatingReaction,
  type FoodPelletEntity,
  type RareVisitorEntity,
  type RareVisitorKind,
  type SparkleDot,
  type WaterBubble,
  type WaterRipple,
  drawAquariumBackdrop,
  drawAquariumFish,
  drawRareVisitor,
} from "./aquariumScene";

interface AquariumViewProps {
  isDark: boolean;
  creatures: SeaCreatureId[];
  feedsCount: number;
  growthMap: Record<string, number>;
  hiddenUids: string[];
  levelInfo: {
    level: number;
    title: string;
    currentExp: number;
    nextExp: number;
    remainingExp: number;
    percent: number;
  };
  onFeedFish: (expDelta: number, pelletsEaten: number, fishUid?: string) => void;
  onToggleHideFish: (uid: string) => void;
  onSetAllHiddenUids: (uids: string[]) => void;
  onOpenLevel: () => void;
}

const PELLET_COLORS = ["#FFD166", "#FF8FA3", "#A7F3D0", "#FDE047"];

const CUTE_FISH_PHRASES = [
  "Măm măm ngon quá!",
  "Cảm ơn bạn nha!",
  "Vui quá đi!",
  "Bơi cùng mình nhé!",
  "Yêu bạn nhiều!",
];

const MAX_GROWTH_BONUS = 20;
const GROWTH_PER_FEED = 1.15;

const RARE_VISITOR_CATALOG: Array<{
  kind: RareVisitorKind;
  name: string;
  greeting: string;
  size: number;
  speed: number;
  colors: string[];
}> = [
  {
    kind: "mermaid",
    name: "Nàng tiên cá",
    greeting: "Chúc bạn một ngày dịu êm như sóng biển!",
    size: 32,
    speed: 44,
    colors: ["#5EEAD4", "#FBCFE8", "#FEF08A", "#FFFFFF"],
  },
  {
    kind: "rainbow_dragon",
    name: "Cá rồng cầu vồng",
    greeting: "Gửi bạn chút may mắn lấp lánh nè!",
    size: 30,
    speed: 52,
    colors: ["#FDE047", "#FB7185", "#A78BFA", "#38BDF8"],
  },
  {
    kind: "crystal_angel",
    name: "Cá thần tiên pha lê",
    greeting: "Thật vui khi thấy bạn ghé thăm hồ!",
    size: 28,
    speed: 46,
    colors: ["#BAE6FD", "#E9D5FF", "#A7F3D0", "#FFFFFF"],
  },
  {
    kind: "aurora_jelly",
    name: "Sứa hoàng gia cực quang",
    greeting: "Hít thở thật sâu nhé, mọi thứ đều ổn thôi!",
    size: 27,
    speed: 36,
    colors: ["#C4B5FD", "#5EEAD4", "#F9A8D4", "#FEF08A"],
  },
];

function createInitialBubbles(w: number, h: number): WaterBubble[] {
  return Array.from({ length: 16 }).map((_, i) => ({
    x: (w * ((i * 19 + 7) % 100)) / 100,
    y: (h * ((i * 31 + 11) % 100)) / 100,
    radius: 2.2 + (i % 4) * 1.4,
    speed: 18 + (i % 5) * 7,
    sway: i * 0.9,
  }));
}

export function AquariumView({
  isDark,
  creatures,
  feedsCount,
  growthMap,
  hiddenUids,
  levelInfo,
  onFeedFish,
  onToggleHideFish,
  onSetAllHiddenUids,
  onOpenLevel,
}: AquariumViewProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onFeedFishRef = useRef(onFeedFish);
  onFeedFishRef.current = onFeedFish;

  const [showCollection, setShowCollection] = useState(false);
  const [collectionTab, setCollectionTab] = useState<"manage" | "species">("manage");
  const [aquariumNote, setAquariumNote] = useState(
    "Chạm mặt nước để thả thức ăn giúp các bạn lớn dần, thỉnh thoảng sẽ có nàng tiên cá hoặc cá lạ ghé qua!"
  );

  const uniqueOwned = useMemo(() => new Set(creatures), [creatures]);
  const hiddenSet = useMemo(() => new Set(hiddenUids), [hiddenUids]);
  const ownedInstances = useMemo(() => {
    const totals = new Map<SeaCreatureId, number>();
    creatures.forEach((species) => {
      totals.set(species, (totals.get(species) ?? 0) + 1);
    });
    const seen = new Map<SeaCreatureId, number>();
    return creatures.map((species, idx) => {
      const uid = `${species}-${idx}`;
      const meta = SEA_CREATURES.find((c) => c.id === species) ?? SEA_CREATURES[0];
      const nextNum = (seen.get(species) ?? 0) + 1;
      seen.set(species, nextNum);
      const speciesTotal = totals.get(species) ?? 1;
      return {
        uid,
        species,
        name: speciesTotal > 1 ? `${meta.name} #${nextNum}` : meta.name,
        rarityLabel: meta.rarityLabel,
        fedCount: growthMap[uid] ?? 0,
        isHidden: hiddenSet.has(uid),
      };
    });
  }, [creatures, growthMap, hiddenSet]);
  const visibleCount = ownedInstances.filter((item) => !item.isHidden).length;

  const simRef = useRef<{
    fishes: AquariumFishEntity[];
    pellets: FoodPelletEntity[];
    bubbles: WaterBubble[];
    reactions: FloatingReaction[];
    ripples: WaterRipple[];
    sparkles: SparkleDot[];
    visitor: RareVisitorEntity | null;
    nextVisitorIn: number;
    lastVisitorKind: RareVisitorKind | null;
    nextId: number;
    lastTime: number;
    elapsedSec: number;
  }>({
    fishes: [],
    pellets: [],
    bubbles: createInitialBubbles(720, 420),
    reactions: [],
    ripples: [],
    sparkles: [],
    visitor: null,
    nextVisitorIn: 8,
    lastVisitorKind: null,
    nextId: 1,
    lastTime: 0,
    elapsedSec: 0,
  });

  // Sync owned creatures array & growth counts into live swimming entities without resetting positions
  useEffect(() => {
    const sim = simRef.current;
    const canvas = canvasRef.current;
    const w = canvas ? canvas.getBoundingClientRect().width : 680;
    const h = canvas ? canvas.getBoundingClientRect().height : 380;

    const existingMap = new Map(sim.fishes.map((f) => [f.uid, f]));
    const nextFishes: AquariumFishEntity[] = [];

    creatures.forEach((species, idx) => {
      const uid = `${species}-${idx}`;
      if (hiddenSet.has(uid)) return;

      const isLarge =
        species === "whale" ||
        species === "sperm_whale" ||
        species === "orca" ||
        species === "manta" ||
        species === "mermaid" ||
        species === "merman";
      const isBottomDweller =
        species === "crab" ||
        species === "scallop" ||
        species === "hermit_crab" ||
        species === "lobster" ||
        species === "starfish";
      const baseSize = isLarge ? 30 : 23;
      const storedFed = growthMap[uid] ?? 0;

      const prev = existingMap.get(uid);
      if (prev) {
        if (storedFed > prev.fedCount) {
          prev.fedCount = storedFed;
        }
        prev.size = Math.min(
          prev.baseSize + MAX_GROWTH_BONUS,
          prev.baseSize + prev.fedCount * GROWTH_PER_FEED
        );
        nextFishes.push(prev);
        return;
      }

      const meta = SEA_CREATURES.find((c) => c.id === species) ?? SEA_CREATURES[0];
      const facing: 1 | -1 = idx % 2 === 0 ? 1 : -1;
      const startY = isBottomDweller
        ? Math.max(90, h - 86 - (idx % 3) * 18)
        : 68 + ((idx * 71) % Math.max(140, h - 145));
      nextFishes.push({
        uid,
        species,
        name: meta.name,
        x: 70 + ((idx * 113) % Math.max(180, w - 140)),
        y: startY,
        vx: facing * (isBottomDweller ? 20 + (idx % 3) * 6 : 28 + (idx % 4) * 9),
        vy: isBottomDweller ? (idx % 2 === 0 ? 1 : -1) * 3 : (idx % 2 === 0 ? 1 : -1) * 8,
        baseSize,
        size: Math.min(baseSize + MAX_GROWTH_BONUS, baseSize + storedFed * GROWTH_PER_FEED),
        phase: idx * 1.15,
        facing,
        happyTimer: 0.6,
        fedCount: storedFed,
      });
    });

    sim.fishes = nextFishes;
  }, [creatures, growthMap, hiddenSet]);

  const dropPelletsAt = useCallback((x: number, y: number, count: number) => {
    const sim = simRef.current;
    const clampedY = Math.max(24, y);
    for (let i = 0; i < count; i += 1) {
      sim.pellets.push({
        id: sim.nextId++,
        x: x + (Math.random() - 0.5) * (count > 1 ? 48 : 14),
        y: clampedY + (Math.random() - 0.5) * 14,
        vy: 30 + Math.random() * 14,
        color: PELLET_COLORS[(sim.nextId + i) % PELLET_COLORS.length],
        swayPhase: Math.random() * Math.PI * 2,
        radius: 4.5 + Math.random() * 1.5,
      });
    }
    sim.ripples.push({
      x,
      y: clampedY,
      radius: 4,
      maxRadius: 34,
      life: 0.45,
      maxLife: 0.45,
    });
    sfx.playWater();
  }, []);

  const handleScatterFood = (amount: number) => {
    const canvas = canvasRef.current;
    const rect = canvas?.getBoundingClientRect();
    const w = rect?.width || 640;
    const h = rect?.height || 380;
    for (let i = 0; i < amount; i += 1) {
      const rx = 60 + Math.random() * Math.max(120, w - 120);
      const ry = 36 + Math.random() * Math.max(60, h * 0.25);
      dropPelletsAt(rx, ry, 1);
    }
    setAquariumNote("Đã rải thức ăn xuống hồ! Các bạn biển đang bơi tới thưởng thức đó.");
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(260, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const frame = (time: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const sim = simRef.current;
      const dt = sim.lastTime ? Math.min(0.05, (time - sim.lastTime) / 1000) : 0.016;
      sim.lastTime = time;
      sim.elapsedSec += dt;

      // Update bubbles
      sim.bubbles.forEach((b) => {
        b.y -= b.speed * dt;
        b.x += Math.sin(sim.elapsedSec * 1.4 + b.sway) * 6 * dt;
        if (b.y < -8) {
          b.y = h - 38;
          b.x = 20 + Math.random() * Math.max(100, w - 40);
        }
      });

      // Update ripples
      for (let i = sim.ripples.length - 1; i >= 0; i -= 1) {
        const rp = sim.ripples[i];
        rp.life -= dt;
        const p = 1 - Math.max(0, rp.life / rp.maxLife);
        rp.radius = 6 + (rp.maxRadius - 6) * p;
        if (rp.life <= 0) sim.ripples.splice(i, 1);
      }

      // Update food pellets
      for (let i = sim.pellets.length - 1; i >= 0; i -= 1) {
        const p = sim.pellets[i];
        p.swayPhase += dt * 3;
        p.x += Math.sin(p.swayPhase) * 12 * dt;
        p.y += p.vy * dt;
        if (p.y > h - 42) {
          sim.pellets.splice(i, 1);
        }
      }

      // Update fishes
      sim.fishes.forEach((fish) => {
        if (fish.happyTimer > 0) {
          fish.happyTimer = Math.max(0, fish.happyTimer - dt);
        }

        // Find nearest food pellet
        let targetPelletIdx = -1;
        let minDistSq = Infinity;
        for (let pi = 0; pi < sim.pellets.length; pi += 1) {
          const pel = sim.pellets[pi];
          const dx = pel.x - fish.x;
          const dy = pel.y - fish.y;
          const dSq = dx * dx + dy * dy;
          if (dSq < minDistSq) {
            minDistSq = dSq;
            targetPelletIdx = pi;
          }
        }

        if (targetPelletIdx !== -1) {
          const pel = sim.pellets[targetPelletIdx];
          const dx = pel.x - fish.x;
          const dy = pel.y - fish.y;
          const dist = Math.hypot(dx, dy) || 1;
          const chaseSpeed = 105;
          fish.vx += ((dx / dist) * chaseSpeed - fish.vx) * Math.min(1, dt * 4.5);
          fish.vy += ((dy / dist) * chaseSpeed - fish.vy) * Math.min(1, dt * 4.5);

          if (dist < fish.size * 0.95) {
            sim.pellets.splice(targetPelletIdx, 1);
            fish.happyTimer = 1.1;
            const prevSize = fish.size;
            fish.fedCount += 1;
            const nextSize = Math.min(
              fish.baseSize + MAX_GROWTH_BONUS,
              fish.baseSize + fish.fedCount * GROWTH_PER_FEED
            );
            fish.size = nextSize;
            const grew = nextSize > prevSize + 0.05;

            sfx.playHarvest();
            const phrase = grew
              ? "Lớn thêm chút rồi!"
              : CUTE_FISH_PHRASES[Math.floor(Math.random() * CUTE_FISH_PHRASES.length)];
            sim.reactions.push({
              x: fish.x,
              y: fish.y - fish.size - 6,
              vy: -28,
              life: 1.3,
              maxLife: 1.3,
              text: `${phrase} (+2)`,
              color: "#FFF7CC",
              isHeart: true,
            });
            setAquariumNote(
              grew
                ? `${fish.name} ăn ngon lành và vừa lớn thêm một chút! (+2 điểm bình yên)`
                : `${fish.name} vừa ăn ngon lành! (+2 điểm bình yên)`
            );
            onFeedFishRef.current(2, 1, fish.uid);
          }
        } else {
          // Gentle cruising motion
          if (Math.random() < dt * 0.5) {
            fish.vy = (Math.random() - 0.5) * 26;
          }
          const targetSpeed = 32 + ((fish.phase * 7) % 14);
          const dir = fish.vx >= 0 ? 1 : -1;
          fish.vx += (dir * targetSpeed - fish.vx) * Math.min(1, dt * 1.4);
        }

        fish.x += fish.vx * dt;
        fish.y += fish.vy * dt;

        if (Math.abs(fish.vx) > 2) {
          fish.facing = fish.vx >= 0 ? 1 : -1;
        }

        const marginX = fish.size + 18;
        if (fish.x < marginX) {
          fish.x = marginX;
          fish.vx = Math.abs(fish.vx);
          fish.facing = 1;
        } else if (fish.x > w - marginX) {
          fish.x = w - marginX;
          fish.vx = -Math.abs(fish.vx);
          fish.facing = -1;
        }

        const minY = 48;
        const maxY = h - 68;
        if (fish.y < minY) {
          fish.y = minY;
          fish.vy = Math.abs(fish.vy);
        } else if (fish.y > maxY) {
          fish.y = maxY;
          fish.vy = -Math.abs(fish.vy);
        }
      });

      // Update occasional rare visitor (mermaid or mythical fish)
      if (!sim.visitor) {
        sim.nextVisitorIn -= dt;
        if (sim.nextVisitorIn <= 0) {
          const pool = RARE_VISITOR_CATALOG.filter((item) => item.kind !== sim.lastVisitorKind);
          const chosen = pool[Math.floor(Math.random() * pool.length)] ?? RARE_VISITOR_CATALOG[0];
          const facing: 1 | -1 = Math.random() < 0.5 ? 1 : -1;
          const baseY = Math.max(76, Math.min(h - 115, 76 + Math.random() * Math.max(60, h - 200)));
          sim.visitor = {
            id: sim.nextId++,
            kind: chosen.kind,
            name: chosen.name,
            greeting: chosen.greeting,
            x: facing === 1 ? -95 : w + 95,
            y: baseY,
            baseY,
            speed: chosen.speed,
            facing,
            phase: Math.random() * Math.PI * 2,
            greetCooldown: 0,
            sparkleTimer: 0,
            size: chosen.size,
          };
          sim.lastVisitorKind = chosen.kind;
          setAquariumNote(`✨ ${chosen.name} đang bơi ngang qua thuỷ cung! Chạm để chào nhé.`);
        }
      } else {
        const v = sim.visitor;
        v.x += v.facing * v.speed * dt;
        v.y = v.baseY + Math.sin(sim.elapsedSec * 1.45 + v.phase) * 20;
        if (v.greetCooldown > 0) v.greetCooldown = Math.max(0, v.greetCooldown - dt);
        v.sparkleTimer -= dt;
        if (v.sparkleTimer <= 0) {
          v.sparkleTimer = 0.14;
          const meta = RARE_VISITOR_CATALOG.find((item) => item.kind === v.kind) ?? RARE_VISITOR_CATALOG[0];
          const color = meta.colors[Math.floor(Math.random() * meta.colors.length)];
          sim.sparkles.push({
            x: v.x - v.facing * (v.size * 0.9) + (Math.random() - 0.5) * 14,
            y: v.y + (Math.random() - 0.5) * 18,
            vx: -v.facing * (8 + Math.random() * 12),
            vy: -12 + (Math.random() - 0.5) * 16,
            size: 2 + Math.random() * 2.5,
            life: 0.95,
            maxLife: 0.95,
            color,
          });
        }
        if ((v.facing === 1 && v.x > w + 110) || (v.facing === -1 && v.x < -110)) {
          sim.visitor = null;
          sim.nextVisitorIn = 22 + Math.random() * 12;
        }
      }

      // Update sparkle particles
      for (let i = sim.sparkles.length - 1; i >= 0; i -= 1) {
        const sp = sim.sparkles[i];
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.life -= dt;
        if (sp.life <= 0) sim.sparkles.splice(i, 1);
      }

      // Update floating reactions
      for (let i = sim.reactions.length - 1; i >= 0; i -= 1) {
        const r = sim.reactions[i];
        r.y += r.vy * dt;
        r.life -= dt;
        if (r.life <= 0) sim.reactions.splice(i, 1);
      }

      // Draw scene
      drawAquariumBackdrop(ctx, w, h, sim.elapsedSec, isDark, sim.bubbles);

      // Draw water ripples
      sim.ripples.forEach((rp) => {
        ctx.save();
        ctx.globalAlpha = (rp.life / rp.maxLife) * 0.65;
        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, rp.radius, rp.radius * 0.45, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      // Draw sparkle trail behind rare visitors
      sim.sparkles.forEach((sp) => {
        const alpha = Math.max(0, sp.life / sp.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = sp.color;
        ctx.translate(sp.x, sp.y);
        ctx.beginPath();
        const s = sp.size;
        ctx.moveTo(0, -s * 1.4);
        ctx.quadraticCurveTo(0, 0, s * 1.4, 0);
        ctx.quadraticCurveTo(0, 0, 0, s * 1.4);
        ctx.quadraticCurveTo(0, 0, -s * 1.4, 0);
        ctx.quadraticCurveTo(0, 0, 0, -s * 1.4);
        ctx.fill();
        ctx.restore();
      });

      // Draw rare visitor behind/alongside fishes
      if (sim.visitor) {
        drawRareVisitor(ctx, sim.visitor, sim.elapsedSec);
      }

      // Draw pellets
      sim.pellets.forEach((p) => {
        ctx.save();
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Draw all swimming sea creatures
      sim.fishes.forEach((fish) => {
        drawAquariumFish(ctx, fish, sim.elapsedSec);
      });

      // Draw floating heart reactions & phrases
      sim.reactions.forEach((r) => {
        const alpha = Math.min(1, r.life / (r.maxLife * 0.4));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = "700 13px 'Be Vietnam Pro', system-ui, sans-serif";
        ctx.textAlign = "center";
        const label = r.isHeart ? `♥ ${r.text}` : r.text;
        ctx.fillStyle = isDark ? "rgba(18,28,50,0.75)" : "rgba(255,255,255,0.88)";
        const tw = ctx.measureText(label).width + 18;
        ctx.beginPath();
        ctx.roundRect(r.x - tw / 2, r.y - 16, tw, 24, 12);
        ctx.fill();
        ctx.fillStyle = isDark ? "#FFE58F" : "#2D233E";
        ctx.fillText(label, r.x, r.y);
        ctx.restore();
      });

      animId = window.requestAnimationFrame(frame);
    };

    animId = window.requestAnimationFrame(frame);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [isDark]);

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const sim = simRef.current;

    // Check rare visitor tap first for bonus greeting sparkle
    if (sim.visitor) {
      const v = sim.visitor;
      const dx = x - v.x;
      const dy = y - v.y;
      if (dx * dx + dy * dy <= (v.size + 24) * (v.size + 24)) {
        sfx.playSparkle();
        for (let i = 0; i < 12; i += 1) {
          const ang = (i / 12) * Math.PI * 2;
          sim.sparkles.push({
            x: v.x,
            y: v.y,
            vx: Math.cos(ang) * (28 + Math.random() * 24),
            vy: Math.sin(ang) * (28 + Math.random() * 24),
            size: 3 + Math.random() * 2.5,
            life: 0.9,
            maxLife: 0.9,
            color: i % 2 === 0 ? "#FEF08A" : "#FBCFE8",
          });
        }
        if (v.greetCooldown <= 0) {
          v.greetCooldown = 3;
          sim.reactions.push({
            x: v.x,
            y: v.y - v.size - 14,
            vy: -20,
            life: 1.9,
            maxLife: 1.9,
            text: `${v.name}: ${v.greeting} (+5)`,
            color: "#FEF08A",
            isHeart: true,
          });
          setAquariumNote(`✨ ${v.name} mỉm cười chào bạn! (+5 điểm bình yên)`);
          onFeedFishRef.current(5, 0);
        } else {
          sim.reactions.push({
            x: v.x,
            y: v.y - v.size - 12,
            vy: -22,
            life: 1.3,
            maxLife: 1.3,
            text: `${v.name} vẫy tay chào bạn!`,
            color: "#FFFFFF",
            isHeart: true,
          });
        }
        return;
      }
    }

    // Check if user tapped directly on a creature to pet/greet it
    const tappedFish = sim.fishes.find((f) => {
      const dx = x - f.x;
      const dy = y - f.y;
      return dx * dx + dy * dy <= (f.size + 12) * (f.size + 12);
    });

    if (tappedFish) {
      tappedFish.happyTimer = 1.0;
      sfx.playTap();
      sim.reactions.push({
        x: tappedFish.x,
        y: tappedFish.y - tappedFish.size - 8,
        vy: -24,
        life: 1.3,
        maxLife: 1.3,
        text: `${tappedFish.name} vẫy đuôi chào bạn!`,
        color: "#FFFFFF",
        isHeart: true,
      });
      // Also drop 1 tiny snack nearby
      dropPelletsAt(x, Math.max(28, y - 16), 1);
      return;
    }

    dropPelletsAt(x, y, 2);
  };

  return (
    <div className="relative overflow-hidden rounded-[28px] bg-white/92 dark:bg-[#231C31] backdrop-blur-sm border border-[#E4DBF2] dark:border-[#3A2F50] soft-card p-5 md:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-4 md:gap-5 text-sm">
          <div>
            <span className="text-xs text-[#786A91] dark:text-[#9E91B8] block">Đang bơi / sở hữu</span>
            <span className="font-display text-2xl font-extrabold text-[#2B7BA8] dark:text-[#84D2F6] tabular-nums">
              {visibleCount}/{creatures.length}
            </span>
          </div>
          <div>
            <span className="text-xs text-[#786A91] dark:text-[#9E91B8] block">Loài đã sưu tầm</span>
            <span className="font-display text-2xl font-extrabold text-[#5B4695] dark:text-[#C5B2F0] tabular-nums">
              {uniqueOwned.size}/{SEA_CREATURES.length}
            </span>
          </div>
          <div>
            <span className="text-xs text-[#786A91] dark:text-[#9E91B8] block">Số lần cho ăn</span>
            <span className="font-display text-2xl font-extrabold text-[#276652] dark:text-[#7AD1B3] tabular-nums">
              {feedsCount}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleScatterFood(3)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-[#368EC2] hover:bg-[#2A78A8] rounded-full soft-btn transition-all"
          >
            <Utensils className="w-3.5 h-3.5" />
            Rải thức ăn
          </button>
          <button
            type="button"
            onClick={() => {
              sfx.playTap();
              setCollectionTab("manage");
              setShowCollection(true);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-[#2B7BA8] dark:text-[#BCE6FB] bg-[#E8F6FD] dark:bg-[#1E344A] border border-[#BEE3F8] dark:border-[#345B80] rounded-full hover:bg-[#D8EFFB] dark:hover:bg-[#274461] transition-colors"
          >
            <Fish className="w-3.5 h-3.5" />
            Bộ sưu tập & ẩn/hiện ({uniqueOwned.size}/{SEA_CREATURES.length})
          </button>
        </div>
      </div>

      {/* Level-up progress bar highlighting the 2-creature gift and clickable for quests */}
      <button
        type="button"
        onClick={() => {
          sfx.playTap();
          onOpenLevel();
        }}
        className="w-full text-left rounded-2xl bg-[#EBF7FD]/90 dark:bg-[#1B2C42]/90 border border-[#C6E6F7] dark:border-[#324D70] hover:border-[#8FD0F2] dark:hover:border-[#4B76A8] px-4 py-3 space-y-1.5 transition-colors cursor-pointer"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-bold text-[#1E567A] dark:text-[#B9E2FA]">
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B] dark:text-[#FCD34D] shrink-0" />
            Còn {levelInfo.remainingExp} điểm nữa lên Cấp {levelInfo.level + 1} để nhận 1 loài cá ngẫu nhiên!
          </span>
          <span className="font-semibold text-[#2B7BA8] dark:text-[#84D2F6] tabular-nums">
            {levelInfo.currentExp}/{levelInfo.nextExp} điểm ({levelInfo.percent}%) · Xem nhiệm vụ
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-[#D3ECF9] dark:bg-[#243B59] overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#60A5FA] to-[#A78BFA] transition-all duration-300"
            style={{ width: `${levelInfo.percent}%` }}
          />
        </div>
      </button>

      {/* Interactive Underwater Tank Canvas */}
      <div className="relative rounded-[26px] overflow-hidden border-2 border-[#A8DCF5] dark:border-[#35547D] bg-[#60C6EA] dark:bg-[#152D4F] shadow-inner">
        <canvas
          ref={canvasRef}
          onPointerDown={handleCanvasPointerDown}
          className="w-full h-[360px] md:h-[420px] block cursor-pointer touch-none"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#61547A] dark:text-[#BEB3D4]">
        <span>{aquariumNote}</span>
        <span className="font-semibold text-[#2B7BA8] dark:text-[#84D2F6]">
          Mỗi hạt cá ăn: +2 điểm bình yên
        </span>
      </div>

      {showCollection && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="aquarium-collection-title"
          onClick={() => setShowCollection(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D233E]/40 dark:bg-black/70 backdrop-blur-xs cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[32px] bg-white dark:bg-[#241D33] border border-[#E4DBF2] dark:border-[#3A2F50] soft-card p-6 md:p-7 animate-popup-in"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  id="aquarium-collection-title"
                  className="font-display text-xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]"
                >
                  Bộ sưu tập sinh vật thuỷ cung
                </h3>
                <p className="mt-1 text-xs text-[#61547A] dark:text-[#BEB3D4]">
                  Mỗi lần lên cấp nhận 1 bạn biển (10% cơ hội nhận trùng loài đã có — sở hữu bao nhiêu con cùng loài thì thêm tối đa bấy nhiêu con vào bể).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCollection(false)}
                className="px-3.5 py-1.5 text-xs font-bold rounded-full text-[#5B4695] dark:text-[#DFD5F5] bg-[#EDE7F8] dark:bg-[#34294D] hover:bg-[#E1D7F4] dark:hover:bg-[#41335F] transition-colors shrink-0"
              >
                Đóng
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#EFEAF7] dark:bg-[#1B1628] border border-[#E4DBF2] dark:border-[#342A47]">
                <button
                  type="button"
                  onClick={() => {
                    sfx.playTap();
                    setCollectionTab("manage");
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    collectionTab === "manage"
                      ? "bg-white dark:bg-[#3A2E57] text-[#2B7BA8] dark:text-[#8CD6FA] shadow-sm"
                      : "text-[#61547A] dark:text-[#B5A9CC]"
                  }`}
                >
                  Ẩn / Hiện ({visibleCount}/{creatures.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sfx.playTap();
                    setCollectionTab("species");
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
                    collectionTab === "species"
                      ? "bg-white dark:bg-[#3A2E57] text-[#5B4695] dark:text-[#DFD5F5] shadow-sm"
                      : "text-[#61547A] dark:text-[#B5A9CC]"
                  }`}
                >
                  Tất cả loài ({uniqueOwned.size}/{SEA_CREATURES.length})
                </button>
              </div>

              {collectionTab === "manage" && creatures.length > 0 && (
                <div className="flex items-center gap-2 text-[11px] font-bold">
                  <button
                    type="button"
                    onClick={() => {
                      sfx.playTap();
                      onSetAllHiddenUids([]);
                    }}
                    className="text-[#2B7BA8] dark:text-[#84D2F6] hover:underline"
                  >
                    Hiện tất cả
                  </button>
                  <span aria-hidden="true" className="text-[#C8BDD9] dark:text-[#4D4168]">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      sfx.playTap();
                      onSetAllHiddenUids(ownedInstances.map((i) => i.uid));
                    }}
                    className="text-[#786A91] dark:text-[#A99CC2] hover:underline"
                  >
                    Ẩn tất cả
                  </button>
                </div>
              )}
            </div>

            {collectionTab === "manage" ? (
              <div className="mt-4 space-y-2.5">
                {ownedInstances.map((item) => (
                  <div
                    key={item.uid}
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-3 transition-colors ${
                      item.isHidden
                        ? "bg-[#F6F3FA]/70 dark:bg-[#1B1628]/70 border-[#E4DBF2] dark:border-[#322947] opacity-80"
                        : "bg-[#F4FBFF] dark:bg-[#1A293D] border-[#BCE3F7] dark:border-[#345478]"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <SeaCreatureSvg
                        species={item.species}
                        className={`w-12 h-12 shrink-0 ${item.isHidden ? "grayscale opacity-65" : ""}`}
                      />
                      <div className="min-w-0">
                        <p className="font-display text-xs font-extrabold text-[#2D233E] dark:text-[#F1ECF9] truncate">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-[#61547A] dark:text-[#B5A9CC]">
                          {item.rarityLabel} · Đã cho ăn {item.fedCount} lần ·{" "}
                          {item.isHidden ? "Đang ẩn" : "Đang bơi trong bể"}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        sfx.playTap();
                        onToggleHideFish(item.uid);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold shrink-0 transition-colors ${
                        item.isHidden
                          ? "bg-[#368EC2] hover:bg-[#2A78A8] text-white"
                          : "bg-[#EDE7F8] dark:bg-[#312647] hover:bg-[#E1D7F4] dark:hover:bg-[#3E3059] text-[#5B4695] dark:text-[#DFD5F5]"
                      }`}
                    >
                      {item.isHidden ? (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>Thêm vào bể</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5" />
                          <span>Ẩn</span>
                        </>
                      )}
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {SEA_CREATURES.map((sp) => {
                  const matching = ownedInstances.filter((item) => item.species === sp.id);
                  const count = matching.length;
                  const visibleOfSpecies = matching.filter((item) => !item.isHidden).length;
                  const unlocked = count > 0;
                  return (
                    <div
                      key={sp.id}
                      className={`rounded-2xl border p-3.5 text-center flex flex-col items-center transition-colors ${
                        unlocked
                          ? "bg-[#F4FBFF] dark:bg-[#1A293D] border-[#BCE3F7] dark:border-[#345478]"
                          : "bg-[#F6F3FA]/65 dark:bg-[#1B1628]/65 border-[#E4DBF2] dark:border-[#322947] opacity-60"
                      }`}
                    >
                      <SeaCreatureSvg
                        species={sp.id}
                        className={`w-16 h-16 ${unlocked ? "" : "grayscale opacity-60"}`}
                      />
                      <p className="mt-1.5 font-display text-xs font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
                        {sp.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#61547A] dark:text-[#B5A9CC] leading-snug">
                        {unlocked ? sp.fact : "Lên cấp để có cơ hội mở khóa"}
                      </p>
                      {unlocked && (
                        <span className="mt-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#E1F3FC] dark:bg-[#244263] text-[#2B7BA8] dark:text-[#8CD6FA]">
                          Sở hữu: {count} (hiện {visibleOfSpecies})
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
