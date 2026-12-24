import { Castle, Droplets, Fish, Flower2, Gift, Pause, Play, RotateCcw, ShieldAlert, Sparkles, Target } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import skyCloudsBg from "../assets/images/scenic_sky_clouds_1798100078351.jpg";
import {
  ANIMAL_FACTS,
  BOUQUET_CATALOG,
  type BouquetMeta,
  FLOWER_SPECIES,
  WORRY_BUBBLE_LABELS,
  loadSeenAnimalFacts,
  pickRandomBouquet,
  pickUniqueAnimalFact,
  resetSeenAnimalFacts,
} from "../data/wellnessData";
import type { CollectedBouquet, FlowerSpeciesId, GardenPlot, SeaCreatureId } from "../types";
import { AquariumView } from "./AquariumView";
import { BouquetSvg } from "./BouquetSvg";
import { CardCornerDecor } from "./CardCornerDecor";
import { GardenFlowerSvg } from "./GardenFlowerSvg";
import { type FireworkMode, SparkleFireworks } from "./SparkleFireworks";
import { sfx } from "../utils/sfx";
import {
  type AmbientCloud,
  type BossEntity,
  type BulletEntity,
  type Butterfly,
  type CloudEntity,
  type FloatingText,
  type MeadowFlower,
  type PopRing,
  type SparkParticle,
  createAmbientClouds,
  createBossEntity,
  createButterflies,
  createMeadowFlowers,
  drawCastleShooterScene,
  getCastleLevel,
  getCastleTitle,
} from "./castleShooterScene";

export type GameMode = "shooter" | "garden" | "aquarium";

interface MiniGamesViewProps {
  isDark: boolean;
  gardenPlots: GardenPlot[];
  bloomedTotal: number;
  bouquets: CollectedBouquet[];
  aquariumCreatures: SeaCreatureId[];
  aquariumFeeds: number;
  aquariumGrowth: Record<string, number>;
  hiddenAquariumUids: string[];
  levelInfo: {
    level: number;
    title: string;
    currentExp: number;
    nextExp: number;
    remainingExp: number;
    percent: number;
  };
  requestedMode?: { mode: GameMode; nonce: number } | null;
  onUpdateGarden: (
    plots: GardenPlot[],
    bloomedDelta: number,
    expDelta: number,
    newBouquet?: CollectedBouquet
  ) => void;
  onEarnShooterExp: (amount: number) => void;
  onFeedFish: (expDelta: number, pelletsEaten: number, fishUid?: string) => void;
  onToggleHideFish: (uid: string) => void;
  onSetAllHiddenUids: (uids: string[]) => void;
  onOpenLevel: () => void;
  pendingAquariumGiftsCount?: number;
  onModeChange?: (mode: GameMode) => void;
}

const WORRY_CLOUD_STYLES = [
  { tint: "#E9DDFA", strokeTint: "#9E82D9" },
  { tint: "#FCDDE9", strokeTint: "#DF84A8" },
  { tint: "#FCECD0", strokeTint: "#E0AE5E" },
  { tint: "#DDD9F7", strokeTint: "#8879D6" },
];
const SPARK_COLORS = ["#FFE066", "#FF8FB1", "#8BD3FF", "#8AE6A2", "#BFA4F2"];
const UPGRADE_INTERVAL = 15;
const FIRST_BOSS_SCORE = 30;
const BOSS_SCORE_GAP = 50;
const BOUQUET_MILESTONE = 10;

