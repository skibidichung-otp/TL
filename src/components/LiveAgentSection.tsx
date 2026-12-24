import {
  AlertTriangle,
  Bell,
  BookOpenText,
  ChevronDown,
  ChevronUp,
  CloudRain,
  Flower2,
  Frown,
  Leaf,
  Meh,
  RefreshCw,
  RotateCcw,
  Send,
  SlidersHorizontal,
  Smile,
  Sun,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import nightMoonStarsBg from "../assets/images/scenic_night_moon_stars_1798100632264.jpg";
import skyCloudsBg from "../assets/images/scenic_sky_clouds_1798100078351.jpg";
import {
  MASCOT_IMAGE,
  MOOD_OPTIONS,
  resolveAiPersonality,
  resolveAiRole,
} from "../data/wellnessData";
import type {
  ChatMessage,
  ChatThemeId,
  IntentType,
  MoodScore,
  SessionMemory,
  SuggestedReminder,
  UserProfile,
} from "../types";
import { CardCornerDecor, themeToDecorVariant } from "./CardCornerDecor";
import { CompanionModal } from "./CompanionModal";

const INTENT_LABELS: Record<IntentType, string> = {
  listening: "Lắng nghe",
  coping: "Quản lý cảm xúc",
  habit: "Thói quen tốt",
  reminder: "Nhắc lịch",
  knowledge: "Kiến thức tâm lý",
  escalation: "Chuyển hướng an toàn",
};

const QUICK_PROMPTS = [
  "Mình hơi mệt và khó ngủ mấy hôm nay",
  "Gợi ý giúp mình cách bình tĩnh lại ngay",
  "Nhắc mình 22h30 đi ngủ sớm nhé",
  "Mình muốn tâm sự một chút về việc học",
];

const CHAT_THEMES: Array<{
  id: ChatThemeId;
  label: string;
  desc: string;
  icon: typeof Flower2;
}> = [
  { id: "cozy", label: "Oải hương", desc: "Tím pastel hoa bay nhẹ nhàng", icon: Flower2 },
  { id: "zen", label: "Giấy kem", desc: "Tông giấy ấm tối giản kiểu nhật ký", icon: BookOpenText },
  { id: "meadow", label: "Vườn nắng", desc: "Mây xanh & lá non tươi sáng", icon: Leaf },
];

interface CozyThemeTokens {
  scrim: string;
  bannerBg: string;
  bannerBorder: string;
  kickerText: string;
  switcherTrack: string;
  switcherActiveBtn: string;
  cardBg: string;
  cardBorder: string;
  headerBg: string;
  headerBorder: string;
  headingText: string;
  subText: string;
  accentText: string;
  avatarBg: string;
  avatarBorder: string;
  primaryBtn: string;
  softBtn: string;
  softBtnHover: string;
  userBubble: string;
  botBubble: string;
  botStreamBg: string;
  reminderBorder: string;
  reminderBtn: string;
  inputWrapBg: string;
  inputBorder: string;
  inputFocus: string;
  quickBtn: string;
  progressTrack: string;
  progressFill: string;
  memoryBox: string;
  divider: string;
  pulseDot: string;
}

const THEME_TOKENS: Record<ChatThemeId, CozyThemeTokens> = {
  cozy: {
    scrim:
      "from-[#EBF5FC]/45 via-[#F6F2FA]/60 to-[#F6F3FA] dark:from-[#0E1326]/32 dark:via-[#161529]/56 dark:to-[#181322]/90",
    bannerBg:
      "bg-gradient-to-r from-[#F6EEFC]/95 via-[#FBF1F7]/95 to-[#EEF7F3]/95 dark:from-[#2B203D]/95 dark:via-[#2D2038]/95 dark:to-[#1F2D2C]/95",
    bannerBorder: "border-[#E5D8F4] dark:border-[#43355C]",
    kickerText: "text-[#6D58A8] dark:text-[#C4B2F0]",
    switcherTrack:
      "bg-white/85 dark:bg-[#1E172B]/90 border-[#DFD5EF] dark:border-[#3D3157]",
    switcherActiveBtn: "bg-[#6D58A8] text-white shadow-sm",
    cardBg: "bg-white/95 dark:bg-[#231C31]/95",
    cardBorder: "border-[#E4DBF2] dark:border-[#3A2F50]",
    headerBg: "bg-[#FBF9FE] dark:bg-[#1D172B]",
    headerBorder: "border-[#EFEAF7] dark:border-[#352A4A]",
    headingText: "text-[#2D233E] dark:text-[#F1ECF9]",
    subText: "text-[#61547A] dark:text-[#BEB3D4]",
    accentText: "text-[#5B4695] dark:text-[#C9B7F2]",
    avatarBg: "bg-[#EDE7F8] dark:bg-[#2F2544]",
    avatarBorder: "border-white dark:border-[#3E3256]",
    primaryBtn: "bg-[#6D58A8] hover:bg-[#5B4695]",
    softBtn: "text-[#5B4695] dark:text-[#DFD5F5] bg-[#EDE7F8] dark:bg-[#34294D]",
    softBtnHover: "hover:bg-[#E1D7F4] dark:hover:bg-[#41335F]",
    userBubble: "bg-[#6D58A8] text-white rounded-[22px] rounded-br-md",
    botBubble:
      "bg-[#F4F0FA] dark:bg-[#2C233F] text-[#2D233E] dark:text-[#EFEAF9] border border-[#E8E0F4] dark:border-[#40335A] rounded-[22px] rounded-bl-md",
    botStreamBg:
      "bg-[#FBF9FE] dark:bg-[#231C31] bg-[radial-gradient(#E8DDF6_1px,transparent_1px)] dark:bg-[radial-gradient(#342A4B_1px,transparent_1px)] [background-size:18px_18px]",
    reminderBorder: "border-[#DCD0F0] dark:border-[#493B66]",
    reminderBtn:
      "text-[#5B4695] dark:text-[#EFEAF9] bg-white dark:bg-[#3A2E57] border-[#CFC0E6] dark:border-[#5D4C85] hover:bg-[#EDE7F8] dark:hover:bg-[#493A6E]",
    inputWrapBg: "bg-[#FBF9FE] dark:bg-[#1D172B]",
    inputBorder: "border-[#DFD5EF] dark:border-[#3E3356]",
    inputFocus: "focus-within:border-[#6D58A8] dark:focus-within:border-[#9E87D9]",
    quickBtn:
      "text-[#47386E] dark:text-[#DED5F2] bg-white/90 dark:bg-[#1B1528] border-[#E4DBF2] dark:border-[#372C4C] hover:bg-[#EDE7F8] dark:hover:bg-[#2F2544] hover:border-[#C7B6E6] dark:hover:border-[#6E5AA3]",
    progressTrack: "bg-[#EFEAF7] dark:bg-[#191424]",
    progressFill: "bg-[#8A74C4]",
    memoryBox: "bg-[#F6F3FA] dark:bg-[#1B1528]",
    divider: "border-[#EFEAF7] dark:border-[#352A4A]",
    pulseDot: "bg-[#6D58A8] dark:bg-[#B9A4EB]",
  },
  zen: {
    scrim:
      "from-[#EAF4FC]/45 via-[#FAF2E5]/65 to-[#F6F3FA] dark:from-[#0E1326]/34 dark:via-[#1B181A]/58 dark:to-[#181322]/90",
    bannerBg:
      "bg-gradient-to-r from-[#FFF9EE]/95 via-[#FFF6E6]/95 to-[#F9EFE0]/95 dark:from-[#2C251F]/95 dark:via-[#27201B]/95 dark:to-[#241E1A]/95",
    bannerBorder: "border-[#E9DCC5] dark:border-[#4A3E31]",
    kickerText: "text-[#9A6A2F] dark:text-[#E9C186]",
    switcherTrack:
      "bg-[#FFFDF8]/90 dark:bg-[#1F1A15]/90 border-[#E4D5BB] dark:border-[#4A3E31]",
    switcherActiveBtn: "bg-[#9A6A2F] text-white shadow-sm",
    cardBg: "bg-[#FFFDF8]/95 dark:bg-[#241E1A]/95",
    cardBorder: "border-[#E7D8BF] dark:border-[#463A2E]",
    headerBg: "bg-[#FBF4E7] dark:bg-[#1E1915]",
    headerBorder: "border-[#ECE0CB] dark:border-[#3E3328]",
    headingText: "text-[#3B2E22] dark:text-[#F6EDE0]",
    subText: "text-[#745F48] dark:text-[#CBBBA3]",
    accentText: "text-[#8F6028] dark:text-[#EDC58B]",
    avatarBg: "bg-[#F4E6CE] dark:bg-[#3A2F24]",
    avatarBorder: "border-[#FFF9EE] dark:border-[#534436]",
    primaryBtn: "bg-[#9A6A2F] hover:bg-[#825723]",
    softBtn: "text-[#7C5220] dark:text-[#F0D3A8] bg-[#F5E8D2] dark:bg-[#3A2F24]",
    softBtnHover: "hover:bg-[#EBDAC0] dark:hover:bg-[#493B2E]",
    userBubble: "bg-[#9A6A2F] text-white rounded-[18px] rounded-br-sm shadow-sm",
    botBubble:
      "bg-[#FFFBF2] dark:bg-[#2D251F] text-[#3B2E22] dark:text-[#F5EBDC] border border-dashed border-[#DFCAA8] dark:border-[#544637] rounded-[18px] rounded-bl-sm",
    botStreamBg:
      "bg-[#FFFDF8] dark:bg-[#211C18] bg-[linear-gradient(to_bottom,transparent_27px,rgba(218,197,164,0.28)_28px)] dark:bg-[linear-gradient(to_bottom,transparent_27px,rgba(120,98,74,0.22)_28px)] [background-size:100%_28px]",
    reminderBorder: "border-[#E3D0B1] dark:border-[#524435]",
    reminderBtn:
      "text-[#7C5220] dark:text-[#F5EBDC] bg-white dark:bg-[#3A2F24] border-[#DBC4A0] dark:border-[#63513E] hover:bg-[#F5E8D2] dark:hover:bg-[#493B2E]",
    inputWrapBg: "bg-[#FBF4E7] dark:bg-[#1E1915]",
    inputBorder: "border-[#E2D2B6] dark:border-[#493C2F]",
    inputFocus: "focus-within:border-[#9A6A2F] dark:focus-within:border-[#DDA967]",
    quickBtn:
      "text-[#5C462E] dark:text-[#EADCC6] bg-[#FFFDF8]/95 dark:bg-[#2B231C] border-[#E4D4B8] dark:border-[#473B2E] hover:bg-[#F6EAD5] dark:hover:bg-[#372D24]",
    progressTrack: "bg-[#F2E7D3] dark:bg-[#1B1612]",
    progressFill: "bg-[#C28D47]",
    memoryBox: "bg-[#FAF2E4] dark:bg-[#1E1915]",
    divider: "border-[#ECE0CB] dark:border-[#3E3328]",
    pulseDot: "bg-[#9A6A2F] dark:bg-[#E9C186]",
  },
  meadow: {
    scrim:
      "from-[#E5F4FC]/42 via-[#EEF8F5]/60 to-[#F6F3FA] dark:from-[#0E1326]/32 dark:via-[#142026]/56 dark:to-[#181322]/90",
    bannerBg:
      "bg-gradient-to-r from-[#EAF7FD]/95 via-[#EFFAF4]/95 to-[#F4FBE9]/95 dark:from-[#1B2C38]/95 dark:via-[#1C2F2B]/95 dark:to-[#1F2D22]/95",
    bannerBorder: "border-[#C6E6DC] dark:border-[#30544A]",
    kickerText: "text-[#276652] dark:text-[#86DAB8]",
    switcherTrack:
      "bg-white/85 dark:bg-[#172622]/90 border-[#BFE2D4] dark:border-[#355A4F]",
    switcherActiveBtn: "bg-[#2C7A64] text-white shadow-sm",
    cardBg: "bg-[#FCFEFD]/95 dark:bg-[#1B2A26]/95",
    cardBorder: "border-[#CBE6DA] dark:border-[#305248]",
    headerBg: "bg-gradient-to-r from-[#EAF7FC] to-[#EEF9F3] dark:from-[#182630] dark:to-[#182925]",
    headerBorder: "border-[#D2ECE1] dark:border-[#2C4B42]",
    headingText: "text-[#1D3B30] dark:text-[#ECF8F2]",
    subText: "text-[#496B5E] dark:text-[#A8C9BC]",
    accentText: "text-[#276652] dark:text-[#7AD1B3]",
    avatarBg: "bg-[#E2F3EC] dark:bg-[#223E35]",
    avatarBorder: "border-white dark:border-[#355D51]",
    primaryBtn: "bg-[#2C7A64] hover:bg-[#226350]",
    softBtn: "text-[#276652] dark:text-[#DCF5EB] bg-[#E2F3EC] dark:bg-[#24443B]",
    softBtnHover: "hover:bg-[#D1ECE1] dark:hover:bg-[#2E5449]",
    userBubble: "bg-[#2C7A64] text-white rounded-[22px] rounded-br-md shadow-sm",
    botBubble:
      "bg-[#EEF9F4] dark:bg-[#213B34] text-[#1D3B30] dark:text-[#E9F7F1] border border-[#C6E4D7] dark:border-[#34594E] rounded-[22px] rounded-bl-md",
    botStreamBg:
      "bg-gradient-to-b from-[#F4FBFE] via-[#FAFEFC] to-[#F3FBF4] dark:from-[#17232C] dark:via-[#182624] dark:to-[#18261E]",
    reminderBorder: "border-[#C3E1D4] dark:border-[#365B50]",
    reminderBtn:
      "text-[#276652] dark:text-[#E8F6F0] bg-white dark:bg-[#284840] border-[#ADD6C6] dark:border-[#437063] hover:bg-[#E1F3EC] dark:hover:bg-[#31564C]",
    inputWrapBg: "bg-[#F2FAF6] dark:bg-[#172521]",
    inputBorder: "border-[#C2E2D4] dark:border-[#34594F]",
    inputFocus: "focus-within:border-[#2C7A64] dark:focus-within:border-[#6AC4A4]",
    quickBtn:
      "text-[#23473B] dark:text-[#D5ECE3] bg-white/90 dark:bg-[#1B2D28] border-[#CBE5DA] dark:border-[#2E4F45] hover:bg-[#E2F3EC] dark:hover:bg-[#243E37]",
    progressTrack: "bg-[#E2F2EB] dark:bg-[#162320]",
    progressFill: "bg-gradient-to-r from-[#57BA6A] to-[#4AA9C9]",
    memoryBox: "bg-[#F1F9F6] dark:bg-[#1A2D28]",
    divider: "border-[#D7EDE3] dark:border-[#2C4B42]",
    pulseDot: "bg-[#2C7A64] dark:bg-[#7AD1B3]",
  },
};

function getMoodIcon(score: MoodScore) {
  switch (score) {
    case 1:
      return CloudRain;
    case 2:
      return Frown;
    case 3:
      return Meh;
    case 4:
      return Smile;
    case 5:
      return Sun;
  }
}

function BannerDecoration({ theme }: { theme: ChatThemeId }) {
  if (theme === "zen") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 120 84"
        className="pointer-events-none select-none absolute right-2 top-0 w-28 h-20 opacity-55 dark:opacity-30 hidden sm:block"
      >
        <path d="M22 68 Q62 56 102 68" stroke="#D9B98A" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
        <path
          d="M78 14 L81 24 L91 27 L81 30 L78 40 L75 30 L65 27 L75 24 Z"
          fill="#EBC993"
        />
        <circle cx="48" cy="24" r="3.5" fill="#DFBB85" />
        <circle cx="100" cy="40" r="2.8" fill="#E8CA9D" />
      </svg>
    );
  }

  if (theme === "meadow") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 140 84"
        className="pointer-events-none select-none absolute right-0 top-0 w-32 h-20 opacity-65 dark:opacity-35 hidden sm:block"
      >
        <ellipse cx="96" cy="24" rx="22" ry="9" fill="#FFFFFF" opacity="0.85" />
        <circle cx="88" cy="19" r="9" fill="#FFFFFF" opacity="0.9" />
        <circle cx="102" cy="18" r="10" fill="#FFFFFF" opacity="0.9" />
        <path d="M40 76 Q66 56 118 64" stroke="#68B88A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        <ellipse cx="64" cy="60" rx="8" ry="4" transform="rotate(-24 64 60)" fill="#7AD19D" />
        <ellipse cx="86" cy="59" rx="8" ry="4" transform="rotate(-14 86 59)" fill="#62BF8F" />
        <circle cx="116" cy="58" r="4" fill="#FFD970" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 90"
      className="pointer-events-none select-none absolute -right-1 -top-2 w-28 h-22 opacity-60 dark:opacity-30 hidden sm:block"
    >
      <g transform="translate(82 30)">
        <circle cx="0" cy="-12" r="9" fill="#DFCEF6" />
        <circle cx="11" cy="-3.5" r="9" fill="#E5D5F8" />
        <circle cx="6.8" cy="9.5" r="9" fill="#DFCEF6" />
        <circle cx="-6.8" cy="9.5" r="9" fill="#E5D5F8" />
        <circle cx="-11" cy="-3.5" r="9" fill="#DFCEF6" />
        <circle cx="0" cy="0" r="5.5" fill="#F8E2A5" />
      </g>
      <g transform="translate(46 58) scale(0.68)">
        <circle cx="0" cy="-12" r="9" fill="#F4CFE0" />
        <circle cx="11" cy="-3.5" r="9" fill="#F7D8E6" />
        <circle cx="6.8" cy="9.5" r="9" fill="#F4CFE0" />
        <circle cx="-6.8" cy="9.5" r="9" fill="#F7D8E6" />
        <circle cx="-11" cy="-3.5" r="9" fill="#F4CFE0" />
        <circle cx="0" cy="0" r="5.5" fill="#F8E6B0" />
      </g>
    </svg>
  );
}

