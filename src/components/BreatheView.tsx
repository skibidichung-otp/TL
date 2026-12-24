import {
  Activity,
  Apple,
  Brain,
  Heart,
  HeartPulse,
  MoonStar,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import nightMoonStarsBg from "../assets/images/scenic_night_moon_stars_1798100632264.jpg";
import skyCloudsBg from "../assets/images/scenic_sky_clouds_1798100078351.jpg";
import {
  type HealthTipCategory,
  type HealthTipResult,
  pickPersonalizedHealthTip,
} from "../data/wellnessData";
import type { MoodLogEntry, MoodScore, SessionMemory, UserProfile } from "../types";
import { sfx } from "../utils/sfx";
import { CardCornerDecor } from "./CardCornerDecor";

type BreathPhase = "idle" | "inhale" | "hold" | "exhale";

const PHASES: Array<{
  key: Exclude<BreathPhase, "idle">;
  label: string;
  duration: number;
  hint: string;
  cheer: string;
}> = [
  {
    key: "inhale",
    label: "Hít vào nhẹ nhàng",
    duration: 4,
    hint: "Thả lỏng vai và hít bằng mũi",
    cheer: "Hít vào thật sâu cùng mình nhé, bạn làm tốt lắm!",
  },
  {
    key: "hold",
    label: "Giữ hơi êm ái",
    duration: 7,
    hint: "Giữ gương mặt và hàm thật mềm",
    cheer: "Giữ nhịp thật êm nè, trái tim đang dịu lại rồi đó!",
  },
  {
    key: "exhale",
    label: "Thở ra chậm rãi",
    duration: 8,
    hint: "Thở đều bằng miệng như thổi làn gió",
    cheer: "Thở ra hết mệt mỏi nha, mọi áp lực đang tan dần!",
  },
];

const EXTRA_CHEERS = [
  "Chỉ cần một nhịp thở chậm thôi, bạn đã rất giỏi rồi!",
  "Mình luôn ngồi ở đây cổ vũ từng nhịp thở của bạn!",
  "Không cần vội đâu, cứ thở đều nhẹ nhàng từng chút một nhé!",
  "Thả lỏng đôi vai xuống một chút nào, bạn xứng đáng được bình yên!",
];

interface PhasePalette {
  cardGradient: string;
  cardBorder: string;
  scrim: string;
  outerOrb: string;
  midOrb: string;
  coreOrb: string;
  accentText: string;
  primaryBtn: string;
  mascotBg: string;
  mascotBorder: string;
  bubbleBg: string;
  bubbleBorder: string;
  scarfColor: string;
}

const PHASE_PALETTES: Record<BreathPhase, PhasePalette> = {
  idle: {
    cardGradient:
      "from-[#EEF6FD]/92 via-[#F6F0FC]/92 to-[#ECF8F3]/92 dark:from-[#1D2535]/92 dark:via-[#261E36]/92 dark:to-[#1B2C2B]/92",
    cardBorder: "border-[#D4E3F2] dark:border-[#3E3559]",
    scrim: "from-[#EBF5FC]/45 via-[#F6F2FA]/60 to-[#F6F3FA] dark:from-[#0E1326]/32 dark:via-[#17162A]/56 dark:to-[#181322]/90",
    outerOrb: "bg-[#DCEEFF]/85 dark:bg-[#243D59]/80",
    midOrb: "bg-[#C8E4FB]/85 dark:bg-[#31547A]/80",
    coreOrb: "bg-gradient-to-br from-[#5B7AC4] to-[#7960BA]",
    accentText: "text-[#475CA6] dark:text-[#A9C2F5]",
    primaryBtn: "bg-gradient-to-r from-[#5B7AC4] to-[#7960BA] hover:brightness-95",
    mascotBg: "from-[#EBF4FF] via-[#F6EEFD] to-[#EAF9F4] dark:from-[#23324B] dark:via-[#31244A] dark:to-[#1F3733]",
    mascotBorder: "border-[#CBE0F5] dark:border-[#495A7E]",
    bubbleBg: "bg-[#F3F8FE]/90 dark:bg-[#1F293B]/90",
    bubbleBorder: "border-[#D0E2F5] dark:border-[#394B69]",
    scarfColor: "#5E7CC4",
  },
  inhale: {
    cardGradient:
      "from-[#DFF3FF]/92 via-[#EBFBF5]/92 to-[#E5F2FF]/92 dark:from-[#172B38]/92 dark:via-[#17302B]/92 dark:to-[#1A293B]/92",
    cardBorder: "border-[#AEDAF0] dark:border-[#2F5B70]",
    scrim: "from-[#DDF1FC]/50 via-[#EBF8F6]/62 to-[#F6F3FA] dark:from-[#0E1629]/34 dark:via-[#13222A]/56 dark:to-[#181322]/90",
    outerOrb: "bg-[#C2EBFA]/85 dark:bg-[#1E4B5C]/85",
    midOrb: "bg-[#9ADDF0]/80 dark:bg-[#276878]/85",
    coreOrb: "bg-gradient-to-br from-[#2E89B5] to-[#3B9E8C]",
    accentText: "text-[#226B8A] dark:text-[#86DCEB]",
    primaryBtn: "bg-gradient-to-r from-[#2E89B5] to-[#3B9E8C] hover:brightness-95",
    mascotBg: "from-[#E1F5FE] to-[#E6FAF2] dark:from-[#1C3847] dark:to-[#1B3A33]",
    mascotBorder: "border-[#A4DCF0] dark:border-[#35687A]",
    bubbleBg: "bg-[#EDF9FC]/92 dark:bg-[#1A303B]/92",
    bubbleBorder: "border-[#B4E1EE] dark:border-[#2E5969]",
    scarfColor: "#2E89B5",
  },
  hold: {
    cardGradient:
      "from-[#FFF3DA]/92 via-[#F9EEFB]/92 to-[#FCECF1]/92 dark:from-[#33271B]/92 dark:via-[#2C2036]/92 dark:to-[#331F29]/92",
    cardBorder: "border-[#EED2A3] dark:border-[#5E4A36]",
    scrim: "from-[#FDF0D5]/48 via-[#F7EEF7]/62 to-[#F6F3FA] dark:from-[#141426]/36 dark:via-[#221A26]/58 dark:to-[#181322]/90",
    outerOrb: "bg-[#FCE5B8]/85 dark:bg-[#594322]/80",
    midOrb: "bg-[#F5D3A1]/80 dark:bg-[#705429]/80",
    coreOrb: "bg-gradient-to-br from-[#C9853B] to-[#9864B0]",
    accentText: "text-[#945C1D] dark:text-[#F4CA86]",
    primaryBtn: "bg-gradient-to-r from-[#C9853B] to-[#9864B0] hover:brightness-95",
    mascotBg: "from-[#FFF4DC] to-[#FCEEF7] dark:from-[#3E2F1E] dark:to-[#3A243C]",
    mascotBorder: "border-[#EED1A0] dark:border-[#6B5338]",
    bubbleBg: "bg-[#FFF8EB]/92 dark:bg-[#33271D]/92",
    bubbleBorder: "border-[#F0D6A8] dark:border-[#5E4A35]",
    scarfColor: "#C9853B",
  },
  exhale: {
    cardGradient:
      "from-[#FDEEE9]/92 via-[#F6ECF9]/92 to-[#EAEFFD]/92 dark:from-[#332122]/92 dark:via-[#291F36]/92 dark:to-[#1D2438]/92",
    cardBorder: "border-[#EBCAC4] dark:border-[#5E3C42]",
    scrim: "from-[#FBEAE4]/48 via-[#F4ECF7]/64 to-[#F6F3FA] dark:from-[#131428]/36 dark:via-[#211A29]/58 dark:to-[#181322]/90",
    outerOrb: "bg-[#F9D5CE]/80 dark:bg-[#593338]/80",
    midOrb: "bg-[#E9C8E4]/82 dark:bg-[#4F365E]/82",
    coreOrb: "bg-gradient-to-br from-[#C76E87] to-[#6E5FB5]",
    accentText: "text-[#984662] dark:text-[#F2AFC4]",
    primaryBtn: "bg-gradient-to-r from-[#C76E87] to-[#6E5FB5] hover:brightness-95",
    mascotBg: "from-[#FCEEE9] to-[#F1EAFD] dark:from-[#3D2429] dark:to-[#2D2242]",
    mascotBorder: "border-[#EBC7C4] dark:border-[#643E46]",
    bubbleBg: "bg-[#FDF3F2]/92 dark:bg-[#332227]/92",
    bubbleBorder: "border-[#EED0CE] dark:border-[#5C3D44]",
    scarfColor: "#C76E87",
  },
};

interface BreatheViewProps {
  userProfile: UserProfile;
  memory: SessionMemory;
  moodLogs: MoodLogEntry[];
  todayMood: MoodScore | null;
  onCompleteCycle: () => void;
}

const TIP_CATEGORY_META: Record<
  HealthTipCategory,
  {
    icon: typeof HeartPulse;
    badge: string;
    iconWrap: string;
  }
> = {
  sleep: {
    icon: MoonStar,
    badge: "bg-[#EAE6FA] text-[#4E3E8C] dark:bg-[#31284F] dark:text-[#D5C9F7]",
    iconWrap: "bg-[#EDE9FC] text-[#5B4695] dark:bg-[#2F254D] dark:text-[#C8B7F5]",
  },
  stress: {
    icon: Brain,
    badge: "bg-[#E2F2FB] text-[#1E5B7A] dark:bg-[#1E3B4D] dark:text-[#A8DEF7]",
    iconWrap: "bg-[#E5F4FC] text-[#276E91] dark:bg-[#1B3A4A] dark:text-[#98D5F2]",
  },
  movement: {
    icon: Activity,
    badge: "bg-[#E4F6EC] text-[#21614A] dark:bg-[#1C3B31] dark:text-[#9DE3C5]",
    iconWrap: "bg-[#E7F8EE] text-[#276E53] dark:bg-[#1A382E] dark:text-[#8BD9B8]",
  },
  nutrition: {
    icon: Apple,
    badge: "bg-[#FDF2DC] text-[#8A5415] dark:bg-[#403019] dark:text-[#F5CF90]",
    iconWrap: "bg-[#FEF4DF] text-[#9A5E18] dark:bg-[#3B2C17] dark:text-[#F0C67F]",
  },
  emotion: {
    icon: Heart,
    badge: "bg-[#FBE8EE] text-[#8F3553] dark:bg-[#422230] dark:text-[#F5B4C9]",
    iconWrap: "bg-[#FCECF1] text-[#A13E5E] dark:bg-[#3C1F2C] dark:text-[#F2A7BF]",
  },
  general: {
    icon: Sparkles,
    badge: "bg-[#EFEAF7] text-[#5B4695] dark:bg-[#32284A] dark:text-[#D7C9F5]",
    iconWrap: "bg-[#F1ECF9] text-[#6D58A8] dark:bg-[#2D2444] dark:text-[#CCBDF2]",
  },
};

function BreathingCheerMascot({
  phase,
  celebrating,
  cheerText,
  palette,
  onPoke,
}: {
  phase: BreathPhase;
  celebrating: boolean;
  cheerText: string;
  palette: PhasePalette;
  onPoke: () => void;
}) {
  const [hop, setHop] = useState(false);

  const scaleClass = celebrating
    ? "scale-110 -translate-y-1.5"
    : phase === "inhale" || phase === "hold"
      ? "scale-105"
      : "scale-100";

  const handleClick = () => {
    setHop(true);
    onPoke();
    window.setTimeout(() => setHop(false), 300);
  };

  return (
    <div className="mb-6 flex flex-col sm:flex-row items-center justify-center gap-3.5">
      <button
        type="button"
        onClick={handleClick}
        title="Chạm vào linh vật để nhận thêm lời cổ vũ"
        aria-label="Linh vật thỏ cổ vũ thở 4-7-8"
        className={`relative w-24 h-24 rounded-[28px] bg-gradient-to-br border-2 flex items-center justify-center shadow-sm transition-all duration-500 hover:scale-105 active:scale-95 cursor-pointer shrink-0 ${palette.mascotBg} ${palette.mascotBorder} ${scaleClass} ${
          hop ? "-translate-y-2" : ""
        }`}
      >
        <svg
          viewBox="0 0 92 92"
          className="w-20 h-20 animate-float-gentle overflow-visible"
          aria-hidden="true"
        >
          {/* Celebration / cheering stars */}
          <path
            d="M46 4 L47.6 8.8 L52.4 10.4 L47.6 12 L46 16.8 L44.4 12 L39.6 10.4 L44.4 8.8 Z"
            fill={celebrating ? "#F59E0B" : "#F5C242"}
          />
          <circle cx="16" cy="18" r={celebrating ? 3 : 2} fill="#E88EB8" />
          <circle cx="76" cy="18" r={celebrating ? 3 : 2} fill="#5CC4A8" />

          {/* Left & right cheering arms */}
          <path
            d={phase === "exhale" ? "M29 58 Q18 55 15 44" : "M29 56 Q17 48 16 35"}
            stroke="#FFFFFF"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={phase === "exhale" ? "M29 58 Q18 55 15 44" : "M29 56 Q17 48 16 35"}
            stroke="#C7B6E8"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={phase === "exhale" ? "M63 58 Q74 55 77 44" : "M63 56 Q75 48 76 35"}
            stroke="#FFFFFF"
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d={phase === "exhale" ? "M63 58 Q74 55 77 44" : "M63 56 Q75 48 76 35"}
            stroke="#C7B6E8"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />

          {/* Fluffy Pom-poms */}
          <g transform={phase === "exhale" ? "translate(14 40)" : "translate(15 30)"}>
            <circle cx="0" cy="0" r="8" fill="#F7CE5B" />
            <circle cx="-3.5" cy="-3" r="3.6" fill="#FFF3B0" />
            <circle cx="4" cy="2.5" r="3.2" fill="#FFF3B0" opacity="0.75" />
          </g>
          <g transform={phase === "exhale" ? "translate(78 40)" : "translate(77 30)"}>
            <circle cx="0" cy="0" r="8" fill="#E88EB8" />
            <circle cx="3.5" cy="-3" r="3.6" fill="#FFE6F0" />
            <circle cx="-4" cy="2.5" r="3.2" fill="#FFE6F0" opacity="0.75" />
          </g>

          {/* Bunny Ears */}
          <ellipse
            cx="35"
            cy="24"
            rx="6"
            ry="12"
            transform="rotate(-11 35 24)"
            fill="#FFFFFF"
            stroke="#C7B6E8"
            strokeWidth="1.7"
          />
          <ellipse
            cx="35.5"
            cy="25"
            rx="3.1"
            ry="7.5"
            transform="rotate(-11 35.5 25)"
            fill="#F6B4D0"
          />
          <ellipse
            cx="57"
            cy="24"
            rx="6"
            ry="12"
            transform="rotate(11 57 24)"
            fill="#FFFFFF"
            stroke="#C7B6E8"
            strokeWidth="1.7"
          />
          <ellipse
            cx="56.5"
            cy="25"
            rx="3.1"
            ry="7.5"
            transform="rotate(11 56.5 25)"
            fill="#F6B4D0"
          />

          {/* Chubby Body */}
          <ellipse
            cx="46"
            cy="64"
            rx="17"
            ry="15"
            fill="#FFFFFF"
            stroke="#C7B6E8"
            strokeWidth="1.7"
          />

          {/* Phase-reactive Scarf */}
          <path
            d="M32 54 Q46 60 60 54"
            stroke={palette.scarfColor}
            strokeWidth="5.2"
            strokeLinecap="round"
            fill="none"
          />

          {/* Heart/Star emblem */}
          <path
            d="M46 61 L47.6 64.6 L51.4 65.1 L48.6 67.6 L49.3 71.3 L46 69.5 L42.7 71.3 L43.4 67.6 L40.6 65.1 L44.4 64.6 Z"
            fill="#F5C242"
          />

          {/* Round Head */}
          <ellipse
            cx="46"
            cy="42"
            rx="18.5"
            ry="16"
            fill="#FFFFFF"
            stroke="#C7B6E8"
            strokeWidth="1.7"
          />

          {/* Expressive Eyes based on breathing phase */}
          {phase === "hold" && !celebrating ? (
            <>
              <path
                d="M35 42 Q38.5 44.5 42 42"
                stroke="#3B2E52"
                strokeWidth="2.1"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M50 42 Q53.5 44.5 57 42"
                stroke="#3B2E52"
                strokeWidth="2.1"
                strokeLinecap="round"
                fill="none"
              />
            </>
          ) : (
            <>
              <path
                d="M35 42 Q38.5 38 42 42"
                stroke="#3B2E52"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M50 42 Q53.5 38 57 42"
                stroke="#3B2E52"
                strokeWidth="2.2"
                strokeLinecap="round"
                fill="none"
              />
            </>
          )}

          {/* Rosy cheeks */}
          <ellipse cx="33" cy="46.5" rx="3.8" ry="2.2" fill="#F9A8C6" opacity="0.85" />
          <ellipse cx="59" cy="46.5" rx="3.8" ry="2.2" fill="#F9A8C6" opacity="0.85" />

          {/* Mouth: O shape on exhale (blowing gently), happy cheer smile otherwise */}
          {phase === "exhale" && !celebrating ? (
            <circle cx="46" cy="47.5" r="2.8" fill="#F082A8" stroke="#3B2E52" strokeWidth="1.3" />
          ) : (
            <path
              d="M42 46 Q46 51.5 50 46 Z"
              fill="#F082A8"
              stroke="#3B2E52"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
          )}
        </svg>
      </button>

      {/* Mascot Cheer Speech Bubble */}
      <div
        className={`relative rounded-2xl border px-4 py-3 text-left max-w-sm transition-colors duration-500 ${palette.bubbleBg} ${palette.bubbleBorder}`}
      >
        <p className={`text-[11px] font-bold transition-colors duration-500 ${palette.accentText}`}>
          Bạn Thỏ Cổ Vũ
        </p>
        <p className="mt-0.5 text-xs sm:text-[13px] font-semibold leading-relaxed text-[#2D233E] dark:text-[#F1ECF9]">
          “{cheerText}”
        </p>
      </div>
    </div>
  );
}

export function BreatheView({
  userProfile,
  memory,
  moodLogs,
  todayMood,
  onCompleteCycle,
}: BreatheViewProps) {
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(PHASES[0].duration);
  const [cycles, setCycles] = useState(0);
  const [rewardBanner, setRewardBanner] = useState(false);
  const [extraCheerIdx, setExtraCheerIdx] = useState(0);

  const recentSleepHours = useMemo(() => {
    if (moodLogs.length === 0) return null;
    const sorted = [...moodLogs].sort((a, b) => b.dateKey.localeCompare(a.dateKey));
    return sorted[0]?.sleepHours ?? null;
  }, [moodLogs]);

  const [tipResult, setTipResult] = useState<HealthTipResult>(() =>
    pickPersonalizedHealthTip({
      ageGroup: userProfile.ageGroup,
      quizAnswers: userProfile.quizAnswers,
      memory,
      todayMood,
      recentSleepHours,
    })
  );

  const handleNextTip = useCallback(() => {
    sfx.playTap();
    setTipResult((prev) =>
      pickPersonalizedHealthTip({
        ageGroup: userProfile.ageGroup,
        quizAnswers: userProfile.quizAnswers,
        memory,
        todayMood,
        recentSleepHours,
        excludeId: prev.tip.id,
      })
    );
  }, [userProfile.ageGroup, userProfile.quizAnswers, memory, todayMood, recentSleepHours]);

  const activeTipMeta = TIP_CATEGORY_META[tipResult.tip.category];
  const TipIcon = activeTipMeta.icon;

  const currentPhase: BreathPhase = running ? PHASES[phaseIdx].key : "idle";
  const phaseMeta = PHASES[phaseIdx];
  const palette = PHASE_PALETTES[currentPhase];

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        const nextIdx = (phaseIdx + 1) % PHASES.length;
        setPhaseIdx(nextIdx);
        sfx.playBreathCue(PHASES[nextIdx].key);
        if (nextIdx === 0) {
          setCycles((c) => c + 1);
          onCompleteCycle();
          setRewardBanner(true);
          window.setTimeout(() => setRewardBanner(false), 2600);
        }
        return PHASES[nextIdx].duration;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phaseIdx, onCompleteCycle]);

  const handleReset = () => {
    setRunning(false);
    setPhaseIdx(0);
    setSecondsLeft(PHASES[0].duration);
  };

  let scale = 0.84;
  let durationMs = 600;
  if (currentPhase === "inhale") {
    scale = 1.1;
    durationMs = 4000;
  } else if (currentPhase === "hold") {
    scale = 1.1;
    durationMs = 500;
  } else if (currentPhase === "exhale") {
    scale = 0.72;
    durationMs = 8000;
  }

  const mascotCheerText = rewardBanner
    ? "Hoàn thành 1 vòng rồi! Bạn tuyệt vời quá đi (+15 điểm bình yên)!"
    : running
      ? phaseMeta.cheer
      : EXTRA_CHEERS[extraCheerIdx];

  return (
    <div className="relative w-full min-h-[calc(100vh-120px)] overflow-hidden">
      <img
        src={skyCloudsBg}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="block dark:hidden absolute inset-0 w-full h-full object-cover pointer-events-none select-none opacity-75"
      />
      <img
        src={nightMoonStarsBg}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="hidden dark:block absolute inset-0 w-full h-full object-cover pointer-events-none select-none opacity-75"
      />
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-b pointer-events-none transition-colors duration-700 ${palette.scrim}`}
      />

      <div className="relative z-10 max-w-[760px] mx-auto px-4 md:px-6 pt-8 pb-24 sm:pb-14 space-y-5">
        <div
          className={`relative overflow-hidden rounded-[32px] bg-gradient-to-br backdrop-blur-md border soft-card p-8 md:p-10 text-center transition-all duration-700 ${palette.cardGradient} ${palette.cardBorder}`}
        >
          <CardCornerDecor variant="breathe" accentColor={palette.scarfColor} />
          <div className="relative z-10">
          <h1 className="font-display text-2xl md:text-3xl font-extrabold text-[#262038] dark:text-[#F4EFFB]">
            Sức khoẻ &amp; Thở 4-7-8
          </h1>
          <p className="mt-2 text-sm text-[#584F70] dark:text-[#C5BCD9] max-w-md mx-auto">
            Chăm sóc nhịp thở, làm dịu tâm trí và xem lời khuyên sức khoẻ · Hoàn thành mỗi vòng nhận{" "}
            <span className={`font-bold ${palette.accentText}`}>+15 điểm</span>
          </p>

          <div className="mt-6">
            <BreathingCheerMascot
              phase={currentPhase}
              celebrating={rewardBanner}
              cheerText={mascotCheerText}
              palette={palette}
              onPoke={() => {
                sfx.playTap();
                setExtraCheerIdx((i) => (i + 1) % EXTRA_CHEERS.length);
              }}
            />
          </div>

          {/* Color-shifting Concentric Breathing Orb */}
          <div className="my-8 flex items-center justify-center relative h-[250px]">
            <div
              className={`absolute w-60 h-60 rounded-full transition-all ease-in-out ${palette.outerOrb}`}
              style={{ transform: `scale(${scale})`, transitionDuration: `${durationMs}ms` }}
            />
            <div
              className={`absolute w-48 h-48 rounded-full transition-all ease-in-out ${palette.midOrb}`}
              style={{ transform: `scale(${scale})`, transitionDuration: `${durationMs}ms` }}
            />
            <div
              className={`relative z-10 w-36 h-36 rounded-full text-white soft-btn flex flex-col items-center justify-center px-3 transition-all duration-700 ${palette.coreOrb}`}
            >
              <span className="font-display text-4xl font-extrabold tabular-nums">
                {running ? secondsLeft : "4·7·8"}
              </span>
              <span className="text-[11px] font-semibold opacity-95 mt-1">
                {running ? phaseMeta.label : "Sẵn sàng"}
              </span>
            </div>
          </div>

          <p className={`text-sm font-semibold min-h-[24px] transition-colors duration-500 ${palette.accentText}`}>
            {running ? phaseMeta.hint : "Nhấn Bắt đầu và đi theo sắc màu của từng nhịp thở"}
          </p>

          {rewardBanner && (
            <p className="mt-2 text-xs font-bold text-[#276652] dark:text-[#7AD1B3]">
              Hoàn thành 1 vòng thở · +15 điểm bình yên
            </p>
          )}

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (!running) sfx.playBreathCue(PHASES[phaseIdx].key);
                else sfx.playTap();
                setRunning((r) => !r);
              }}
              className={`inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white rounded-full soft-btn transition-all ${palette.primaryBtn}`}
            >
              {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {running ? "Tạm dừng" : "Bắt đầu"}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-[#4E4466] dark:text-[#D5CCE8] bg-white/80 dark:bg-[#2B233D] border border-[#DDD4EE] dark:border-[#43375E] rounded-full hover:bg-white dark:hover:bg-[#382D50] transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Đặt lại
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-black/[0.06] dark:border-white/[0.08] grid grid-cols-3 gap-3 text-xs">
            <div
              className={`p-3 rounded-2xl border transition-colors ${
                currentPhase === "inhale"
                  ? "bg-[#DDF3FC] dark:bg-[#1E4758] border-[#9CD5EB] dark:border-[#346E85] text-[#1A5872] dark:text-[#CCF2FC] font-bold"
                  : "bg-white/65 dark:bg-[#1D1729]/75 border-transparent text-[#584F70] dark:text-[#B5A9CC]"
              }`}
            >
              <p className="text-base font-extrabold tabular-nums">4 giây</p>
              <p>Hít vào</p>
            </div>
            <div
              className={`p-3 rounded-2xl border transition-colors ${
                currentPhase === "hold"
                  ? "bg-[#FCEEC8] dark:bg-[#523E1E] border-[#EBC97F] dark:border-[#785C2D] text-[#7E4C10] dark:text-[#FCE3AD] font-bold"
                  : "bg-white/65 dark:bg-[#1D1729]/75 border-transparent text-[#584F70] dark:text-[#B5A9CC]"
              }`}
            >
              <p className="text-base font-extrabold tabular-nums">7 giây</p>
              <p>Giữ hơi</p>
            </div>
            <div
              className={`p-3 rounded-2xl border transition-colors ${
                currentPhase === "exhale"
                  ? "bg-[#FBE0E2] dark:bg-[#522D37] border-[#EBB0BA] dark:border-[#7A4453] text-[#83324D] dark:text-[#FAD0DA] font-bold"
                  : "bg-white/65 dark:bg-[#1D1729]/75 border-transparent text-[#584F70] dark:text-[#B5A9CC]"
              }`}
            >
              <p className="text-base font-extrabold tabular-nums">8 giây</p>
              <p>Thở ra</p>
            </div>
          </div>

          <p className="mt-4 text-xs text-[#6A5E82] dark:text-[#A599BD] tabular-nums">
            Đã hoàn thành: {cycles} vòng
          </p>
          </div>
        </div>

        {/* Personalized Random Health Advice Card */}
        <section
          aria-labelledby="health-tip-heading"
          className="relative overflow-hidden rounded-[28px] bg-white/92 dark:bg-[#231C31]/92 backdrop-blur-md border border-[#E4DBF2] dark:border-[#3A2F50] soft-card p-6 md:p-7 transition-colors"
        >
          <CardCornerDecor variant="breathe" accentColor="#6D58A8" />
          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 ${activeTipMeta.iconWrap}`}>
                  <TipIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h2
                    id="health-tip-heading"
                    className="font-display text-base md:text-lg font-extrabold text-[#262038] dark:text-[#F4EFFB]"
                  >
                    Lời khuyên sức khoẻ
                  </h2>
                  <p className="text-[11px] font-medium text-[#6A5E82] dark:text-[#B5A9CC] truncate">
                    {tipResult.reason}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleNextTip}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-full text-[#5B4695] dark:text-[#DFD5F5] bg-[#EDE7F8] dark:bg-[#34294D] hover:bg-[#E1D7F4] dark:hover:bg-[#41335F] transition-colors whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Đổi lời khuyên
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-[#EFEAF7] dark:border-[#352A4A]">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className={`inline-flex items-center px-2.5 py-0.5 text-[11px] font-bold rounded-full ${activeTipMeta.badge}`}>
                  {tipResult.tip.categoryLabel}
                </span>
                {tipResult.isPersonalized && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#276652] dark:text-[#86DAB8]">
                    <HeartPulse className="w-3.5 h-3.5" />
                    Dành riêng cho bạn
                  </span>
                )}
              </div>

              <h3 className="font-display text-base md:text-lg font-bold text-[#2D233E] dark:text-[#F1ECF9]">
                {tipResult.tip.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#584F70] dark:text-[#C5BCD9]">
                {tipResult.tip.advice}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