export function MiniGamesView({
  isDark,
  gardenPlots,
  bloomedTotal,
  bouquets,
  aquariumCreatures,
  aquariumFeeds,
  aquariumGrowth,
  hiddenAquariumUids,
  levelInfo,
  requestedMode,
  onUpdateGarden,
  onEarnShooterExp,
  onFeedFish,
  onToggleHideFish,
  onSetAllHiddenUids,
  onOpenLevel,
  pendingAquariumGiftsCount = 0,
  onModeChange,
}: MiniGamesViewProps) {
  const [mode, setMode] = useState<GameMode>("shooter");

  useEffect(() => {
    if (requestedMode?.mode) {
      setMode(requestedMode.mode);
    }
  }, [requestedMode]);

  useEffect(() => {
    onModeChange?.(mode);
  }, [mode, onModeChange]);

  // --- Shooter state ---
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [poppedCount, setPoppedCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [castleLevel, setCastleLevel] = useState(1);
  const [activeBossName, setActiveBossName] = useState<string | null>(null);
  const [bossesDefeated, setBossesDefeated] = useState(0);
  const [rewardHint, setRewardHint] = useState("");

  const stateRef = useRef<{
    clouds: CloudEntity[];
    boss: BossEntity | null;
    nextBossScore: number;
    bossWave: number;
    bossesDefeated: number;
    bullets: BulletEntity[];
    sparks: SparkParticle[];
    popRings: PopRing[];
    floatingTexts: FloatingText[];
    ambientClouds: AmbientCloud[];
    flowers: MeadowFlower[];
    butterflies: Butterfly[];
    launcherX: number;
    nextId: number;
    spawnTimer: number;
    lastTime: number;
    elapsedSec: number;
    score: number;
    castleLevel: number;
    upgradeTimer: number;
    popped: number;
    combo: number;
  }>({
    clouds: [],
    boss: null,
    nextBossScore: FIRST_BOSS_SCORE,
    bossWave: 1,
    bossesDefeated: 0,
    bullets: [],
    sparks: [],
    popRings: [],
    floatingTexts: [],
    ambientClouds: createAmbientClouds(),
    flowers: createMeadowFlowers(),
    butterflies: createButterflies(),
    launcherX: 320,
    nextId: 1,
    spawnTimer: 0,
    lastTime: 0,
    elapsedSec: 0,
    score: 0,
    castleLevel: 1,
    upgradeTimer: 0,
    popped: 0,
    combo: 0,
  });

  // --- Garden state ---
  const [selectedSpecies, setSelectedSpecies] = useState<FlowerSpeciesId>("lavender");
  const [gardenFeedback, setGardenFeedback] = useState("");
  const [seenFactsCount, setSeenFactsCount] = useState<number>(() => loadSeenAnimalFacts().length);
  const [rewardBouquet, setRewardBouquet] = useState<{
    meta: BouquetMeta;
    milestone: number;
  } | null>(null);
  const [showBouquetCollection, setShowBouquetCollection] = useState(false);
  const [harvestedFact, setHarvestedFact] = useState<{
    flowerName: string;
    species: FlowerSpeciesId | null;
    fact: string | null;
    index: number;
    total: number;
    exhausted: boolean;
  } | null>(null);
  const [fireworkKey, setFireworkKey] = useState(0);
  const [fireworkMode, setFireworkMode] = useState<FireworkMode>("sparkle");

  const triggerFireworks = useCallback((modeType: FireworkMode) => {
    setFireworkMode(modeType);
    setFireworkKey((k) => k + 1);
  }, []);

  const spawnCloud = useCallback((width: number, fromBoss?: { x: number; y: number }) => {
    const label =
      WORRY_BUBBLE_LABELS[Math.floor(Math.random() * WORRY_BUBBLE_LABELS.length)];
    const style = WORRY_CLOUD_STYLES[Math.floor(Math.random() * WORRY_CLOUD_STYLES.length)];
    const isMini = Boolean(fromBoss);
    const radius = isMini ? 24 : 30 + Math.random() * 10;
    const x = fromBoss
      ? Math.max(radius + 16, Math.min(width - radius - 16, fromBoss.x + (Math.random() - 0.5) * 40))
      : radius + 16 + Math.random() * Math.max(80, width - (radius + 16) * 2);
    stateRef.current.clouds.push({
      id: stateRef.current.nextId++,
      x,
      y: fromBoss ? fromBoss.y + 34 : -radius,
      radius,
      speed: isMini ? 36 + Math.random() * 12 : 26 + Math.random() * 20,
      label,
      tint: style.tint,
      strokeTint: style.strokeTint,
      driftPhase: Math.random() * Math.PI * 2,
      isMini,
    });
  }, []);

  const resetShooter = useCallback(() => {
    const s = stateRef.current;
    s.clouds = [];
    s.boss = null;
    s.nextBossScore = FIRST_BOSS_SCORE;
    s.bossWave = 1;
    s.bossesDefeated = 0;
    s.bullets = [];
    s.sparks = [];
    s.popRings = [];
    s.floatingTexts = [];
    s.launcherX = 320;
    s.nextId = 1;
    s.spawnTimer = 0.4;
    s.lastTime = 0;
    s.score = 0;
    s.castleLevel = 1;
    s.upgradeTimer = 0;
    s.popped = 0;
    s.combo = 0;
    setScore(0);
    setCastleLevel(1);
    setActiveBossName(null);
    setBossesDefeated(0);
    setPoppedCount(0);
    setCombo(0);
    setRewardHint("");
  }, []);

  useEffect(() => {
    if (mode !== "shooter") return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;

    const triggerCastleUpgradeCheck = (w: number, h: number) => {
      const s = stateRef.current;
      const prevLevel = s.castleLevel;
      const nextLevel = getCastleLevel(s.score);
      if (nextLevel > prevLevel) {
        s.castleLevel = nextLevel;
        s.upgradeTimer = 1.0;
        sfx.playCastleUpgrade();
        setCastleLevel(nextLevel);
        setRewardHint(
          `Lâu đài đã nâng cấp lên Cấp ${nextLevel} (${getCastleTitle(nextLevel)})!`
        );

        const castleCenterX = w / 2;
        const castleBurstY = h - 118;
        for (let k = 0; k < 28; k += 1) {
          const ang = -Math.PI * (0.1 + Math.random() * 0.8);
          const spd = 90 + Math.random() * 140;
          const life = 0.95 + Math.random() * 0.55;
          s.sparks.push({
            x: castleCenterX + (Math.random() - 0.5) * 70,
            y: castleBurstY + (Math.random() - 0.5) * 30,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 30,
            life,
            maxLife: life,
            color: SPARK_COLORS[k % SPARK_COLORS.length],
            size: 4.8 + Math.random() * 3.4,
            gravity: 165,
            shape: k % 2 === 0 ? "star" : "petal",
            rotation: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 10,
          });
        }

        s.floatingTexts.push({
          x: castleCenterX,
          y: Math.max(76, h - 200),
          vy: -28,
          life: 1.7,
          maxLife: 1.7,
          text: `Lâu đài Cấp ${nextLevel}!`,
          color: "#D97706",
          size: 20,
          isBold: true,
        });
        return true;
      }
      return false;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(280, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (stateRef.current.launcherX > rect.width - 24) {
        stateRef.current.launcherX = rect.width / 2;
      }
    };

    resize();
    window.addEventListener("resize", resize);

    const renderFrame = (time: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      const s = stateRef.current;
      const dt = s.lastTime ? Math.min(0.05, (time - s.lastTime) / 1000) : 0.016;
      s.lastTime = time;
      s.elapsedSec += dt;

      if (s.upgradeTimer > 0) {
        s.upgradeTimer = Math.max(0, s.upgradeTimer - dt * 0.9);
      }

      if (isPlaying) {
        // Spawn Storm Cloud Boss when reaching score threshold!
        if (!s.boss && s.score >= s.nextBossScore) {
          s.boss = createBossEntity(s.bossWave, w);
          setActiveBossName(s.boss.name);
          setRewardHint(`Boss ${s.boss.name} xuất hiện! Bắn tan để nhận +30 điểm và nâng cấp lâu đài!`);
          s.floatingTexts.push({
            x: w / 2,
            y: 118,
            vy: -20,
            life: 1.8,
            maxLife: 1.8,
            text: `Boss xuất hiện: ${s.boss.name}!`,
            color: "#7C3AED",
            size: 18,
            isBold: true,
          });
        }

        // Regular cloud spawns (slightly fewer while boss is active)
        s.spawnTimer -= dt;
        const maxClouds = s.boss ? 4 : 7;
        if (s.spawnTimer <= 0 && s.clouds.length < maxClouds) {
          spawnCloud(w);
          s.spawnTimer = s.boss ? 2.1 : 1.3;
        }

        // Update Boss movement & minion puffs
        if (s.boss) {
          const boss = s.boss;
          if (boss.y < boss.targetY) {
            boss.y = Math.min(boss.targetY, boss.y + 92 * dt);
          } else {
            boss.x += boss.vx * dt;
            const margin = boss.radius + 36;
            if (boss.x < margin) {
              boss.x = margin;
              boss.vx = Math.abs(boss.vx);
            } else if (boss.x > w - margin) {
              boss.x = w - margin;
              boss.vx = -Math.abs(boss.vx);
            }
          }

          if (boss.hitFlash > 0) {
            boss.hitFlash = Math.max(0, boss.hitFlash - dt * 3.8);
          }

          boss.dropTimer -= dt;
          if (boss.dropTimer <= 0 && boss.y >= boss.targetY - 2 && s.clouds.length < 6) {
            spawnCloud(w, { x: boss.x, y: boss.y });
            boss.dropTimer = Math.max(1.7, 2.7 - boss.wave * 0.15);
          }
        }

        // Update bullets
        for (let i = s.bullets.length - 1; i >= 0; i -= 1) {
          const b = s.bullets[i];
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.angle += dt * 7;
          if (b.y < -20 || b.x < -20 || b.x > w + 20) {
            s.bullets.splice(i, 1);
            continue;
          }

          // Check bullet hit against Boss first!
          if (s.boss) {
            const dx = b.x - s.boss.x;
            const dy = b.y - s.boss.y;
            if (dx * dx + dy * dy <= (s.boss.radius + 10) * (s.boss.radius + 10)) {
              s.bullets.splice(i, 1);
              s.boss.hp -= 1;
              s.boss.hitFlash = 1.0;
              sfx.playBossHit();

              s.popRings.push({
                x: b.x,
                y: b.y,
                radius: 8,
                maxRadius: 34,
                life: 0.28,
                maxLife: 0.28,
                color: "#FFE066",
              });

              for (let p = 0; p < 6; p += 1) {
                const ang = Math.random() * Math.PI * 2;
                const spd = 50 + Math.random() * 80;
                s.sparks.push({
                  x: b.x,
                  y: b.y,
                  vx: Math.cos(ang) * spd,
                  vy: Math.sin(ang) * spd - 20,
                  life: 0.45,
                  maxLife: 0.45,
                  color: p % 2 === 0 ? "#FFE066" : "#FFFFFF",
                  size: 3.4 + Math.random() * 2,
                  gravity: 100,
                  shape: "star",
                  rotation: Math.random() * Math.PI * 2,
                  vRot: (Math.random() - 0.5) * 9,
                });
              }

              if (s.boss.hp <= 0) {
                const bx = s.boss.x;
                const by = s.boss.y;
                const defeatedName = s.boss.name;
                s.boss = null;
                sfx.playBossDefeat();
                s.bossWave += 1;
                s.bossesDefeated += 1;
                s.nextBossScore = s.score + 30 + BOSS_SCORE_GAP;
                s.score += 30;
                s.popped += 1;
                s.combo += 1;

                setScore(s.score);
                setPoppedCount(s.popped);
                setCombo(s.combo);
                setBossesDefeated(s.bossesDefeated);
                setActiveBossName(null);
                onEarnShooterExp(20);

                // Huge celebratory explosion!
                s.popRings.push({
                  x: bx,
                  y: by,
                  radius: 26,
                  maxRadius: 130,
                  life: 0.6,
                  maxLife: 0.6,
                  color: "#FFD147",
                });
                for (let k = 0; k < 34; k += 1) {
                  const ang = (Math.PI * 2 * k) / 34 + Math.random() * 0.2;
                  const spd = 85 + Math.random() * 155;
                  const life = 0.85 + Math.random() * 0.5;
                  s.sparks.push({
                    x: bx,
                    y: by,
                    vx: Math.cos(ang) * spd,
                    vy: Math.sin(ang) * spd - 20,
                    life,
                    maxLife: life,
                    color: SPARK_COLORS[k % SPARK_COLORS.length],
                    size: 5 + Math.random() * 3.5,
                    gravity: 130,
                    shape: k % 2 === 0 ? "star" : "petal",
                    rotation: Math.random() * Math.PI * 2,
                    vRot: (Math.random() - 0.5) * 11,
                  });
                }

                s.floatingTexts.push({
                  x: bx,
                  y: by,
                  vy: -34,
                  life: 1.8,
                  maxLife: 1.8,
                  text: "Hạ gục Boss! +30 điểm",
                  color: "#D97706",
                  size: 20,
                  isBold: true,
                });

                const upgraded = triggerCastleUpgradeCheck(w, h);
                if (!upgraded) {
                  setRewardHint(`Tuyệt vời! Bạn đã hạ gục ${defeatedName} (+30 điểm & +20 bình yên)!`);
                }
              }
            }
          }
        }

        // Update worry clouds & collisions
        for (let ci = s.clouds.length - 1; ci >= 0; ci -= 1) {
          const c = s.clouds[ci];
          c.y += c.speed * dt;
          c.driftPhase += dt * 1.4;
          c.x += Math.sin(c.driftPhase) * 14 * dt;

          let hit = false;
          for (let bi = s.bullets.length - 1; bi >= 0; bi -= 1) {
            const b = s.bullets[bi];
            const dx = b.x - c.x;
            const dy = b.y - c.y;
            if (dx * dx + dy * dy <= (c.radius + 11) * (c.radius + 11)) {
              s.bullets.splice(bi, 1);
              hit = true;
              break;
            }
          }

          if (hit) {
            s.popRings.push({
              x: c.x,
              y: c.y,
              radius: c.radius * 0.65,
              maxRadius: c.radius * 1.9,
              life: 0.42,
              maxLife: 0.42,
              color: "#FFE066",
            });

            for (let p = 0; p < 14; p += 1) {
              const angle = (Math.PI * 2 * p) / 14 + Math.random() * 0.25;
              const spd = 65 + Math.random() * 95;
              const maxLife = 0.65 + Math.random() * 0.25;
              s.sparks.push({
                x: c.x,
                y: c.y,
                vx: Math.cos(angle) * spd,
                vy: Math.sin(angle) * spd - 20,
                life: maxLife,
                maxLife,
                color: SPARK_COLORS[p % SPARK_COLORS.length],
                size: 4 + Math.random() * 3,
                gravity: 110,
                shape: p % 3 === 0 ? "star" : p % 3 === 1 ? "petal" : "circle",
                rotation: Math.random() * Math.PI * 2,
                vRot: (Math.random() - 0.5) * 8,
              });
            }

            s.clouds.splice(ci, 1);
            s.popped += 1;
            s.combo += 1;
            sfx.playCloudPop(s.combo);
            const points = c.isMini ? 5 : 10 + Math.min(20, (s.combo - 1) * 2);
            s.score += points;

            s.floatingTexts.push({
              x: c.x,
              y: c.y,
              vy: -42,
              life: 0.9,
              maxLife: 0.9,
              text: `+${points}`,
              color: "#5B4695",
              size: 16,
              isBold: true,
            });

            setScore(s.score);
            setPoppedCount(s.popped);
            setCombo(s.combo);

            const upgraded = triggerCastleUpgradeCheck(w, h);

            if (s.popped % 5 === 0) {
              onEarnShooterExp(10);
              if (!upgraded && !s.boss) {
                setRewardHint("Tuyệt quá! Tan biến thêm 5 đám mây (+10 điểm bình yên)");
              }
            }
            continue;
          }

          if (c.y - c.radius > h - 92) {
            s.clouds.splice(ci, 1);
            s.combo = 0;
            setCombo(0);
          }
        }
      }

      // Always update ambient particle / ring / floating text animations cleanly
      for (let i = s.sparks.length - 1; i >= 0; i -= 1) {
        const sp = s.sparks[i];
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vy += sp.gravity * dt;
        sp.rotation += sp.vRot * dt;
        sp.life -= dt;
        if (sp.life <= 0) {
          s.sparks.splice(i, 1);
        }
      }

      for (let i = s.popRings.length - 1; i >= 0; i -= 1) {
        const ring = s.popRings[i];
        ring.life -= dt;
        const progress = 1 - Math.max(0, ring.life / ring.maxLife);
        ring.radius = ring.maxRadius * (0.35 + 0.65 * progress);
        if (ring.life <= 0) {
          s.popRings.splice(i, 1);
        }
      }

      for (let i = s.floatingTexts.length - 1; i >= 0; i -= 1) {
        const ft = s.floatingTexts[i];
        ft.y += ft.vy * dt;
        ft.life -= dt;
        if (ft.life <= 0) {
          s.floatingTexts.splice(i, 1);
        }
      }

      const bounceScale =
        s.upgradeTimer > 0
          ? 1 + Math.sin(s.upgradeTimer * Math.PI * 3) * 0.14 * s.upgradeTimer
          : 1;

      drawCastleShooterScene({
        ctx,
        w,
        h,
        timeSec: s.elapsedSec,
        isDark,
        castleLevel: s.castleLevel,
        bounceScale,
        upgradeGlow: s.upgradeTimer,
        ambientClouds: s.ambientClouds,
        flowers: s.flowers,
        butterflies: s.butterflies,
        worryClouds: s.clouds,
        boss: s.boss,
        bullets: s.bullets,
        sparks: s.sparks,
        popRings: s.popRings,
        floatingTexts: s.floatingTexts,
        launcherX: s.launcherX,
      });

      animId = window.requestAnimationFrame(renderFrame);
    };

    animId = window.requestAnimationFrame(renderFrame);
    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [mode, isPlaying, isDark, spawnCloud, onEarnShooterExp]);

  const fireToward = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (!isPlaying) {
      setIsPlaying(true);
    }
    const rect = canvas.getBoundingClientRect();
    const targetX = clientX - rect.left;
    const targetY = clientY - rect.top;
    const lx = Math.max(28, Math.min(rect.width - 28, targetX));
    stateRef.current.launcherX = lx;

    const startX = lx;
    const startY = rect.height - 34;
    const dx = targetX - startX;
    const dy = Math.min(-40, targetY - startY);
    const len = Math.hypot(dx, dy) || 1;
    const speed = 470;

    stateRef.current.bullets.push({
      x: startX,
      y: startY,
      vx: (dx / len) * speed,
      vy: (dy / len) * speed,
      angle: Math.random() * Math.PI * 2,
    });
    sfx.playShoot();
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    stateRef.current.launcherX = e.clientX - rect.left;
  };

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    fireToward(e.clientX, e.clientY);
  };

  // --- Garden handler ---
  const handlePlotClick = (plotId: number) => {
    const next = gardenPlots.map((plot) => ({ ...plot }));
    const target = next.find((p) => p.id === plotId);
    if (!target) return;

    if (target.stage === 0) {
      target.species = selectedSpecies;
      target.stage = 1;
      sfx.playSeed();
      const meta = FLOWER_SPECIES.find((f) => f.id === selectedSpecies);
      setGardenFeedback(`Đã gieo hạt ${meta?.name ?? "hoa nhỏ"}. Chạm thêm để tưới nước nhé!`);
      onUpdateGarden(next, 0, 2);
      return;
    }

    if (target.stage === 1) {
      target.stage = 2;
      sfx.playWater();
      setGardenFeedback("Nụ hoa đã nhú lên rồi, chạm thêm một lần nữa để nở rộ!");
      onUpdateGarden(next, 0, 3);
      return;
    }

    if (target.stage === 2) {
      target.stage = 3;
      const meta = FLOWER_SPECIES.find((f) => f.id === target.species);
      const nextBloomedTotal = bloomedTotal + 1;

      if (nextBloomedTotal > 0 && nextBloomedTotal % BOUQUET_MILESTONE === 0) {
        const pickedBouquet = pickRandomBouquet();
        const now = new Date();
        const dd = String(now.getDate()).padStart(2, "0");
        const mm = String(now.getMonth() + 1).padStart(2, "0");
        const yyyy = now.getFullYear();
        const newCollected: CollectedBouquet = {
          id: `bq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          bouquetId: pickedBouquet.id,
          milestone: nextBloomedTotal,
          receivedAtLabel: `${dd}/${mm}/${yyyy}`,
        };

        sfx.playBouquet();
        sfx.playSparkle();
        sfx.playLongCheer(5);
        triggerFireworks("celebration");
        setRewardBouquet({ meta: pickedBouquet, milestone: nextBloomedTotal });
        setGardenFeedback(
          `Chúc mừng cột mốc ${nextBloomedTotal} bông hoa! Bạn nhận được ${pickedBouquet.name} (+35 điểm bình yên)!`
        );
        onUpdateGarden(next, 1, 35, newCollected);
        return;
      }

      sfx.playBloom();
      sfx.playSparkle();
      sfx.playCheer(false);
      triggerFireworks("sparkle");
      const remaining = BOUQUET_MILESTONE - (nextBloomedTotal % BOUQUET_MILESTONE);
      setGardenFeedback(
        `Hoa ${meta?.name ?? ""} đã nở rộ! (${meta?.blessing}) · Còn ${remaining} bông nữa để nhận bó hoa bất kì · +10 điểm bình yên`
      );
      onUpdateGarden(next, 1, 10);
      return;
    }

    // Stage 3 -> harvest flower & show a strictly non-repeating animal fact!
    sfx.playHarvest();
    sfx.playSparkle();
    triggerFireworks("sparkle");
    const harvestedMeta = FLOWER_SPECIES.find((f) => f.id === target.species);
    const picked = pickUniqueAnimalFact();
    setSeenFactsCount(picked.index);

    const harvestedSpecies = target.species;
    target.species = null;
    target.stage = 0;

    setHarvestedFact({
      flowerName: harvestedMeta?.name ?? "Hoa xinh",
      species: harvestedSpecies,
      fact: picked.fact,
      index: picked.index,
      total: picked.total,
      exhausted: picked.exhausted,
    });

    setGardenFeedback(
      picked.exhausted
        ? `Đã hái một bông ${harvestedMeta?.name ?? "hoa"}! Bạn đã mở khóa hết ${picked.total} fact động vật rồi.`
        : `Đã hái một bông ${harvestedMeta?.name ?? "hoa"} và mở khóa fact #${picked.index}/${picked.total}!`
    );
    onUpdateGarden(next, 0, 5);
  };

  const handleRestartFactCollection = () => {
    resetSeenAnimalFacts();
    const picked = pickUniqueAnimalFact();
    setSeenFactsCount(picked.index);
    setHarvestedFact((prev) =>
      prev
        ? {
            ...prev,
            fact: picked.fact,
            index: picked.index,
            total: picked.total,
            exhausted: false,
          }
        : null
    );
  };

  return (
    <div className="relative w-full min-h-[calc(100vh-120px)] overflow-hidden">
      {/* Light mode: scenic watercolor sky + drifting fluffy clouds */}
      <div aria-hidden="true" className="block dark:hidden pointer-events-none select-none absolute inset-0 overflow-hidden">
        <img
          src={skyCloudsBg}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#E5F4FD]/30 via-[#F2F7FD]/45 to-[#F6F3FA]/85" />

        <svg
          viewBox="0 0 180 76"
          className="absolute top-[5%] left-0 w-44 opacity-85 drop-shadow-[0_4px_12px_rgba(120,165,215,0.2)]"
          style={{ animation: "drift-cloud-slow 46s linear -8s infinite" }}
        >
          <ellipse cx="90" cy="54" rx="68" ry="15" fill="#DCEFF9" />
          <circle cx="54" cy="42" r="22" fill="#FFFFFF" />
          <circle cx="88" cy="30" r="28" fill="#FFFFFF" />
          <circle cx="122" cy="42" r="21" fill="#FFFFFF" />
          <rect x="48" y="38" width="80" height="22" rx="10" fill="#FFFFFF" />
        </svg>

        <svg
          viewBox="0 0 180 76"
          className="absolute top-[18%] left-0 w-36 opacity-75 drop-shadow-[0_4px_10px_rgba(120,165,215,0.18)]"
          style={{ animation: "drift-cloud-slow 58s linear -31s infinite" }}
        >
          <ellipse cx="90" cy="54" rx="64" ry="14" fill="#E1F2FC" />
          <circle cx="58" cy="43" r="20" fill="#FFFFFF" />
          <circle cx="90" cy="32" r="25" fill="#FFFFFF" />
          <circle cx="120" cy="44" r="19" fill="#FFFFFF" />
          <rect x="52" y="40" width="74" height="19" rx="9" fill="#FFFFFF" />
        </svg>

        <svg
          viewBox="0 0 180 76"
          className="absolute top-[52%] left-0 w-48 opacity-70 drop-shadow-[0_4px_12px_rgba(120,165,215,0.15)]"
          style={{ animation: "drift-cloud-slow 64s linear -18s infinite" }}
        >
          <ellipse cx="90" cy="54" rx="68" ry="15" fill="#E2F2FB" />
          <circle cx="52" cy="44" r="21" fill="#FFFFFF" />
          <circle cx="86" cy="30" r="27" fill="#FFFFFF" />
          <circle cx="124" cy="42" r="22" fill="#FFFFFF" />
          <rect x="48" y="39" width="82" height="21" rx="10" fill="#FFFFFF" />
        </svg>

        <svg
          viewBox="0 0 180 76"
          className="absolute bottom-[10%] left-0 w-40 opacity-75 drop-shadow-[0_4px_10px_rgba(120,165,215,0.16)]"
          style={{ animation: "drift-cloud-slow 52s linear -40s infinite" }}
        >
          <ellipse cx="90" cy="54" rx="64" ry="14" fill="#DFEFFA" />
          <circle cx="58" cy="44" r="19" fill="#FFFFFF" />
          <circle cx="90" cy="31" r="25" fill="#FFFFFF" />
          <circle cx="120" cy="43" r="20" fill="#FFFFFF" />
          <rect x="54" y="40" width="72" height="19" rx="9" fill="#FFFFFF" />
        </svg>
      </div>

      <div className="relative z-10 max-w-[1160px] mx-auto px-4 md:px-6 pt-6 pb-24 sm:pb-12 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
            Góc trò chơi thư giãn
          </h1>
          <p className="mt-1 text-sm text-[#61547A] dark:text-[#BEB3D4]">
            Bắn tan mây mệt mỏi, chăm vườn hoa ngoài trời hoặc cho các bạn biển ăn trong thuỷ cung.
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFEAF7]/90 dark:bg-[#241D33] backdrop-blur-sm rounded-full border border-[#E4DBF2] dark:border-[#3A2F50] self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setMode("shooter")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap ${
              mode === "shooter"
                ? "bg-white dark:bg-[#3A2E57] text-[#5B4695] dark:text-[#EFEAF9] shadow-sm"
                : "text-[#61547A] dark:text-[#B5A9CC] hover:text-[#2D233E] dark:hover:text-[#F1ECF9]"
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            Bắn tan mệt mỏi
          </button>
          <button
            type="button"
            onClick={() => setMode("garden")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap ${
              mode === "garden"
                ? "bg-white dark:bg-[#3A2E57] text-[#5B4695] dark:text-[#EFEAF9] shadow-sm"
                : "text-[#61547A] dark:text-[#B5A9CC] hover:text-[#2D233E] dark:hover:text-[#F1ECF9]"
            }`}
          >
            <Flower2 className="w-3.5 h-3.5" />
            Vườn hoa vui vẻ
          </button>
          <button
            type="button"
            onClick={() => setMode("aquarium")}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-full transition-all whitespace-nowrap ${
              mode === "aquarium"
                ? "bg-white dark:bg-[#3A2E57] text-[#2B7BA8] dark:text-[#8CD6FA] shadow-sm"
                : "text-[#61547A] dark:text-[#B5A9CC] hover:text-[#2D233E] dark:hover:text-[#F1ECF9]"
            }`}
          >
            <Fish className="w-3.5 h-3.5" />
            <span>Thuỷ cung</span>
            {pendingAquariumGiftsCount > 0 && (
              <span className="ml-0.5 px-1.5 py-0.5 text-[10px] font-extrabold leading-none rounded-full bg-[#FBBF24] text-[#2D233E] tabular-nums">
                +{pendingAquariumGiftsCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {mode === "shooter" ? (
        <div className="relative overflow-hidden rounded-[28px] bg-white/92 dark:bg-[#231C31] backdrop-blur-sm border border-[#E4DBF2] dark:border-[#3A2F50] soft-card p-5 md:p-6 space-y-4">
          <CardCornerDecor variant="game" />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4 md:gap-5 text-sm">
              <div>
                <span className="text-xs text-[#786A91] dark:text-[#9E91B8] block">Điểm xả stress</span>
                <span className="font-display text-2xl font-extrabold text-[#5B4695] dark:text-[#C5B2F0] tabular-nums">
                  {score}
                </span>
              </div>
              <div>
                <span className="text-xs text-[#786A91] dark:text-[#9E91B8] block">Đám mây đã tan</span>
                <span className="font-display text-2xl font-extrabold text-[#276652] dark:text-[#7AD1B3] tabular-nums">
                  {poppedCount}
                </span>
              </div>
              <div>
                <span className="text-xs text-[#786A91] dark:text-[#9E91B8] block">Chuỗi liên tiếp</span>
                <span className="font-display text-2xl font-extrabold text-[#6D58A8] dark:text-[#B9A4EB] tabular-nums">
                  x{combo}
                </span>
              </div>
              <div className="pl-3 sm:pl-4 border-l border-[#E4DBF2] dark:border-[#3A2F50]">
                <span className="inline-flex items-center gap-1 text-xs text-[#786A91] dark:text-[#9E91B8]">
                  <Castle className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FBBF24]" />
                  Lâu đài
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-2xl font-extrabold text-[#B45309] dark:text-[#FCD34D] tabular-nums">
                    Cấp {castleLevel}
                  </span>
                  <span className="text-xs font-semibold text-[#61547A] dark:text-[#C8BBE0]">
                    {getCastleTitle(castleLevel)}
                  </span>
                </div>
              </div>
              {(bossesDefeated > 0 || activeBossName) && (
                <div className="pl-3 sm:pl-4 border-l border-[#E4DBF2] dark:border-[#3A2F50]">
                  <span className="inline-flex items-center gap-1 text-xs text-[#786A91] dark:text-[#9E91B8]">
                    <ShieldAlert className="w-3.5 h-3.5 text-[#C026D3] dark:text-[#E879F9]" />
                    Boss đã hạ
                  </span>
                  <span className="font-display text-2xl font-extrabold text-[#86198F] dark:text-[#F0ABFC] tabular-nums">
                    {bossesDefeated}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-[#6D58A8] rounded-full hover:bg-[#5B4695] soft-btn transition-all"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isPlaying ? "Tạm dừng" : "Bắt đầu chơi"}
              </button>
              <button
                type="button"
                onClick={resetShooter}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#61547A] dark:text-[#CEC3E3] bg-[#EFEAF7] dark:bg-[#2F2544] rounded-full hover:bg-[#E4DBF2] dark:hover:bg-[#3C3057] transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Chơi lại
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#61547A] dark:text-[#BEB3D4]">
              <span>Tiến độ nâng cấp lâu đài (mỗi {UPGRADE_INTERVAL} điểm)</span>
              <div className="flex items-center gap-3">
                {activeBossName && (
                  <span className="font-bold text-[#9333EA] dark:text-[#D8B4FE]">
                    Đang chiến đấu: {activeBossName}
                  </span>
                )}
                <span className="tabular-nums text-[#B45309] dark:text-[#FCD34D]">
                  {score % UPGRADE_INTERVAL}/{UPGRADE_INTERVAL} điểm → Cấp {castleLevel + 1}
                </span>
              </div>
            </div>
            <div className="h-2 w-full rounded-full bg-[#EFEAF7] dark:bg-[#2F2544] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#65C466] via-[#F5C242] to-[#F28FA4] transition-all duration-300"
                style={{ width: `${((score % UPGRADE_INTERVAL) / UPGRADE_INTERVAL) * 100}%` }}
              />
            </div>
          </div>

          <div className="relative rounded-[24px] overflow-hidden border border-[#CDE6F5] dark:border-[#495C8A] bg-[#8DD9FC] dark:bg-[#2A3E73]">
            <canvas
              ref={canvasRef}
              onPointerMove={handleCanvasPointerMove}
              onPointerDown={handleCanvasPointerDown}
              className="w-full h-[380px] md:h-[440px] block cursor-crosshair touch-none"
            />
            {!isPlaying && poppedCount === 0 && (
              <div className="pointer-events-none absolute inset-x-0 top-0 bottom-[130px] flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-white/35 via-white/15 to-transparent dark:from-[#23325E]/40 dark:via-[#23325E]/20 dark:to-transparent">
                <p className="font-display text-xl md:text-2xl font-extrabold text-[#2D233E] dark:text-white drop-shadow-[0_1px_4px_rgba(255,255,255,0.9)] dark:drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
                  Chạm vào bầu trời để bắn tan đám mây mệt mỏi
                </p>
                <p className="mt-1.5 text-xs md:text-sm font-medium text-[#3C3057] dark:text-[#EEF2FF] max-w-md drop-shadow-[0_1px_3px_rgba(255,255,255,0.85)] dark:drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
                  Mỗi 15 điểm nâng cấp lâu đài · Đạt 30 điểm sẽ gặp Boss Mây Giông (+30 điểm khi hạ gục)!
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#61547A] dark:text-[#BEB3D4]">
            <span>Mẹo: Bắn liên tiếp vào Boss Mây Giông để xua tan nó nhanh hơn và nhận thưởng lớn.</span>
            {rewardHint && (
              <span className="font-bold text-[#276652] dark:text-[#7AD1B3]">{rewardHint}</span>
            )}
          </div>
        </div>
      ) : mode === "garden" ? (
        <div className="relative overflow-hidden rounded-[28px] bg-white/92 dark:bg-[#231C31] backdrop-blur-sm border border-[#E4DBF2] dark:border-[#3A2F50] soft-card p-5 md:p-6 space-y-5">
          <CardCornerDecor variant="meadow" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-[#2D233E] dark:text-[#F1ECF9]">
                Chọn giống hoa muốn gieo trồng
              </h2>
              <p className="text-xs text-[#61547A] dark:text-[#BEB3D4] tabular-nums">
                Đã nở: <strong className="text-[#276652] dark:text-[#7AD1B3]">{bloomedTotal} bông</strong>
                <span aria-hidden="true" className="mx-1.5">·</span>
                Fact động vật đã sưu tầm:{" "}
                <strong className="text-[#5B4695] dark:text-[#C5B2F0]">
                  {seenFactsCount}/{ANIMAL_FACTS.length}
                </strong>
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {FLOWER_SPECIES.map((sp) => {
                const active = selectedSpecies === sp.id;
                return (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => setSelectedSpecies(sp.id)}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold rounded-full border transition-all ${
                      active
                        ? "bg-[#2C7A64] text-white border-[#2C7A64] shadow-sm"
                        : "bg-[#F2FAF6] dark:bg-[#1B2B27] text-[#23473B] dark:text-[#D5ECE3] border-[#CBE5DA] dark:border-[#2F4F45] hover:bg-[#E1F3EC] dark:hover:bg-[#243B35]"
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                      style={{ backgroundColor: sp.petalColor }}
                    />
                    {sp.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bouquet milestone progress bar */}
          <div className="relative z-10 rounded-2xl bg-[#F2FAF6]/90 dark:bg-[#1B2B27]/90 border border-[#CBE5DA] dark:border-[#2F4F45] px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1 min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#23473B] dark:text-[#D5ECE3]">
                  <Gift className="w-3.5 h-3.5 text-[#D96894] dark:text-[#F49BBE]" />
                  Cột mốc bó hoa bất kì (mỗi {BOUQUET_MILESTONE} bông)
                </span>
                <span className="font-semibold text-[#276652] dark:text-[#86DAB8] tabular-nums">
                  {bloomedTotal % BOUQUET_MILESTONE}/{BOUQUET_MILESTONE} bông
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#DCEFE6] dark:bg-[#253D36] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#58B362] via-[#F2C66D] to-[#E88EB8] transition-all duration-300"
                  style={{
                    width: `${((bloomedTotal % BOUQUET_MILESTONE) / BOUQUET_MILESTONE) * 100}%`,
                  }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowBouquetCollection(true)}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-full bg-white dark:bg-[#253C35] text-[#276652] dark:text-[#D5ECE3] border border-[#BFE0D2] dark:border-[#3A5E52] hover:bg-[#E4F4ED] dark:hover:bg-[#2D483F] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Gift className="w-3.5 h-3.5 text-[#D96894] dark:text-[#F49BBE]" />
              Bộ sưu tập bó hoa ({bouquets.length})
            </button>
          </div>

          {/* Bright Outdoor Meadow Garden Scene: blue sky, clouds, trees, fence, lush grass */}
          <div className="relative rounded-[26px] overflow-hidden border border-[#BFE4F5] dark:border-[#3D5578] bg-gradient-to-b from-[#66C7FA] via-[#B4E7FF] to-[#E5F7FF] dark:from-[#263B6B] dark:via-[#3E5890] dark:to-[#4B7074] pt-12 pb-6 px-4 sm:px-6">
            {/* Decorative Sky Layer: Sun/Moon + Fluffy White Clouds */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-44 overflow-hidden">
              {/* Sun (light) or soft glowing moon (dark) */}
              <div className="absolute top-4 left-6 sm:left-10 w-14 h-14 rounded-full bg-[#FFF08A] dark:bg-[#FFF2BD] shadow-[0_0_40px_14px_rgba(255,235,130,0.65)] dark:shadow-[0_0_32px_8px_rgba(255,242,189,0.45)]" />

              {/* Fluffy white clouds */}
              <svg
                viewBox="0 0 120 50"
                className="absolute top-5 left-[24%] w-24 sm:w-28 opacity-95 dark:opacity-55"
              >
                <ellipse cx="60" cy="36" rx="44" ry="12" fill={isDark ? "#9EB0D8" : "#E1F3FC"} />
                <circle cx="38" cy="28" r="16" fill={isDark ? "#CFD8F2" : "#FFFFFF"} />
                <circle cx="60" cy="20" r="20" fill={isDark ? "#CFD8F2" : "#FFFFFF"} />
                <circle cx="82" cy="28" r="15" fill={isDark ? "#CFD8F2" : "#FFFFFF"} />
                <rect x="34" y="26" width="52" height="14" rx="6" fill={isDark ? "#CFD8F2" : "#FFFFFF"} />
              </svg>

              <svg
                viewBox="0 0 120 50"
                className="absolute top-3 right-[8%] w-20 sm:w-28 opacity-95 dark:opacity-50"
              >
                <ellipse cx="60" cy="36" rx="40" ry="11" fill={isDark ? "#9EB0D8" : "#E1F3FC"} />
                <circle cx="40" cy="29" r="14" fill={isDark ? "#CFD8F2" : "#FFFFFF"} />
                <circle cx="61" cy="22" r="18" fill={isDark ? "#CFD8F2" : "#FFFFFF"} />
                <circle cx="80" cy="30" r="13" fill={isDark ? "#CFD8F2" : "#FFFFFF"} />
                <rect x="37" y="28" width="46" height="12" rx="5" fill={isDark ? "#CFD8F2" : "#FFFFFF"} />
              </svg>
            </div>

            {/* Rolling grassy hills, trees & picket fence */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 180"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 top-[76px] w-full h-32"
            >
              {/* Distant hill */}
              <path
                d="M0 120 Q220 40 480 95 Q760 25 1000 100 L1000 180 L0 180 Z"
                fill={isDark ? "#3F7D61" : "#96E088"}
              />
              {/* Main meadow hill */}
              <path
                d="M0 135 Q500 72 1000 135 L1000 180 L0 180 Z"
                fill={isDark ? "#326B52" : "#67C963"}
              />
            </svg>

            {/* Decorative left & right garden trees */}
            <svg
              aria-hidden="true"
              viewBox="0 0 90 120"
              className="pointer-events-none hidden sm:block absolute left-2 top-14 w-20 h-24"
            >
              <rect x="39" y="66" width="12" height="44" rx="4" fill={isDark ? "#6D4F3D" : "#9C6E4E"} />
              <circle cx="30" cy="58" r="20" fill={isDark ? "#31735A" : "#4DBE5A"} />
              <circle cx="60" cy="58" r="20" fill={isDark ? "#31735A" : "#4DBE5A"} />
              <circle cx="45" cy="40" r="24" fill={isDark ? "#428E6C" : "#6DD86D"} />
              <circle cx="37" cy="36" r="10" fill={isDark ? "#53A882" : "#8BE882"} />
              <circle cx="32" cy="54" r="3" fill="#FFB7CE" />
              <circle cx="58" cy="48" r="3" fill="#FFF08A" />
            </svg>

            <svg
              aria-hidden="true"
              viewBox="0 0 90 120"
              className="pointer-events-none hidden sm:block absolute right-2 top-16 w-20 h-24"
            >
              <rect x="39" y="68" width="12" height="42" rx="4" fill={isDark ? "#6D4F3D" : "#9C6E4E"} />
              <circle cx="30" cy="60" r="19" fill={isDark ? "#31735A" : "#4DBE5A"} />
              <circle cx="60" cy="60" r="19" fill={isDark ? "#31735A" : "#4DBE5A"} />
              <circle cx="45" cy="42" r="23" fill={isDark ? "#428E6C" : "#6DD86D"} />
              <circle cx="52" cy="37" r="9" fill={isDark ? "#53A882" : "#8BE882"} />
              <circle cx="42" cy="48" r="3" fill="#FFB7CE" />
              <circle cx="62" cy="56" r="2.8" fill="#FFFFFF" />
            </svg>

            {/* Cute garden fence strip behind the plots */}
            <div
              aria-hidden="true"
              className="relative z-10 mx-auto max-w-3xl mb-3 flex items-end justify-center gap-3 sm:gap-5 px-6 pt-12"
            >
              <div className="w-full h-7 flex items-end justify-between gap-2 border-b-[3px] border-[#F0E6D2] dark:border-[#9CA8B8]/55">
                {Array.from({ length: 13 }).map((_, idx) => (
                  <span
                    key={idx}
                    className="w-3 sm:w-4 h-7 rounded-t-full bg-[#FFF9ED] dark:bg-[#CFD8E6]/75 border border-[#E6D6BE] dark:border-[#8D9CB2]/60 shadow-sm"
                  />
                ))}
              </div>
            </div>

            {/* Lush Grass Garden Ground holding the 6 flower plots */}
            <div className="relative z-10 rounded-[24px] bg-gradient-to-b from-[#6ED167] via-[#5AC259] to-[#46AC4B] dark:from-[#2C624A] dark:via-[#265642] dark:to-[#1F4938] p-4 sm:p-5 shadow-inner border border-[#8AE382]/60 dark:border-[#3E7E63]/60">
              {/* Scattered tiny ambient wildflowers on the meadow floor */}
              <div aria-hidden="true" className="pointer-events-none flex justify-between px-4 -mt-2 mb-2 text-xs opacity-90">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#FFF59D] shadow-[0_0_0_2px_#FFFFFF]" />
                <span className="inline-block w-2 h-2 rounded-full bg-[#FFB7CE]" />
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#FFFFFF]" />
                <span className="inline-block w-2 h-2 rounded-full bg-[#FFE082]" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4">
                {gardenPlots.map((plot) => {
                  const speciesMeta = plot.species
                    ? FLOWER_SPECIES.find((f) => f.id === plot.species)
                    : null;
                  let actionText = "Chạm để gieo hạt";
                  if (plot.stage === 1) actionText = "Chạm để tưới nước";
                  if (plot.stage === 2) actionText = "Chạm để đón nắng nở hoa";
                  if (plot.stage === 3) actionText = "Đang nở · Chạm để hái";

                  return (
                    <button
                      key={plot.id}
                      type="button"
                      onClick={() => handlePlotClick(plot.id)}
                      className={`rounded-[22px] p-4 border-2 text-center flex flex-col items-center justify-center gap-1.5 min-h-[188px] transition-all hover:scale-[1.02] active:scale-[0.99] shadow-sm ${
                        plot.stage === 3
                          ? "bg-[#EFFBF3]/95 dark:bg-[#1D3C31]/95 border-[#FFF08A] dark:border-[#F5D36C]"
                          : "bg-[#F4FCF5]/88 dark:bg-[#1A332A]/88 border-[#B5E8B3]/90 dark:border-[#3D755E] hover:bg-white/95 dark:hover:bg-[#214035]"
                      }`}
                    >
                      <GardenFlowerSvg
                        species={plot.species}
                        stage={plot.stage}
                        className="w-24 h-24"
                      />
                      <p className="font-display text-sm font-extrabold text-[#1F3A26] dark:text-[#ECF8F1]">
                        {speciesMeta ? speciesMeta.name : `Luống hoa ${plot.id + 1}`}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3C6447] dark:text-[#B3D6C4]">
                        {plot.stage === 1 && <Droplets className="w-3.5 h-3.5 text-[#3B82F6] dark:text-[#7BB4FF]" />}
                        {plot.stage === 2 && <Sparkles className="w-3.5 h-3.5 text-[#D97706] dark:text-[#FCD34D]" />}
                        {actionText}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {gardenFeedback && (
            <div
              key={gardenFeedback}
              className="relative overflow-hidden px-4 py-3 rounded-2xl bg-gradient-to-r from-[#E9F7F1] via-[#FFF9EC] to-[#FCEEF5] dark:from-[#1D352E] dark:via-[#2B243D] dark:to-[#352336] border border-[#CBE6DA] dark:border-[#49635B] text-xs font-semibold text-[#235443] dark:text-[#E2F5EE] flex items-center gap-2 animate-popup-in"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 dark:via-white/15 to-transparent animate-notice-shimmer"
              />
              <Sparkles className="w-4 h-4 text-[#D99B26] dark:text-[#FDE047] shrink-0 animate-bling-twinkle relative z-10" />
              <span className="relative z-10">{gardenFeedback}</span>
            </div>
          )}
        </div>
      ) : (
        <AquariumView
          isDark={isDark}
          creatures={aquariumCreatures}
          feedsCount={aquariumFeeds}
          growthMap={aquariumGrowth}
          hiddenUids={hiddenAquariumUids}
          levelInfo={levelInfo}
          onFeedFish={onFeedFish}
          onToggleHideFish={onToggleHideFish}
          onSetAllHiddenUids={onSetAllHiddenUids}
          onOpenLevel={onOpenLevel}
        />
      )}

      {harvestedFact && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="harvest-fact-title"
          onClick={() => setHarvestedFact(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D233E]/35 dark:bg-black/65 backdrop-blur-xs cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-[32px] bg-white dark:bg-[#241D33] border-2 border-[#CBE6DA] dark:border-[#3D6356] soft-card p-7 text-center animate-popup-in shadow-[0_0_40px_rgba(255,224,115,0.35)]"
          >
            {/* Bling-bling twinkling corner stars */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -top-3 -left-2 w-7 h-7 text-[#FBBF24] drop-shadow-[0_0_8px_rgba(251,191,36,0.9)] animate-bling-twinkle"
            >
              <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" fill="currentColor" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -top-2 -right-3 w-6 h-6 text-[#F472B6] drop-shadow-[0_0_8px_rgba(244,114,182,0.85)] animate-bling-twinkle"
              style={{ animationDelay: "0.45s" }}
            >
              <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" fill="currentColor" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute top-14 right-6 w-5 h-5 text-[#A78BFA] drop-shadow-[0_0_6px_rgba(167,139,250,0.85)] animate-bling-twinkle"
              style={{ animationDelay: "0.85s" }}
            >
              <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" fill="currentColor" />
            </svg>

            <div className="mx-auto w-24 h-24 rounded-full bg-[#EFF9F4] dark:bg-[#1F3A31] flex items-center justify-center ring-4 ring-[#FDE68A]/50">
              <GardenFlowerSvg species={harvestedFact.species} stage={3} className="w-20 h-20" />
            </div>

            <p className="mt-4 text-xs font-bold text-[#276652] dark:text-[#7AD1B3] tabular-nums">
              {harvestedFact.exhausted
                ? `Đã mở khóa trọn bộ ${harvestedFact.total}/${harvestedFact.total} fact (+5 điểm)`
                : `Quà từ bông ${harvestedFact.flowerName.toLowerCase()} · Fact #${harvestedFact.index}/${harvestedFact.total} (+5 điểm)`}
            </p>
            <h3
              id="harvest-fact-title"
              className="mt-1 font-display text-xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]"
            >
              {harvestedFact.exhausted
                ? "Bạn đã sưu tầm hết fact động vật!"
                : "Fact dễ thương về động vật"}
            </h3>

            <p className="mt-3 text-base leading-relaxed text-[#47386E] dark:text-[#DED5F2] font-medium">
              {harvestedFact.exhausted
                ? `Bạn đã khám phá toàn bộ ${harvestedFact.total} sự thật đáng yêu mà không hề trùng lặp. Nếu muốn đọc lại từ đầu, bạn có thể nhấn nút làm mới bộ sưu tập bên dưới.`
                : `“${harvestedFact.fact}”`}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {harvestedFact.exhausted && (
                <button
                  type="button"
                  onClick={handleRestartFactCollection}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold text-[#276652] dark:text-[#D5ECE3] bg-[#E6F4EF] dark:bg-[#24443B] rounded-full hover:bg-[#D5ECE3] dark:hover:bg-[#2E5449] transition-colors"
                >
                  Đọc lại vòng mới
                </button>
              )}
              <button
                type="button"
                onClick={() => setHarvestedFact(null)}
                className="inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold text-white bg-[#2C7A64] rounded-full hover:bg-[#226350] soft-btn transition-colors"
              >
                Đóng lại
              </button>
            </div>
          </div>
        </div>
      )}
      {rewardBouquet && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bouquet-reward-title"
          onClick={() => setRewardBouquet(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D233E]/40 dark:bg-black/70 backdrop-blur-xs cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-[32px] bg-white dark:bg-[#241D33] border-2 border-[#F6D68A] dark:border-[#8C6E3B] soft-card p-7 text-center animate-popup-in shadow-[0_0_52px_rgba(255,214,102,0.5)]"
          >
            {/* Bling-bling twinkling celebration stars */}
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -top-4 -left-3 w-9 h-9 text-[#FBBF24] drop-shadow-[0_0_10px_rgba(251,191,36,0.95)] animate-bling-twinkle"
            >
              <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" fill="currentColor" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -top-3 -right-3 w-8 h-8 text-[#F472B6] drop-shadow-[0_0_10px_rgba(244,114,182,0.9)] animate-bling-twinkle"
              style={{ animationDelay: "0.35s" }}
            >
              <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" fill="currentColor" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute top-20 left-5 w-6 h-6 text-[#A78BFA] drop-shadow-[0_0_8px_rgba(167,139,250,0.9)] animate-bling-twinkle"
              style={{ animationDelay: "0.7s" }}
            >
              <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" fill="currentColor" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute top-24 right-5 w-6 h-6 text-[#FDE047] drop-shadow-[0_0_8px_rgba(253,224,71,0.95)] animate-bling-twinkle"
              style={{ animationDelay: "1.05s" }}
            >
              <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" fill="currentColor" />
            </svg>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="pointer-events-none absolute -bottom-3 left-10 w-6 h-6 text-[#6EE7B7] drop-shadow-[0_0_8px_rgba(110,231,183,0.9)] animate-bling-twinkle"
              style={{ animationDelay: "0.55s" }}
            >
              <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" fill="currentColor" />
            </svg>

            <div className="mx-auto w-40 h-40 rounded-full bg-gradient-to-b from-[#FFF7FB] via-[#FFF9E6] to-[#EEF9F3] dark:from-[#342642] dark:via-[#3A302A] dark:to-[#1F342E] flex items-center justify-center shadow-inner ring-4 ring-[#FDE68A]/70">
              <BouquetSvg bouquetId={rewardBouquet.meta.id} className="w-36 h-36 animate-float-gentle" />
            </div>

            <p className="mt-4 text-xs font-bold text-[#C25784] dark:text-[#F4A7C7] tabular-nums">
              Cột mốc {rewardBouquet.milestone} bông hoa · Thưởng +25 điểm bình yên
            </p>
            <h3
              id="bouquet-reward-title"
              className="mt-1 font-display text-2xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]"
            >
              Bạn nhận được {rewardBouquet.meta.name}!
            </h3>
            <p className="mt-2 text-xs font-medium text-[#61547A] dark:text-[#BEB3D4]">
              {rewardBouquet.meta.description}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#47386E] dark:text-[#E7DEF7] font-semibold bg-[#FBF4F8] dark:bg-[#2D223D] rounded-2xl px-4 py-3">
              “{rewardBouquet.meta.blessing}”
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setRewardBouquet(null);
                  setShowBouquetCollection(true);
                }}
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold text-[#5B4695] dark:text-[#DFD5F5] bg-[#EDE7F8] dark:bg-[#34294D] rounded-full hover:bg-[#E1D7F4] dark:hover:bg-[#41335F] transition-colors"
              >
                Xem bộ sưu tập
              </button>
              <button
                type="button"
                onClick={() => setRewardBouquet(null)}
                className="inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold text-white bg-[#2C7A64] rounded-full hover:bg-[#226350] soft-btn transition-colors"
              >
                Tuyệt vời!
              </button>
            </div>
          </div>
        </div>
      )}

      {showBouquetCollection && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="bouquet-collection-title"
          onClick={() => setShowBouquetCollection(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D233E]/40 dark:bg-black/70 backdrop-blur-xs cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-[32px] bg-white dark:bg-[#241D33] border border-[#E4DBF2] dark:border-[#3A2F50] soft-card p-6 md:p-7 animate-popup-in"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  id="bouquet-collection-title"
                  className="font-display text-xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]"
                >
                  Bộ sưu tập bó hoa của bạn
                </h3>
                <p className="mt-1 text-xs text-[#61547A] dark:text-[#BEB3D4] tabular-nums">
                  Đã nhận: {bouquets.length} bó · Đã trồng nở: {bloomedTotal} bông
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowBouquetCollection(false)}
                className="px-3.5 py-1.5 text-xs font-bold rounded-full text-[#5B4695] dark:text-[#DFD5F5] bg-[#EDE7F8] dark:bg-[#34294D] hover:bg-[#E1D7F4] dark:hover:bg-[#41335F] transition-colors shrink-0"
              >
                Đóng
              </button>
            </div>

            {bouquets.length === 0 ? (
              <div className="mt-6 rounded-2xl bg-[#F6F3FA] dark:bg-[#1C1629] p-6 text-center space-y-2">
                <Gift className="w-8 h-8 mx-auto text-[#C25784] dark:text-[#F4A7C7]" />
                <p className="font-display text-base font-bold text-[#2D233E] dark:text-[#F1ECF9]">
                  Chưa có bó hoa nào
                </p>
                <p className="text-xs text-[#61547A] dark:text-[#BEB3D4] max-w-sm mx-auto leading-relaxed tabular-nums">
                  Hãy tiếp tục gieo và chăm thêm {BOUQUET_MILESTONE - (bloomedTotal % BOUQUET_MILESTONE)} bông hoa nở rộ nữa để nhận bó hoa bất kì đầu tiên nhé!
                </p>
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                {bouquets.map((entry) => {
                  const meta =
                    BOUQUET_CATALOG.find((b) => b.id === entry.bouquetId) ?? BOUQUET_CATALOG[0];
                  return (
                    <div
                      key={entry.id}
                      className="rounded-2xl bg-[#FBF9FE] dark:bg-[#1C1629] border border-[#E4DBF2] dark:border-[#3A2F50] p-3.5 text-center flex flex-col items-center"
                    >
                      <BouquetSvg bouquetId={meta.id} className="w-24 h-24" />
                      <p className="mt-1.5 font-display text-xs font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
                        {meta.name}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#61547A] dark:text-[#B5A9CC] tabular-nums">
                        Mốc {entry.milestone} bông · {entry.receivedAtLabel}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
      </div>

      <SparkleFireworks
        triggerKey={fireworkKey}
        mode={fireworkMode}
        durationMs={2000}
      />
    </div>
  );
}