interface LiveAgentSectionProps {
  userProfile: UserProfile;
  chatTheme: ChatThemeId;
  messages: ChatMessage[];
  memory: SessionMemory;
  draftInput: string;
  comfortQuote: string;
  isLoading: boolean;
  streamingReply: string;
  errorMessage: string;
  memoryJustUpdated: boolean;
  todayMood: MoodScore | null;
  levelInfo: { level: number; title: string; currentExp: number; nextExp: number; percent: number };
  onDraftChange: (value: string) => void;
  onSendMessage: (text?: string) => void;
  onAddReminder: (reminder: SuggestedReminder, source: "ai" | "manual") => void;
  onResetSession: () => void;
  onQuickMood: (score: MoodScore) => void;
  onSaveCompanion: (aiRole: string, aiPersonality: string, aiCustomNote: string) => void;
  onChangeChatTheme: (theme: ChatThemeId) => void;
  onNextQuote: () => void;
  onOpenTracker: () => void;
  onOpenTrackerQuests: () => void;
  onOpenGames: () => void;
  onOpenProfile: () => void;
}

export function LiveAgentSection({
  userProfile,
  chatTheme,
  messages,
  memory,
  draftInput,
  comfortQuote,
  isLoading,
  streamingReply,
  errorMessage,
  memoryJustUpdated,
  todayMood,
  levelInfo,
  onDraftChange,
  onSendMessage,
  onAddReminder,
  onResetSession,
  onQuickMood,
  onSaveCompanion,
  onChangeChatTheme,
  onNextQuote,
  onOpenTracker,
  onOpenTrackerQuests,
  onOpenGames,
}: LiveAgentSectionProps) {
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const [mascotError, setMascotError] = useState(false);
  const [bgError, setBgError] = useState(false);
  const [showMemoryDetails, setShowMemoryDetails] = useState(true);
  const [showCompanionModal, setShowCompanionModal] = useState(false);

  const activeRole = resolveAiRole(userProfile.aiRole);
  const activePersonality = resolveAiPersonality(userProfile.aiPersonality);
  const t = THEME_TOKENS[chatTheme] ?? THEME_TOKENS.cozy;

  useEffect(() => {
    if (messages.length > 0 || isLoading || streamingReply) {
      scrollEndRef.current?.scrollIntoView({
        behavior: streamingReply ? "auto" : "smooth",
        block: "nearest",
      });
    }
  }, [messages.length, isLoading, streamingReply]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftInput.trim() || isLoading) return;
    onSendMessage();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (draftInput.trim() && !isLoading) {
        onSendMessage();
      }
    }
  };

  const hasCrisisMessage = messages.some(
    (m) => m.role === "assistant" && (m.riskLevel === "crisis" || m.intent === "escalation")
  );

  const hasMemoryData =
    Boolean(memory.mood) ||
    Boolean(memory.sleepIssue) ||
    Boolean(memory.mainStressor) ||
    memory.preferredActivities.length > 0 ||
    memory.keyFacts.length > 0;

  return (
    <div className="relative w-full min-h-[calc(100vh-120px)] overflow-hidden">
      {!bgError && (
        <>
          <img
            src={skyCloudsBg}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="block dark:hidden absolute inset-0 w-full h-full object-cover pointer-events-none select-none opacity-75"
          />
          <img
            src={nightMoonStarsBg}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            onError={() => setBgError(true)}
            className="hidden dark:block absolute inset-0 w-full h-full object-cover pointer-events-none select-none opacity-75"
          />
        </>
      )}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-gradient-to-b pointer-events-none transition-colors duration-700 ${t.scrim}`}
      />

      <div className="relative z-10 max-w-[1160px] mx-auto px-4 md:px-6 pt-5 pb-24 sm:pb-10 space-y-5">
      {/* Top Banner + 3 Decorative Style Switcher (keeps Góc Cozy layout across all 3!) */}
      <div
        className={`relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 rounded-[26px] border soft-card px-5 py-4 transition-colors duration-300 ${t.bannerBg} ${t.bannerBorder}`}
      >
        <BannerDecoration theme={chatTheme} />

        <div className="relative z-10 min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className={`text-[11px] font-bold ${t.kickerText}`}>
              Câu cổ vũ dịu dàng dành cho {userProfile.userPronoun}
            </p>
            <button
              type="button"
              onClick={onNextQuote}
              title="Xem thêm câu cổ vũ khác"
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-semibold rounded-full transition-colors whitespace-nowrap ${t.softBtn} ${t.softBtnHover}`}
            >
              <RefreshCw className="w-3 h-3" />
              Đổi câu cổ vũ
            </button>
          </div>
          <p className={`mt-1 font-display text-sm md:text-base font-bold leading-snug ${t.headingText}`}>
            “{comfortQuote}”
          </p>
        </div>

        <div className="relative z-10 shrink-0 flex flex-col sm:flex-row sm:items-center gap-2">
          <span className={`text-[11px] font-semibold whitespace-nowrap ${t.subText}`}>
            Trang trí:
          </span>
          <div
            role="group"
            aria-label="Chọn phong cách trang trí góc Cozy"
            className={`inline-flex items-center gap-1 p-1 rounded-full border backdrop-blur-sm transition-colors duration-200 shadow-xs ${t.switcherTrack}`}
          >
            {CHAT_THEMES.map((theme) => {
              const Icon = theme.icon;
              const active = chatTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => onChangeChatTheme(theme.id)}
                  title={theme.desc}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-full transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? t.switcherActiveBtn
                      : `${t.subText} hover:text-[#2D233E] dark:hover:text-[#F1ECF9]`
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {theme.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Unified Góc Cozy 2-Column Layout with Switchable Decorative Style */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Main Cozy Chat Card */}
        <div
          className={`lg:col-span-8 rounded-[28px] backdrop-blur-sm border soft-card flex flex-col min-h-[540px] md:min-h-[600px] overflow-hidden transition-colors duration-300 ${t.cardBg} ${t.cardBorder}`}
        >
          <div
            className={`px-5 py-4 border-b flex flex-wrap items-center justify-between gap-3 transition-colors duration-300 ${t.headerBg} ${t.headerBorder}`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-11 h-11 rounded-full overflow-hidden border-2 shadow-sm shrink-0 ${t.avatarBg} ${t.avatarBorder}`}
              >
                {!mascotError ? (
                  <img
                    src={MASCOT_IMAGE}
                    alt="SereneMind"
                    referrerPolicy="no-referrer"
                    onError={() => setMascotError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className={`w-full h-full flex items-center justify-center text-sm font-bold ${t.accentText}`}>
                    SM
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <h1 className={`font-display text-lg font-bold truncate ${t.headingText}`}>
                  Trò chuyện cùng SereneMind
                </h1>
                <p className={`text-xs truncate ${t.subText}`}>
                  {activeRole.label} · {activePersonality.label}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShowCompanionModal(true)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-full transition-colors whitespace-nowrap shrink-0 ${t.softBtn} ${t.softBtnHover}`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Tuỳ chỉnh AI
              </button>
              <button
                type="button"
                onClick={onResetSession}
                aria-label="Làm mới cuộc trò chuyện"
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 ${t.subText} bg-black/[0.04] dark:bg-white/[0.07] hover:bg-black/[0.08] dark:hover:bg-white/[0.12]`}
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Làm mới
              </button>
            </div>
          </div>

          {hasCrisisMessage && (
            <div
              role="alert"
              className="mx-4 mt-3 p-4 rounded-2xl bg-[#FCEAEA] dark:bg-[#3B1E26] border border-[#E9C0C0] dark:border-[#6F3643] text-[#7E2A2A] dark:text-[#F8C9D0] text-sm"
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                <div>
                  <p className="font-bold">Bạn không phải đối mặt một mình đâu</p>
                  <p className="mt-1 text-xs leading-relaxed">
                    SereneMind không thể chẩn đoán y khoa hay gợi ý thuốc. Khi cần hỗ trợ khẩn cấp, hãy
                    nhắn cho người thân, phòng tư vấn tâm lý trường, gọi <strong>Tổng đài 111</strong>{" "}
                    (24/7 miễn phí) hoặc <strong>Cấp cứu 115</strong>.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Decorated Cozy Chat messages stream */}
          <div className={`flex-1 overflow-y-auto px-4 md:px-6 py-5 space-y-4 max-h-[430px] transition-colors duration-300 ${t.botStreamBg}`}>
            {messages.length === 0 && !isLoading ? (
              <div className="py-5 flex flex-col items-center text-center max-w-md mx-auto">
                <div
                  className={`w-24 h-24 rounded-full overflow-hidden border-4 shadow-md animate-float-gentle ${t.avatarBg} ${t.avatarBorder}`}
                >
                  {!mascotError ? (
                    <img
                      src={MASCOT_IMAGE}
                      alt="Nhân vật đồng hành SereneMind"
                      referrerPolicy="no-referrer"
                      onError={() => setMascotError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className={`w-full h-full flex items-center justify-center font-display text-2xl font-bold ${t.accentText}`}>
                      SM
                    </div>
                  )}
                </div>
                <h2 className={`mt-4 font-display text-xl font-bold ${t.headingText}`}>
                  Chào {userProfile.displayName || userProfile.userPronoun}, hôm nay{" "}
                  {userProfile.userPronoun} thấy sao?
                </h2>
                <p className={`mt-1.5 text-sm leading-relaxed ${t.subText}`}>
                  Hiện {userProfile.botPronoun} đang đồng hành với vai{" "}
                  <strong className={t.accentText}>{activeRole.label}</strong>{" "}
                  ({activePersonality.label.toLowerCase()}). Kể cho {userProfile.botPronoun} nghe hoặc
                  chọn nhanh gợi ý bên dưới nhé.
                </p>

                <div className="mt-5 w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {QUICK_PROMPTS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => onSendMessage(q)}
                      disabled={isLoading}
                      className={`px-4 py-3 text-left text-xs font-medium leading-relaxed border rounded-2xl transition-colors ${t.quickBtn}`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => {
                const isUser = msg.role === "user";
                const isEscalation =
                  !isUser && (msg.riskLevel === "crisis" || msg.intent === "escalation");
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                  >
                    <div
                      className={`flex items-end gap-2 max-w-[90%] md:max-w-[82%] ${
                        isUser ? "flex-row-reverse" : ""
                      }`}
                    >
                      {!isUser && (
                        <div
                          className={`w-7 h-7 rounded-full overflow-hidden border shrink-0 mb-1 hidden sm:block ${t.avatarBg} ${t.cardBorder}`}
                        >
                          {!mascotError && (
                            <img
                              src={MASCOT_IMAGE}
                              alt=""
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          )}
                        </div>
                      )}

                      <div
                        className={`px-4 py-3 text-sm leading-[1.65] whitespace-pre-wrap ${
                          isUser
                            ? t.userBubble
                            : isEscalation
                              ? "bg-[#FCEAEA] dark:bg-[#3B1E26] text-[#5C1D1D] dark:text-[#F8C9D0] border border-[#E9C0C0] dark:border-[#6F3643] rounded-[22px] rounded-bl-md"
                              : t.botBubble
                        }`}
                      >
                        {msg.content}

                        {!isUser && msg.suggestedReminder && (
                          <div className={`mt-3 pt-3 border-t flex flex-wrap items-center justify-between gap-2.5 ${t.reminderBorder}`}>
                            <div className="text-xs">
                              <p className={`font-bold ${t.headingText}`}>
                                {msg.suggestedReminder.title}
                              </p>
                              <p className={t.subText}>
                                {msg.suggestedReminder.timeLabel} · {msg.suggestedReminder.category}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                onAddReminder(msg.suggestedReminder!, "ai");
                                onOpenTrackerQuests();
                              }}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold border rounded-full transition-colors whitespace-nowrap shrink-0 ${t.reminderBtn}`}
                            >
                              <Bell className="w-3.5 h-3.5" />
                              Thêm nhiệm vụ
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className={`mt-1 px-2 flex flex-wrap items-center gap-x-2 text-[11px] ${t.subText}`}>
                      <span className="tabular-nums">{msg.timestamp}</span>
                      {!isUser && msg.intent && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{INTENT_LABELS[msg.intent]}</span>
                        </>
                      )}
                    </div>
                  </div>
                );
              })
            )}

            {isLoading && (
              <div className="flex items-end gap-2 max-w-[90%] md:max-w-[82%]">
                <div
                  className={`w-7 h-7 rounded-full overflow-hidden border shrink-0 mb-1 hidden sm:block ${t.avatarBg} ${t.cardBorder}`}
                >
                  {!mascotError && (
                    <img
                      src={MASCOT_IMAGE}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <div className={`px-4 py-3 text-sm leading-[1.65] whitespace-pre-wrap ${t.botBubble}`}>
                  {streamingReply ? (
                    <span>
                      {streamingReply}
                      <span className={`inline-block w-1.5 h-3.5 ml-1 align-middle rounded-full animate-pulse ${t.pulseDot}`} />
                    </span>
                  ) : (
                    <span className={t.subText}>SereneMind đang nhắn lại ngay...</span>
                  )}
                </div>
              </div>
            )}

            {errorMessage && (
              <div
                role="alert"
                className="p-3.5 rounded-2xl bg-[#FCEAEA] dark:bg-[#3B1E26] border border-[#E9C0C0] dark:border-[#6F3643] text-xs text-[#7E2A2A] dark:text-[#F8C9D0] leading-relaxed"
              >
                <p className="font-bold">Chưa gửi được tin nhắn</p>
                <p className="mt-0.5">{errorMessage}</p>
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className={`p-3.5 md:p-4 border-t transition-colors duration-300 ${t.inputWrapBg} ${t.headerBorder}`}
          >
            <div
              className={`flex items-end gap-2.5 bg-white dark:bg-[#251E35] border rounded-[24px] p-1.5 pl-4 transition-colors ${t.inputBorder} ${t.inputFocus}`}
            >
              <label htmlFor="agent-chat-input" className="sr-only">
                Nhập tin nhắn gửi SereneMind
              </label>
              <textarea
                id="agent-chat-input"
                rows={1}
                value={draftInput}
                onChange={(e) => onDraftChange(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Nhắn gì đó với ${activeRole.label.toLowerCase()}...`}
                className="flex-1 resize-none py-2 text-sm text-[#2D233E] dark:text-[#F1ECF9] placeholder:text-[#8E81A5] dark:placeholder:text-[#8B7DA6] bg-transparent focus:outline-none max-h-28"
              />
              <button
                type="submit"
                disabled={isLoading || !draftInput.trim()}
                aria-label="Gửi tin nhắn"
                className={`inline-flex items-center justify-center w-10 h-10 rounded-full text-white soft-btn disabled:opacity-40 disabled:shadow-none disabled:cursor-not-allowed transition-all shrink-0 ${t.primaryBtn}`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <p className={`mt-2 text-center text-[11px] ${t.subText}`}>
              SereneMind hỗ trợ lắng nghe và gợi ý thói quen tốt · Không thay thế bác sĩ chuyên khoa
            </p>
          </form>
        </div>

        {/* Right Cozy Companion & Short-Term Memory Column */}
        <div className="lg:col-span-4 space-y-4">
          {/* Companion Level & Quick Mood Check-In Card */}
          <div className={`relative overflow-hidden rounded-[28px] backdrop-blur-sm border soft-card p-5 transition-colors duration-300 ${t.cardBg} ${t.cardBorder}`}>
            <CardCornerDecor variant={themeToDecorVariant(chatTheme)} />
            <div className="relative z-10">
            <div className="flex items-center gap-3.5">
              <div className={`w-14 h-14 rounded-2xl overflow-hidden border-2 shrink-0 ${t.avatarBg} ${t.cardBorder}`}>
                {!mascotError ? (
                  <img
                    src={MASCOT_IMAGE}
                    alt="Bạn đồng hành SereneMind"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className={`w-full h-full flex items-center justify-center font-bold ${t.accentText}`}>
                    SM
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-xs font-semibold tabular-nums ${t.kickerText}`}>
                  Cấp {levelInfo.level} · {levelInfo.title}
                </p>
                <div className={`mt-2 h-2.5 w-full rounded-full overflow-hidden ${t.progressTrack}`}>
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${t.progressFill}`}
                    style={{ width: `${Math.max(8, levelInfo.percent)}%` }}
                  />
                </div>
                <p className={`mt-1 text-[11px] tabular-nums ${t.subText}`}>
                  {levelInfo.currentExp} / {levelInfo.nextExp} điểm bình yên
                </p>
              </div>
            </div>

            <div className={`mt-4 pt-3.5 border-t flex items-center justify-between gap-2 ${t.divider}`}>
              <div className="min-w-0">
                <p className={`text-[11px] ${t.subText}`}>Phong cách đồng hành</p>
                <p className={`text-xs font-bold truncate ${t.headingText}`}>
                  {activeRole.label} · {activePersonality.label}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCompanionModal(true)}
                className={`px-3 py-1.5 text-[11px] font-bold rounded-full transition-colors whitespace-nowrap shrink-0 ${t.softBtn} ${t.softBtnHover}`}
              >
                Đổi vai & tính cách
              </button>
            </div>

            <div className={`mt-4 pt-4 border-t ${t.divider}`}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className={`text-xs font-bold ${t.headingText}`}>
                  Điểm danh tâm trạng hôm nay
                </p>
                <button
                  type="button"
                  onClick={onOpenTracker}
                  className={`text-[11px] font-semibold hover:underline ${t.kickerText}`}
                >
                  Xem biểu đồ
                </button>
              </div>

              <div className="grid grid-cols-5 gap-1.5">
                {MOOD_OPTIONS.map((opt) => {
                  const Icon = getMoodIcon(opt.score);
                  const active = todayMood === opt.score;
                  return (
                    <button
                      key={opt.score}
                      type="button"
                      onClick={() => onQuickMood(opt.score)}
                      aria-label={opt.label}
                      className={`flex flex-col items-center justify-center gap-1 py-2.5 px-1 rounded-2xl border transition-all min-h-[58px] ${
                        active
                          ? `${opt.activeBg} text-white border-transparent scale-[1.03]`
                          : `${opt.bg} dark:bg-[#1B1528] ${opt.text} dark:text-[#D1C6E6] border-transparent hover:border-[#CFC0E6] dark:hover:border-[#6E5AA3]`
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="text-[10px] font-semibold leading-none text-center">
                        {opt.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={`mt-4 pt-3 border-t flex items-center justify-between gap-2 ${t.divider}`}>
              <span className={`text-xs ${t.subText}`}>Muốn giải tỏa căng thẳng nhanh?</span>
              <button
                type="button"
                onClick={onOpenGames}
                className={`px-3 py-1.5 text-xs font-bold rounded-full transition-colors whitespace-nowrap ${t.softBtn} ${t.softBtnHover}`}
              >
                Chơi minigame
              </button>
            </div>
            </div>
          </div>

          {/* Short-Term Session Memory Card */}
          <div className={`relative overflow-hidden rounded-[28px] backdrop-blur-sm border soft-card p-5 transition-colors duration-300 ${t.cardBg} ${t.cardBorder}`}>
            <CardCornerDecor variant={themeToDecorVariant(chatTheme)} />
            <div className="relative z-10">
            <button
              type="button"
              onClick={() => setShowMemoryDetails((v) => !v)}
              className="w-full flex items-center justify-between gap-2 text-left"
            >
              <div>
                <h2 className={`font-display text-sm font-bold ${t.headingText}`}>
                  Bộ nhớ ngắn hạn phiên này
                </h2>
                <p className={`text-[11px] ${t.subText}`}>
                  {memoryJustUpdated ? "Vừa cập nhật từ tin nhắn mới" : "Tự nhớ ngữ cảnh khi trò chuyện"}
                </p>
              </div>
              {showMemoryDetails ? (
                <ChevronUp className={`w-4 h-4 ${t.subText}`} />
              ) : (
                <ChevronDown className={`w-4 h-4 ${t.subText}`} />
              )}
            </button>

            {showMemoryDetails && (
              <div className={`mt-3 pt-3 border-t ${t.divider}`}>
                {!hasMemoryData ? (
                  <p className={`text-xs leading-relaxed ${t.subText}`}>
                    Chưa có ghi nhớ mới. Khi bạn kể về giấc ngủ, áp lực học tập hay sở thích, SereneMind
                    sẽ lưu lại gọn gàng ở đây.
                  </p>
                ) : (
                  <dl className="space-y-2.5 text-xs">
                    {memory.mood && (
                      <div className={`rounded-2xl px-3.5 py-2.5 ${t.memoryBox}`}>
                        <dt className={`text-[11px] ${t.subText}`}>Tâm trạng</dt>
                        <dd className={`font-semibold mt-0.5 ${t.headingText}`}>{memory.mood}</dd>
                      </div>
                    )}
                    {memory.mainStressor && (
                      <div className={`rounded-2xl px-3.5 py-2.5 ${t.memoryBox}`}>
                        <dt className={`text-[11px] ${t.subText}`}>Điều đang bận tâm</dt>
                        <dd className={`font-semibold mt-0.5 ${t.headingText}`}>
                          {memory.mainStressor}
                        </dd>
                      </div>
                    )}
                    {memory.sleepIssue && (
                      <div className={`rounded-2xl px-3.5 py-2.5 ${t.memoryBox}`}>
                        <dt className={`text-[11px] ${t.subText}`}>Giấc ngủ</dt>
                        <dd className={`font-semibold mt-0.5 ${t.headingText}`}>
                          {memory.sleepIssue}
                        </dd>
                      </div>
                    )}
                    {memory.preferredActivities.length > 0 && (
                      <div className="rounded-2xl bg-[#E6F4EF]/70 dark:bg-[#1D342D] px-3.5 py-2.5">
                        <dt className="text-[11px] text-[#276652] dark:text-[#7AD1B3]">Hoạt động phù hợp</dt>
                        <dd className={`font-semibold mt-0.5 ${t.headingText}`}>
                          {memory.preferredActivities.join(" · ")}
                        </dd>
                      </div>
                    )}
                    {memory.keyFacts.length > 0 && (
                      <div className={`pt-1 space-y-1 ${t.subText}`}>
                        {memory.keyFacts.map((fact, idx) => (
                          <p key={`${fact}-${idx}`} className="leading-relaxed">
                            — {fact}
                          </p>
                        ))}
                      </div>
                    )}
                  </dl>
                )}
              </div>
            )}
            </div>
          </div>

        </div>
      </div>

      <CompanionModal
        open={showCompanionModal}
        initialRole={userProfile.aiRole || "best_friend"}
        initialPersonality={userProfile.aiPersonality || "warm"}
        initialCustomNote={userProfile.aiCustomNote || ""}
        onSave={onSaveCompanion}
        onClose={() => setShowCompanionModal(false)}
      />
      </div>
    </div>
  );
}
