import type { User } from "firebase/auth";
import { Moon, Sun } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AuthGate } from "./components/AuthGate";
import { BreatheView } from "./components/BreatheView";
import { CutePopupCard } from "./components/CutePopupCard";
import { FloatingFlowersBackground } from "./components/FloatingFlowersBackground";
import { GoogleDriveModal } from "./components/GoogleDriveModal";
import { Header } from "./components/Header";
import { LevelModal } from "./components/LevelModal";
import { LiveAgentSection } from "./components/LiveAgentSection";
import { type GameMode, MiniGamesView } from "./components/MiniGamesView";
import { OnboardingForm } from "./components/OnboardingForm";
import { ProfileModal } from "./components/ProfileModal";
import { RoamingAnimal } from "./components/RoamingAnimal";
import { SeaCreatureSvg } from "./components/SeaCreatureSvg";
import { SparkleFireworks } from "./components/SparkleFireworks";
import { TrackerView } from "./components/TrackerView";
import { WelcomeIntro } from "./components/WelcomeIntro";
import {
  clearGoogleAccessToken,
  initGoogleAuth,
  signInWithGoogleDrive,
  signOutGoogleDrive,
} from "./utils/googleAuth";
import { sfx } from "./utils/sfx";
import {
  COMFORT_QUOTES,
  CUTE_POPUP_ITEMS,
  LEVEL_STAGES,
  OLD_FRIEND_GREETINGS,
  SEA_CREATURES,
  type SeaCreatureMeta,
  loadSeenAnimalFacts,
  pickRandomGiftSeaCreatures,
  resolveAiPersonality,
  resolveAiRole,
  saveSeenAnimalFacts,
} from "./data/wellnessData";
import type {
  AppTab,
  ChatMessage,
  ChatThemeId,
  CollectedBouquet,
  CutePopupItem,
  GardenPlot,
  IntentType,
  JournalArchiveEntry,
  MoodScore,
  RiskLevel,
  SeaCreatureId,
  SessionMemory,
  StoredUserData,
  SuggestedReminder,
  UserProfile,
} from "./types";

const STORAGE_KEY_USERS = "antam_users_v1";
const STORAGE_KEY_ACTIVE_USER = "antam_active_user_v1";
const STORAGE_KEY_THEME = "antam_theme_v1";
const THREE_MINUTES_MS = 180_000;

const EMPTY_MEMORY: SessionMemory = {
  mood: "",
  sleepIssue: "",
  mainStressor: "",
  preferredActivities: [],
  keyFacts: [],
};

const DEFAULT_REMINDERS = [
  {
    id: "rem-default-1",
    title: "Tạm rời màn hình, thả lỏng vai 3 phút",
    timeLabel: "15:00",
    category: "cảm xúc" as const,
    done: false,
    source: "manual" as const,
  },
  {
    id: "rem-default-2",
    title: "Đi bộ nhẹ hoặc vươn vai buổi chiều",
    timeLabel: "17:30",
    category: "vận động" as const,
    done: false,
    source: "manual" as const,
  },
  {
    id: "rem-default-3",
    title: "Giảm ánh sáng xanh trước khi ngủ",
    timeLabel: "22:30",
    category: "giấc ngủ" as const,
    done: false,
    source: "manual" as const,
  },
];

const DEFAULT_GARDEN: GardenPlot[] = [
  { id: 0, species: "lavender", stage: 3 },
  { id: 1, species: "daisy", stage: 2 },
  { id: 2, species: null, stage: 0 },
  { id: 3, species: null, stage: 0 },
  { id: 4, species: null, stage: 0 },
  { id: 5, species: null, stage: 0 },
];

function normalizeUserKey(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, "_").slice(0, 40);
}

function createFreshUserData(rawName: string): StoredUserData {
  const userKey = normalizeUserKey(rawName);
  return {
    profile: {
      userKey,
      displayName: rawName.trim().slice(0, 40),
      ageGroup: "18 – 22 tuổi",
      userPronoun: "bạn",
      botPronoun: "mình",
      aiRole: "best_friend",
      aiPersonality: "warm",
      aiCustomNote: "",
      chatTheme: "cozy",
      quizAnswers: {},
      personaSummary: "",
      onboardingDone: false,
      createdAt: new Date().toISOString(),
    },
    messages: [],
    memory: EMPTY_MEMORY,
    reminders: DEFAULT_REMINDERS,
    moodLogs: [],
    calendarNotes: {},
    journalEntries: [],
    exp: 15,
    gardenPlots: DEFAULT_GARDEN,
    bloomedTotal: 1,
    bouquets: [],
    aquariumCreatures: ["clownfish", "seahorse", "orca"],
    aquariumFeeds: 0,
    aquariumGrowth: {},
    hiddenAquariumUids: [],
    pendingAquariumGifts: [],
    lastRewardedLevel: 1,
  };
}

function loadUsersStore(): Record<string, StoredUserData> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_USERS);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, StoredUserData>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function loadActiveUserKey(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY_ACTIVE_USER) || null;
  } catch {
    return null;
  }
}

function loadInitialTheme(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY_THEME) === "dark";
  } catch {
    return false;
  }
}

function pickRandomQuote(exclude?: string): string {
  const pool = COMFORT_QUOTES.filter((q) => q !== exclude);
  const source = pool.length > 0 ? pool : COMFORT_QUOTES;
  return source[Math.floor(Math.random() * source.length)];
}

function pickRandomGreeting(excludeHeadline?: string): { headline: string; message: string } {
  const pool = OLD_FRIEND_GREETINGS.filter((g) => g.headline !== excludeHeadline);
  const source = pool.length > 0 ? pool : OLD_FRIEND_GREETINGS;
  return source[Math.floor(Math.random() * source.length)];
}

function pickRandomCutePopup(excludeText?: string): CutePopupItem {
  const seenSet = new Set(loadSeenAnimalFacts());
  const pool = CUTE_POPUP_ITEMS.filter(
    (i) => i.text !== excludeText && (i.type !== "animal" || !seenSet.has(i.text))
  );
  const fallbackPool = CUTE_POPUP_ITEMS.filter(
    (i) => i.type === "silly" && i.text !== excludeText
  );
  const source = pool.length > 0 ? pool : fallbackPool.length > 0 ? fallbackPool : CUTE_POPUP_ITEMS;
  const picked = source[Math.floor(Math.random() * source.length)];
  if (picked.type === "animal" && !seenSet.has(picked.text)) {
    saveSeenAnimalFacts([...seenSet, picked.text]);
  }
  return picked;
}

function todayDateKey(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function nowTimeLabel(): string {
  return new Date().toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDateTimeLabel(date: Date = new Date()): string {
  const time = date.toLocaleTimeString("vi-VN", {
    hour: "2-digit",
    minute: "2-digit",
  });
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${time} · ${dd}/${mm}/${yyyy}`;
}

const HIGHER_LEVEL_TITLES = [
  "Vệ thần đại dương xanh",
  "Người giữ khu vườn ánh sáng",
  "Tri kỷ biển cả dịu êm",
  "Bầu trời bình yên vô tận",
  "Ánh sao an nhiên",
];

function computeLevelInfo(totalExp: number) {
  const safeExp = Math.max(0, totalExp);
  let current = LEVEL_STAGES[0];
  let next = LEVEL_STAGES[1];
  const lastStage = LEVEL_STAGES[LEVEL_STAGES.length - 1];

  if (safeExp < lastStage.minExp) {
    for (let i = 0; i < LEVEL_STAGES.length; i += 1) {
      if (safeExp >= LEVEL_STAGES[i].minExp) {
        current = LEVEL_STAGES[i];
        next = LEVEL_STAGES[i + 1] ?? lastStage;
      }
    }
  } else {
    const extraExp = safeExp - lastStage.minExp;
    const extraLevels = Math.floor(extraExp / 100);
    const level = lastStage.level + extraLevels;
    const minExp = lastStage.minExp + extraLevels * 100;
    const title =
      extraLevels === 0
        ? lastStage.title
        : HIGHER_LEVEL_TITLES[(extraLevels - 1) % HIGHER_LEVEL_TITLES.length];
    current = { minExp, level, title };
    next = { minExp: minExp + 100, level: level + 1, title };
  }

  const span = Math.max(1, next.minExp - current.minExp);
  const earnedInLevel = Math.max(0, safeExp - current.minExp);
  const remainingExp = Math.max(0, next.minExp - safeExp);
  const progress = Math.min(100, Math.round((earnedInLevel / span) * 100));
  return {
    level: current.level,
    title: current.title,
    currentExp: safeExp,
    levelMinExp: current.minExp,
    nextExp: next.minExp,
    remainingExp,
    percent: progress,
  };
}

export default function App() {
  const [isDark, setIsDark] = useState<boolean>(loadInitialTheme);
  const [usersStore, setUsersStore] = useState<Record<string, StoredUserData>>(loadUsersStore);
  const [activeUserKey, setActiveUserKey] = useState<string | null>(loadActiveUserKey);

  const [showIntro, setShowIntro] = useState(true);
  const [introLeaving, setIntroLeaving] = useState(false);
  const [introGreeting] = useState(() => pickRandomGreeting());

  const [activeTab, setActiveTab] = useState<AppTab>("chat");
  const [comfortQuote, setComfortQuote] = useState<string>(() => pickRandomQuote());
  const [activePopup, setActivePopup] = useState<CutePopupItem | null>(null);

  const [draftInput, setDraftInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [streamingReply, setStreamingReply] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [memoryJustUpdated, setMemoryJustUpdated] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showLevelModal, setShowLevelModal] = useState(false);
  const [showDriveModal, setShowDriveModal] = useState(false);
  const [googleUser, setGoogleUser] = useState<User | null>(null);
  const [googleToken, setGoogleToken] = useState<string | null>(null);
  const [isGoogleSigningIn, setIsGoogleSigningIn] = useState(false);
  const [googleAuthNotice, setGoogleAuthNotice] = useState<string | null>(null);
  const [levelUpReward, setLevelUpReward] = useState<{
    triggerKey: number;
    level: number;
    title: string;
    creatures: SeaCreatureMeta[];
  } | null>(null);
  const [selectedRewardIndices, setSelectedRewardIndices] = useState<number[]>([]);
  const [currentGameMode, setCurrentGameMode] = useState<GameMode>("shooter");
  const consumingGiftsRef = useRef(false);
  const [requestedGameMode, setRequestedGameMode] = useState<{
    mode: GameMode;
    nonce: number;
  } | null>(null);
  const [trackerScrollTarget, setTrackerScrollTarget] = useState<{
    section: "top" | "quests";
    nonce: number;
  }>({ section: "top", nonce: 0 });
  const streamAbortRef = useRef<AbortController | null>(null);

  const currentUser = activeUserKey ? usersStore[activeUserKey] ?? null : null;

  useEffect(() => {
    const unsubscribe = initGoogleAuth(
      (signedInUser, accessToken) => {
        setGoogleUser(signedInUser);
        setGoogleToken(accessToken);
      },
      () => {
        setGoogleUser(null);
        setGoogleToken(null);
      }
    );
    return unsubscribe;
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    try {
      localStorage.setItem(STORAGE_KEY_THEME, isDark ? "dark" : "light");
    } catch {
      // Ignore storage quota errors
    }
  }, [isDark]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(usersStore));
    } catch {
      // Ignore storage quota errors
    }
  }, [usersStore]);

  useEffect(() => {
    try {
      if (activeUserKey) {
        localStorage.setItem(STORAGE_KEY_ACTIVE_USER, activeUserKey);
      } else {
        localStorage.removeItem(STORAGE_KEY_ACTIVE_USER);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [activeUserKey]);

  useEffect(() => {
    if (!currentUser?.profile.onboardingDone || showIntro) return;
    const intervalId = window.setInterval(() => {
      setActivePopup((prev) => pickRandomCutePopup(prev?.text));
    }, THREE_MINUTES_MS);
    return () => window.clearInterval(intervalId);
  }, [currentUser?.profile.onboardingDone, showIntro]);

  const updateCurrentUser = useCallback(
    (updater: (prev: StoredUserData) => StoredUserData) => {
      if (!activeUserKey) return;
      setUsersStore((store) => {
        const existing = store[activeUserKey];
        if (!existing) return store;
        return {
          ...store,
          [activeUserKey]: updater(existing),
        };
      });
    },
    [activeUserKey]
  );

  const savedProfiles = useMemo(
    () => Object.values(usersStore).map((u) => u.profile),
    [usersStore]
  );

  const levelInfo = useMemo(
    () => computeLevelInfo(currentUser?.exp ?? 15),
    [currentUser?.exp]
  );

  const todayKey = todayDateKey();
  const todayMood =
    currentUser?.moodLogs.find((m) => m.dateKey === todayKey)?.score ?? null;

  const streakDays = useMemo(() => {
    const logs = currentUser?.moodLogs ?? [];
    if (logs.length === 0) return 0;
    const set = new Set(logs.map((l) => l.dateKey));
    let count = 0;
    const cursor = new Date();
    for (let i = 0; i < 30; i += 1) {
      const yyyy = cursor.getFullYear();
      const mm = String(cursor.getMonth() + 1).padStart(2, "0");
      const dd = String(cursor.getDate()).padStart(2, "0");
      const key = `${yyyy}-${mm}-${dd}`;
      if (set.has(key)) {
        count += 1;
      } else if (i > 0) {
        break;
      }
      cursor.setDate(cursor.getDate() - 1);
    }
    return count;
  }, [currentUser?.moodLogs]);

  const addExp = useCallback(
    (amount: number) => {
      updateCurrentUser((u) => ({ ...u, exp: u.exp + amount }));
    },
    [updateCurrentUser]
  );

  const handleFeedFish = useCallback(
    (expDelta: number, pelletsEaten: number, fishUid?: string) => {
      updateCurrentUser((u) => {
        const prevGrowth = u.aquariumGrowth ?? {};
        const nextGrowth = fishUid
          ? { ...prevGrowth, [fishUid]: (prevGrowth[fishUid] ?? 0) + 1 }
          : prevGrowth;
        return {
          ...u,
          exp: u.exp + expDelta,
          aquariumFeeds: (u.aquariumFeeds ?? 0) + pelletsEaten,
          aquariumGrowth: nextGrowth,
        };
      });
    },
    [updateCurrentUser]
  );

  useEffect(() => {
    if (!currentUser || !currentUser.profile.onboardingDone || showIntro) return;

    const missingOrca =
      !currentUser.aquariumCreatures ||
      !currentUser.aquariumCreatures.includes("orca");

    if (currentUser.lastRewardedLevel === undefined || missingOrca) {
      updateCurrentUser((u) => {
        const existingList = u.aquariumCreatures ?? ["clownfish", "seahorse"];
        const nextCreatures: SeaCreatureId[] = existingList.includes("orca")
          ? existingList
          : [...existingList, "orca"];
        return {
          ...u,
          aquariumCreatures: nextCreatures,
          aquariumFeeds: u.aquariumFeeds ?? 0,
          aquariumGrowth: u.aquariumGrowth ?? {},
          hiddenAquariumUids: u.hiddenAquariumUids ?? [],
          lastRewardedLevel: u.lastRewardedLevel ?? levelInfo.level,
        };
      });
      if (currentUser.lastRewardedLevel === undefined) return;
    }

    if (levelInfo.level > currentUser.lastRewardedLevel) {
      const levelsGained = Math.max(1, levelInfo.level - currentUser.lastRewardedLevel);
      const giftCount = levelsGained;
      const existingAndPending = [
        ...(currentUser.aquariumCreatures ?? ["clownfish", "seahorse", "orca"]),
        ...(currentUser.pendingAquariumGifts ?? []),
      ];
      const gifted = pickRandomGiftSeaCreatures(existingAndPending, giftCount);
      const giftedIds = gifted.map((g) => g.id);

      updateCurrentUser((u) => ({
        ...u,
        pendingAquariumGifts: [...(u.pendingAquariumGifts ?? []), ...giftedIds],
        lastRewardedLevel: levelInfo.level,
      }));
    }
  }, [currentUser, levelInfo.level, showIntro, updateCurrentUser]);

  // Show the aquarium fish reward popup ONCE for ALL accumulated fish strictly when entering Aquarium
  const isViewingAquarium = activeTab === "games" && currentGameMode === "aquarium";
  const pendingGiftIds = currentUser?.pendingAquariumGifts ?? [];

  useEffect(() => {
    if (pendingGiftIds.length === 0) {
      consumingGiftsRef.current = false;
      return;
    }
    if (!currentUser || !currentUser.profile.onboardingDone || showIntro) return;
    if (!isViewingAquarium || levelUpReward || consumingGiftsRef.current) return;

    consumingGiftsRef.current = true;
    const allCreatures = pendingGiftIds
      .map((id) => SEA_CREATURES.find((c) => c.id === id))
      .filter((c): c is SeaCreatureMeta => Boolean(c));

    if (allCreatures.length === 0) {
      updateCurrentUser((u) => ({ ...u, pendingAquariumGifts: [] }));
      return;
    }

    sfx.playBouquet();
    sfx.playSparkle();
    sfx.playLongCheer(5);
    setSelectedRewardIndices(allCreatures.map((_, i) => i));
    setLevelUpReward({
      triggerKey: Date.now(),
      level: levelInfo.level,
      title: levelInfo.title,
      creatures: allCreatures,
    });
  }, [
    currentUser,
    isViewingAquarium,
    pendingGiftIds,
    levelUpReward,
    levelInfo.level,
    levelInfo.title,
    showIntro,
    updateCurrentUser,
  ]);

  const handleToggleHideFish = useCallback(
    (uid: string) => {
      updateCurrentUser((u) => {
        const prev = u.hiddenAquariumUids ?? [];
        const next = prev.includes(uid)
          ? prev.filter((id) => id !== uid)
          : [...prev, uid];
        return { ...u, hiddenAquariumUids: next };
      });
    },
    [updateCurrentUser]
  );

  const handleSetAllHiddenUids = useCallback(
    (uids: string[]) => {
      updateCurrentUser((u) => ({ ...u, hiddenAquariumUids: uids }));
    },
    [updateCurrentUser]
  );

  const handleConfirmAquariumGifts = (showInTankIndices: number[]) => {
    if (!levelUpReward) return;
    const showSet = new Set(showInTankIndices);
    const giftedCreatures = levelUpReward.creatures;

    updateCurrentUser((u) => {
      const existing = u.aquariumCreatures ?? ["clownfish", "seahorse", "orca"];
      const baseIndex = existing.length;
      const newSpeciesIds = giftedCreatures.map((c) => c.id);
      const newlyHiddenUids = giftedCreatures
        .map((c, idx) => (showSet.has(idx) ? null : `${c.id}-${baseIndex + idx}`))
        .filter((uid): uid is string => Boolean(uid));

      return {
        ...u,
        aquariumCreatures: [...existing, ...newSpeciesIds],
        hiddenAquariumUids: [...(u.hiddenAquariumUids ?? []), ...newlyHiddenUids],
        pendingAquariumGifts: [],
      };
    });

    if (showInTankIndices.length > 0) {
      sfx.playWater();
    } else {
      sfx.playTap();
    }
    setSelectedRewardIndices([]);
    setLevelUpReward(null);
  };

  const handleLogin = (rawName: string) => {
    const key = normalizeUserKey(rawName);
    if (!key) return;
    setUsersStore((store) => {
      if (store[key]) return store;
      return {
        ...store,
        [key]: createFreshUserData(rawName),
      };
    });
    setActiveUserKey(key);
    setActiveTab("chat");
    setErrorMessage("");
    setDraftInput("");
    setStreamingReply("");
  };

  const handleLogout = () => {
    setActiveUserKey(null);
    setDraftInput("");
    setErrorMessage("");
    setStreamingReply("");
    setActivePopup(null);
  };

  const handleGoogleSignIn = async (autoLoginApp = false) => {
    setIsGoogleSigningIn(true);
    setGoogleAuthNotice(null);
    try {
      const result = await signInWithGoogleDrive();
      setGoogleUser(result.user);
      setGoogleToken(result.accessToken);
      if (autoLoginApp && !activeUserKey) {
        const preferredName =
          result.user.displayName || result.user.email?.split("@")[0] || "google_user";
        handleLogin(preferredName);
      }
    } catch (err) {
      console.error("Google sign-in error:", err);
      setGoogleAuthNotice(
        "Đăng nhập Google bị huỷ hoặc bị chặn cửa sổ bật lên. Vui lòng thử lại."
      );
    } finally {
      setIsGoogleSigningIn(false);
    }
  };

  const handleGoogleSignOut = async () => {
    try {
      await signOutGoogleDrive();
    } finally {
      clearGoogleAccessToken();
      setGoogleUser(null);
      setGoogleToken(null);
    }
  };

  const handleGoogleAuthExpired = useCallback(() => {
    clearGoogleAccessToken();
    setGoogleToken(null);
    setGoogleUser(null);
  }, []);

  const handleRestoreBackup = (restoredData: StoredUserData) => {
    const targetKey = normalizeUserKey(
      restoredData.profile.userKey || restoredData.profile.displayName || "backup_user"
    );
    const normalized: StoredUserData = {
      ...restoredData,
      profile: {
        ...restoredData.profile,
        userKey: targetKey,
      },
    };
    setUsersStore((store) => ({
      ...store,
      [targetKey]: normalized,
    }));
    setActiveUserKey(targetKey);
    sfx.playComplete();
  };

  const handleCompleteOnboarding = (profile: UserProfile) => {
    updateCurrentUser((u) => ({
      ...u,
      profile,
    }));
  };

  const handleSaveCompanion = (
    aiRole: string,
    aiPersonality: string,
    aiCustomNote: string
  ) => {
    updateCurrentUser((u) => ({
      ...u,
      profile: {
        ...u.profile,
        aiRole,
        aiPersonality,
        aiCustomNote,
      },
    }));
  };

  const handleSaveUserProfile = (updates: {
    displayName: string;
    ageGroup: string;
    userPronoun: string;
    botPronoun: string;
    personaSummary: string;
  }) => {
    updateCurrentUser((u) => ({
      ...u,
      profile: {
        ...u.profile,
        ...updates,
      },
    }));
  };

  const handleSaveMoodLog = (
    dateKey: string,
    score: MoodScore,
    sleepHours: number,
    note: string
  ) => {
    const weekdayMap = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
    const d = new Date(`${dateKey}T12:00:00`);
    const label = dateKey === todayDateKey() ? "Nay" : weekdayMap[d.getDay()];
    const trimmedNote = note.trim();
    const now = new Date();

    updateCurrentUser((u) => {
      const existed = u.moodLogs.some((m) => m.dateKey === dateKey);
      const rest = u.moodLogs.filter((m) => m.dateKey !== dateKey);
      const existingArchive = u.journalEntries ?? [];
      const latestSameDay = existingArchive.find((e) => e.dateKey === dateKey && e.source === "mood");
      const shouldArchive =
        trimmedNote.length > 0 && (!latestSameDay || latestSameDay.content !== trimmedNote);

      const nextJournalEntries: JournalArchiveEntry[] = shouldArchive
        ? [
            {
              id: `jr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              dateKey,
              createdAtIso: now.toISOString(),
              createdAtLabel: formatDateTimeLabel(now),
              content: trimmedNote,
              moodScore: score,
              source: "mood",
            },
            ...existingArchive,
          ]
        : existingArchive;

      return {
        ...u,
        moodLogs: [...rest, { dateKey, label, score, sleepHours, note: trimmedNote }],
        journalEntries: nextJournalEntries,
        exp: existed ? u.exp : u.exp + 10,
      };
    });
  };

  const handleSaveCalendarNote = (dateKey: string, note: string) => {
    const trimmed = note.trim();
    const now = new Date();
    const nowLabel = formatDateTimeLabel(now);
    const nowIso = now.toISOString();

    updateCurrentUser((u) => {
      const prevNotes = u.calendarNotes ?? {};
      const nextNotes = { ...prevNotes };
      const previousNoteText = prevNotes[dateKey]?.note ?? "";

      if (!trimmed) {
        delete nextNotes[dateKey];
        return {
          ...u,
          calendarNotes: nextNotes,
        };
      }

      nextNotes[dateKey] = {
        dateKey,
        note: trimmed,
        updatedAtLabel: nowLabel,
        updatedAtIso: nowIso,
      };

      const existingArchive = u.journalEntries ?? [];
      const shouldArchive = trimmed !== previousNoteText;
      const nextJournalEntries: JournalArchiveEntry[] = shouldArchive
        ? [
            {
              id: `jr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              dateKey,
              createdAtIso: nowIso,
              createdAtLabel: nowLabel,
              content: trimmed,
              source: "calendar",
            },
            ...existingArchive,
          ]
        : existingArchive;

      return {
        ...u,
        calendarNotes: nextNotes,
        journalEntries: nextJournalEntries,
        exp: previousNoteText ? u.exp : u.exp + 5,
      };
    });
  };

  const handleAddJournalEntry = (dateKey: string, content: string, moodScore?: MoodScore) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    const now = new Date();
    const entry: JournalArchiveEntry = {
      id: `jr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      dateKey,
      createdAtIso: now.toISOString(),
      createdAtLabel: formatDateTimeLabel(now),
      content: trimmed,
      moodScore,
      source: "journal",
    };

    updateCurrentUser((u) => ({
      ...u,
      journalEntries: [entry, ...(u.journalEntries ?? [])],
      exp: u.exp + 5,
    }));
  };

  const handleDeleteJournalEntry = (id: string) => {
    updateCurrentUser((u) => ({
      ...u,
      journalEntries: (u.journalEntries ?? []).filter((e) => e.id !== id),
    }));
  };

  const handleQuickMood = (score: MoodScore) => {
    sfx.playTap();
    const existing = currentUser?.moodLogs.find((m) => m.dateKey === todayKey);
    handleSaveMoodLog(todayKey, score, existing?.sleepHours ?? 7, existing?.note ?? "");
  };

  const finalizeAssistantReply = (payload: {
    reply: string;
    intent?: IntentType;
    riskLevel?: RiskLevel;
    memoryUpdate?: {
      mood?: string;
      sleepIssue?: string;
      mainStressor?: string;
      preferredActivity?: string;
      keyFact?: string;
    };
    suggestedReminder?: SuggestedReminder | null;
  }) => {
    const assistantMsg: ChatMessage = {
      id: `a-${Date.now()}`,
      role: "assistant",
      content: payload.reply,
      timestamp: nowTimeLabel(),
      intent: payload.intent ?? "listening",
      riskLevel: payload.riskLevel ?? "normal",
      suggestedReminder: payload.suggestedReminder ?? null,
    };
    sfx.playReceive();

    const mu = payload.memoryUpdate || {};
    let updatedMemory = false;

    updateCurrentUser((u) => {
      const nextActivities = [...u.memory.preferredActivities];
      if (mu.preferredActivity && !nextActivities.includes(mu.preferredActivity)) {
        nextActivities.push(mu.preferredActivity);
        updatedMemory = true;
      }
      const nextFacts = [...u.memory.keyFacts];
      if (mu.keyFact && !nextFacts.includes(mu.keyFact)) {
        nextFacts.push(mu.keyFact);
        updatedMemory = true;
      }
      if (mu.mood || mu.sleepIssue || mu.mainStressor) {
        updatedMemory = true;
      }
      return {
        ...u,
        messages: [...u.messages, assistantMsg],
        exp: u.exp + 5,
        memory: {
          mood: mu.mood || u.memory.mood,
          sleepIssue: mu.sleepIssue || u.memory.sleepIssue,
          mainStressor: mu.mainStressor || u.memory.mainStressor,
          preferredActivities: nextActivities.slice(-6),
          keyFacts: nextFacts.slice(-8),
        },
      };
    });

    if (updatedMemory) {
      setMemoryJustUpdated(true);
      window.setTimeout(() => setMemoryJustUpdated(false), 3000);
    }
  };

  const processQueue = async (
    requestSnapshot: {
      content: string;
      history: Array<{ role: "user" | "assistant"; content: string }>;
      memory: SessionMemory;
      profilePayload: Record<string, string>;
    }
  ) => {
    setErrorMessage("");
    setStreamingReply("");
    setIsLoading(true);
    setMemoryJustUpdated(false);

    streamAbortRef.current?.abort();
    const abortController = new AbortController();
    streamAbortRef.current = abortController;

    const requestBody = JSON.stringify({
      message: requestSnapshot.content,
      history: requestSnapshot.history,
      memory: requestSnapshot.memory,
      profile: requestSnapshot.profilePayload,
    });

    const fallbackToJsonChat = async (): Promise<boolean> => {
      try {
        const fbResp = await fetch("[https://public.skibidichung.workers.dev](https://public.skibidichung.workers.dev)", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: abortController.signal,
          body: requestBody,
        });
        const fbData = await fbResp.json().catch(() => null);
        if (!fbResp.ok || !fbData?.reply) {
          setErrorMessage(
            typeof fbData?.error === "string"
              ? fbData.error
              : "Đã xảy ra lỗi khi gọi máy chủ AI. Vui lòng thử lại."
          );
          return false;
        }
        finalizeAssistantReply(fbData);
        return true;
      } catch (fbErr: unknown) {
        if (fbErr instanceof DOMException && fbErr.name === "AbortError") {
          return false;
        }
        setErrorMessage(
          "Không thể kết nối đến máy chủ. Vui lòng kiểm tra kết nối và thử gửi lại."
        );
        return false;
      }
    };

    try {
      const response = await fetch("[https://public.skibidichung.workers.dev](https://public.skibidichung.workers.dev)", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: abortController.signal,
        body: requestBody,
      });

      if (!response.ok || !response.body) {
        const errData = await response.json().catch(() => null);
        setErrorMessage(
          typeof errData?.error === "string"
            ? errData.error
            : "Đã xảy ra lỗi khi gọi máy chủ AI. Vui lòng thử lại."
        );
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      let sseBuffer = "";
      let accumulatedText = "";
      let finished = false;

      const handleSseBlock = (block: string) => {
        const dataLine = block
          .split(/\r?\n/)
          .find((line) => line.startsWith("data: "));
        if (!dataLine) return;

        try {
          const event = JSON.parse(dataLine.slice(6)) as {
            type: "delta" | "done" | "error";
            text?: string;
            error?: string;
            payload?: {
              reply: string;
              intent?: IntentType;
              riskLevel?: RiskLevel;
              memoryUpdate?: Record<string, string>;
              suggestedReminder?: SuggestedReminder | null;
            };
          };

          if (event.type === "delta" && event.text) {
            accumulatedText += event.text;
            setStreamingReply(accumulatedText);
          } else if (event.type === "done" && event.payload) {
            finished = true;
            setStreamingReply("");
            finalizeAssistantReply(event.payload);
          } else if (event.type === "error") {
            setStreamingReply("");
            setErrorMessage(
              event.error || "Không thể kết nối đến AI lúc này. Vui lòng thử lại."
            );
            finished = true;
          }
        } catch {
          // Skip malformed SSE line
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        sseBuffer += decoder.decode(value, { stream: true });

        const blocks = sseBuffer.split(/\r?\n\r?\n/);
        sseBuffer = blocks.pop() ?? "";
        for (const block of blocks) {
          handleSseBlock(block);
        }
      }

      if (sseBuffer.trim()) {
        handleSseBlock(sseBuffer);
      }

      if (!finished) {
        if (accumulatedText.trim()) {
          setStreamingReply("");
          finalizeAssistantReply({ reply: accumulatedText.trim() });
        } else {
          setStreamingReply("");
          await fallbackToJsonChat();
        }
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      setStreamingReply("");
      await fallbackToJsonChat();
    } finally {
      if (streamAbortRef.current === abortController) {
        streamAbortRef.current = null;
      }
      setStreamingReply("");
      setIsLoading(false);
    }
  };

  const handleSendMessage = async (overrideText?: string) => {
    if (!currentUser || isLoading) return;
    const content = (overrideText ?? draftInput).trim();
    if (!content) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content,
      timestamp: nowTimeLabel(),
    };

    const nextHistory = [...currentUser.messages, userMsg];
    updateCurrentUser((u) => ({ ...u, messages: [...u.messages, userMsg] }));
    setDraftInput("");
    sfx.playSend();

    const roleMeta = resolveAiRole(currentUser.profile.aiRole);
    const personalityMeta = resolveAiPersonality(currentUser.profile.aiPersonality);

    await processQueue({
      content,
      history: nextHistory.slice(-4).map((m) => ({
        role: m.role,
        content: m.content,
      })),
      memory: currentUser.memory,
      profilePayload: {
        displayName: currentUser.profile.displayName,
        ageGroup: currentUser.profile.ageGroup,
        userPronoun: currentUser.profile.userPronoun,
        botPronoun: currentUser.profile.botPronoun,
        personaSummary: currentUser.profile.personaSummary,
        aiRoleLabel: roleMeta.label,
        aiRolePrompt: roleMeta.prompt,
        aiPersonalityLabel: personalityMeta.label,
        aiPersonalityPrompt: personalityMeta.prompt,
        aiCustomNote: currentUser.profile.aiCustomNote || "",
      },
    });
  };

  const handleAddReminder = (reminder: SuggestedReminder, source: "ai" | "manual") => {
    updateCurrentUser((u) => {
      const exists = u.reminders.some(
        (r) =>
          r.title.toLowerCase() === reminder.title.toLowerCase() &&
          r.timeLabel === reminder.timeLabel
      );
      if (exists) return u;
      return {
        ...u,
        reminders: [
          {
            id: `rem-${Date.now()}`,
            title: reminder.title,
            timeLabel: reminder.timeLabel,
            category: reminder.category,
            done: false,
            source,
          },
          ...u.reminders,
        ],
      };
    });
  };

  const handleToggleReminder = (id: string) => {
    let becameDone = false;
    updateCurrentUser((u) => {
      let earned = 0;
      const reminders = u.reminders.map((r) => {
        if (r.id !== id) return r;
        if (!r.done) {
          earned = 10;
          becameDone = true;
        }
        return { ...r, done: !r.done };
      });
      return { ...u, reminders, exp: u.exp + earned };
    });
    if (becameDone) {
      sfx.playComplete();
    } else {
      sfx.playTap();
    }
  };

  const handleDeleteReminder = (id: string) => {
    updateCurrentUser((u) => ({
      ...u,
      reminders: u.reminders.filter((r) => r.id !== id),
    }));
  };

  const handleResetSession = () => {
    streamAbortRef.current?.abort();
    streamAbortRef.current = null;
    updateCurrentUser((u) => ({
      ...u,
      messages: [],
      memory: EMPTY_MEMORY,
    }));
    setDraftInput("");
    setStreamingReply("");
    setIsLoading(false);
    setErrorMessage("");
    setMemoryJustUpdated(false);
  };

  const handleChangeChatTheme = (chatTheme: ChatThemeId) => {
    updateCurrentUser((u) => ({
      ...u,
      profile: {
        ...u.profile,
        chatTheme,
      },
    }));
  };

  const handleUpdateGarden = (
    plots: GardenPlot[],
    bloomedDelta: number,
    expDelta: number,
    newBouquet?: CollectedBouquet
  ) => {
    updateCurrentUser((u) => ({
      ...u,
      gardenPlots: plots,
      bloomedTotal: u.bloomedTotal + bloomedDelta,
      exp: u.exp + expDelta,
      bouquets: newBouquet ? [newBouquet, ...(u.bouquets ?? [])] : (u.bouquets ?? []),
    }));
  };

  const handleSelectTab = (tab: AppTab) => {
    if (tab !== activeTab) sfx.playTap();
    if (tab !== "games") setCurrentGameMode("shooter");
    setActiveTab(tab);
    setTrackerScrollTarget((prev) => ({ section: "top", nonce: prev.nonce + 1 }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenTrackerQuests = () => {
    setActiveTab("tracker");
    setTrackerScrollTarget((prev) => ({ section: "quests", nonce: prev.nonce + 1 }));
  };

  const handleEnterFromIntro = () => {
    setIntroLeaving(true);
    window.setTimeout(() => {
      setShowIntro(false);
    }, 520);
  };

  const headerVisible = Boolean(currentUser?.profile.onboardingDone) && !showIntro;

  return (
    <div className="min-h-screen bg-[#F6F3FA] dark:bg-[#181322] text-[#2D233E] dark:text-[#F1ECF9] flex flex-col relative transition-colors duration-200">
      <FloatingFlowersBackground />

      {!headerVisible && (
        <button
          type="button"
          onClick={() => setIsDark((d) => !d)}
          title={isDark ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}
          aria-label={isDark ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}
          className="fixed top-4 right-4 z-[60] w-10 h-10 rounded-full inline-flex items-center justify-center text-[#5B4695] dark:text-[#F2D388] bg-white/85 dark:bg-[#241D33]/90 backdrop-blur-md border border-[#E4DBF2] dark:border-[#3E3256] shadow-sm hover:scale-105 transition-all"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      )}

      {showIntro && (
        <WelcomeIntro
          greeting={introGreeting}
          isLeaving={introLeaving}
          onEnter={handleEnterFromIntro}
        />
      )}

      <div
        className={`relative z-10 flex flex-col min-h-screen transition-opacity duration-500 ${
          showIntro && !introLeaving ? "opacity-0" : "opacity-100"
        }`}
      >
        {!currentUser ? (
          <AuthGate
            savedProfiles={savedProfiles}
            onLogin={handleLogin}
            onGoogleSignIn={() => void handleGoogleSignIn(true)}
            isGoogleSigningIn={isGoogleSigningIn}
            googleAuthNotice={googleAuthNotice}
          />
        ) : !currentUser.profile.onboardingDone ? (
          <OnboardingForm
            userKey={currentUser.profile.userKey}
            initialName={currentUser.profile.displayName}
            onComplete={handleCompleteOnboarding}
          />
        ) : (
          <>
            <Header
              activeTab={activeTab}
              onSelectTab={handleSelectTab}
              level={levelInfo.level}
              exp={currentUser.exp}
              userName={currentUser.profile.displayName || currentUser.profile.userKey}
              isDark={isDark}
              isDriveConnected={Boolean(googleToken && googleUser)}
              onOpenDrive={() => {
                sfx.playTap();
                setShowDriveModal(true);
              }}
              onOpenLevel={() => {
                sfx.playTap();
                setShowLevelModal(true);
              }}
              onToggleTheme={() => {
                sfx.playTap();
                setIsDark((d) => !d);
              }}
              onOpenProfile={() => setShowProfileModal(true)}
              onLogout={handleLogout}
            />

            <main className="flex-1">
              {activeTab === "chat" && (
                <LiveAgentSection
                  userProfile={currentUser.profile}
                  chatTheme={currentUser.profile.chatTheme ?? "cozy"}
                  messages={currentUser.messages}
                  memory={currentUser.memory}
                  draftInput={draftInput}
                  comfortQuote={comfortQuote}
                  isLoading={isLoading}
                  streamingReply={streamingReply}
                  errorMessage={errorMessage}
                  memoryJustUpdated={memoryJustUpdated}
                  todayMood={todayMood}
                  levelInfo={levelInfo}
                  onDraftChange={setDraftInput}
                  onSendMessage={handleSendMessage}
                  onAddReminder={handleAddReminder}
                  onResetSession={handleResetSession}
                  onQuickMood={handleQuickMood}
                  onSaveCompanion={handleSaveCompanion}
                  onChangeChatTheme={handleChangeChatTheme}
                  onNextQuote={() => setComfortQuote((prev) => pickRandomQuote(prev))}
                  onOpenTracker={() => handleSelectTab("tracker")}
                  onOpenTrackerQuests={handleOpenTrackerQuests}
                  onOpenGames={() => handleSelectTab("games")}
                  onOpenProfile={() => setShowProfileModal(true)}
                />
              )}

              {activeTab === "tracker" && (
                <TrackerView
                  moodLogs={currentUser.moodLogs}
                  reminders={currentUser.reminders}
                  calendarNotes={currentUser.calendarNotes ?? {}}
                  journalEntries={currentUser.journalEntries ?? []}
                  streakDays={streakDays}
                  levelInfo={levelInfo}
                  scrollTarget={trackerScrollTarget}
                  onSaveMoodLog={handleSaveMoodLog}
                  onSaveCalendarNote={handleSaveCalendarNote}
                  onAddJournalEntry={handleAddJournalEntry}
                  onDeleteJournalEntry={handleDeleteJournalEntry}
                  onAddReminder={handleAddReminder}
                  onToggleReminder={handleToggleReminder}
                  onDeleteReminder={handleDeleteReminder}
                />
              )}

              {activeTab === "games" && (
                <MiniGamesView
                  isDark={isDark}
                  gardenPlots={currentUser.gardenPlots}
                  bloomedTotal={currentUser.bloomedTotal}
                  bouquets={currentUser.bouquets ?? []}
                  aquariumCreatures={currentUser.aquariumCreatures ?? ["clownfish", "seahorse", "orca"]}
                  aquariumFeeds={currentUser.aquariumFeeds ?? 0}
                  aquariumGrowth={currentUser.aquariumGrowth ?? {}}
                  hiddenAquariumUids={currentUser.hiddenAquariumUids ?? []}
                  levelInfo={levelInfo}
                  requestedMode={requestedGameMode}
                  onUpdateGarden={handleUpdateGarden}
                  onEarnShooterExp={addExp}
                  onFeedFish={handleFeedFish}
                  onToggleHideFish={handleToggleHideFish}
                  onSetAllHiddenUids={handleSetAllHiddenUids}
                  onOpenLevel={() => setShowLevelModal(true)}
                  pendingAquariumGiftsCount={(currentUser.pendingAquariumGifts ?? []).length}
                  onModeChange={setCurrentGameMode}
                />
              )}

              {activeTab === "breathe" && (
                <BreatheView
                  userProfile={currentUser.profile}
                  memory={currentUser.memory}
                  moodLogs={currentUser.moodLogs}
                  todayMood={todayMood}
                  onCompleteCycle={() => {
                    sfx.playComplete();
                    addExp(15);
                  }}
                />
              )}
            </main>

            <footer className="hidden sm:block border-t border-[#E4DBF2] dark:border-[#342A47] bg-white/75 dark:bg-[#1E172B]/85 backdrop-blur-sm py-4 transition-colors">
              <div className="max-w-[1160px] mx-auto px-6 flex items-center justify-between gap-4 text-xs text-[#786A91] dark:text-[#9E91B8]">
                <p>
                  <span className="font-display font-bold text-[#2D233E] dark:text-[#F1ECF9]">
                    SereneMind
                  </span>{" "}
                  · Người bạn lắng nghe nhẹ nhàng mỗi ngày
                </p>
                <p>Hỗ trợ khẩn cấp tại Việt Nam: Tổng đài 111 · Cấp cứu 115</p>
              </div>
            </footer>
          </>
        )}
      </div>

      <RoamingAnimal />

      {currentUser?.profile.onboardingDone && (
        <>
          <CutePopupCard
            item={activePopup}
            onClose={() => setActivePopup(null)}
          />
          <ProfileModal
            open={showProfileModal}
            profile={currentUser.profile}
            onSave={handleSaveUserProfile}
            onClose={() => setShowProfileModal(false)}
          />

          <LevelModal
            open={showLevelModal}
            levelInfo={levelInfo}
            todayMoodLogged={todayMood !== null}
            completedReminders={currentUser.reminders.filter((r) => r.done).length}
            totalReminders={currentUser.reminders.length}
            journalCount={(currentUser.journalEntries ?? []).length}
            bloomedTotal={currentUser.bloomedTotal}
            aquariumFeeds={currentUser.aquariumFeeds ?? 0}
            messageCount={currentUser.messages.filter((m) => m.role === "user").length}
            onClose={() => setShowLevelModal(false)}
            onNavigateTab={(tab, opts) => {
              setActiveTab(tab);
              if (tab === "tracker") {
                setTrackerScrollTarget((prev) => ({
                  section: opts?.trackerSection ?? "top",
                  nonce: prev.nonce + 1,
                }));
              } else if (tab === "games" && opts?.gameMode) {
                setRequestedGameMode({ mode: opts.gameMode, nonce: Date.now() });
              }
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          />

          <GoogleDriveModal
            open={showDriveModal}
            onClose={() => setShowDriveModal(false)}
            googleUser={googleUser}
            accessToken={googleToken}
            isSigningIn={isGoogleSigningIn}
            authNotice={googleAuthNotice}
            currentUserData={currentUser}
            onSignIn={() => void handleGoogleSignIn(false)}
            onSignOut={() => void handleGoogleSignOut()}
            onAuthExpired={handleGoogleAuthExpired}
            onRestoreBackup={handleRestoreBackup}
          />

          {levelUpReward && (
            <>
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="levelup-reward-title"
                className="fixed inset-0 z-[65] flex items-center justify-center p-4 bg-[#2D233E]/45 dark:bg-black/70 backdrop-blur-xs"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-lg rounded-[32px] bg-white dark:bg-[#241D33] border-2 border-[#F6D68A] dark:border-[#8C6E3B] soft-card p-6 md:p-7 text-center animate-popup-in shadow-[0_0_52px_rgba(255,214,102,0.5)]"
                >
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
                    className="pointer-events-none absolute -bottom-3 right-10 w-6 h-6 text-[#6EE7B7] drop-shadow-[0_0_8px_rgba(110,231,183,0.9)] animate-bling-twinkle"
                    style={{ animationDelay: "0.65s" }}
                  >
                    <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" fill="currentColor" />
                  </svg>

                  <p className="text-xs font-bold text-[#2B7BA8] dark:text-[#84D2F6] tabular-nums">
                    Chúc mừng đạt Cấp {levelUpReward.level} · {levelUpReward.title}
                  </p>
                  <h3
                    id="levelup-reward-title"
                    className="mt-1 font-display text-2xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]"
                  >
                    {levelUpReward.creatures.length === 1
                      ? "Bạn nhận được 1 bạn biển mới!"
                      : `Nhận tổng cộng ${levelUpReward.creatures.length} bạn biển mới!`}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#61547A] dark:text-[#BEB3D4]">
                    {levelUpReward.creatures.length === 1
                      ? "Chọn thêm vào bể hoặc ẩn đi (vẫn ghi nhận sở hữu và có thể thêm lại sau)."
                      : "Chọn từng bạn để thêm vào bể hoặc ẩn đi (vẫn ghi nhận sở hữu trong Bộ sưu tập)."}
                  </p>

                  {levelUpReward.creatures.length > 1 && (
                    <div className="mt-3 flex items-center justify-center gap-3 text-[11px] font-bold">
                      <button
                        type="button"
                        onClick={() => {
                          sfx.playTap();
                          setSelectedRewardIndices(levelUpReward.creatures.map((_, i) => i));
                        }}
                        className="text-[#2B7BA8] dark:text-[#84D2F6] hover:underline"
                      >
                        Thêm tất cả
                      </button>
                      <span aria-hidden="true" className="text-[#C8BDD9] dark:text-[#4D4168]">
                        ·
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          sfx.playTap();
                          setSelectedRewardIndices([]);
                        }}
                        className="text-[#786A91] dark:text-[#A99CC2] hover:underline"
                      >
                        Ẩn tất cả
                      </button>
                    </div>
                  )}

                  <div
                    className={`mt-4 max-h-[48vh] overflow-y-auto pr-1 grid gap-3 ${
                      levelUpReward.creatures.length === 1
                        ? "grid-cols-1 max-w-xs mx-auto"
                        : "grid-cols-1 sm:grid-cols-2"
                    }`}
                  >
                    {levelUpReward.creatures.map((creature, idx) => {
                      const isSelected = selectedRewardIndices.includes(idx);
                      const ownedBefore = (
                        currentUser.aquariumCreatures ?? ["clownfish", "seahorse", "orca"]
                      ).filter((id) => id === creature.id).length;
                      const priorInBatch = levelUpReward.creatures
                        .slice(0, idx)
                        .filter((c) => c.id === creature.id).length;
                      const totalAfterBatch =
                        ownedBefore +
                        levelUpReward.creatures.filter((c) => c.id === creature.id).length;
                      const isDuplicate = ownedBefore + priorInBatch > 0;
                      return (
                        <div
                          key={`${creature.id}-${idx}`}
                          onClick={() => {
                            if (levelUpReward.creatures.length === 1) return;
                            sfx.playTap();
                            setSelectedRewardIndices((prev) =>
                              prev.includes(idx)
                                ? prev.filter((i) => i !== idx)
                                : [...prev, idx]
                            );
                          }}
                          className={`rounded-2xl border p-4 flex flex-col items-center text-center transition-all ${
                            levelUpReward.creatures.length > 1 ? "cursor-pointer" : ""
                          } ${
                            isSelected || levelUpReward.creatures.length === 1
                              ? "bg-gradient-to-b from-[#F2FAFF] to-[#F7F3FD] dark:from-[#1B2C42] dark:to-[#29213D] border-[#7ECBF2] dark:border-[#4E7EA8]"
                              : "bg-[#F6F3FA]/70 dark:bg-[#1C1628]/70 border-[#E4DBF2] dark:border-[#342A47] opacity-65"
                          }`}
                        >
                          <SeaCreatureSvg
                            species={creature.id}
                            className={`w-20 h-20 animate-float-gentle ${
                              isSelected || levelUpReward.creatures.length === 1
                                ? ""
                                : "grayscale"
                            }`}
                          />
                          <p className="mt-1.5 font-display text-sm font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
                            {creature.name}
                          </p>
                          <span className="mt-0.5 text-[10px] font-bold text-[#2B7BA8] dark:text-[#84D2F6]">
                            {creature.rarityLabel}
                            {isDuplicate
                              ? ` · Trùng loài (có thể thả tối đa ${totalAfterBatch} con)`
                              : " · Loài mới"}
                          </span>
                          <p className="mt-1 text-[11px] leading-snug text-[#61547A] dark:text-[#C8BBE0]">
                            {creature.fact}
                          </p>
                          {levelUpReward.creatures.length > 1 && (
                            <span
                              className={`mt-2.5 px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                                isSelected
                                  ? "bg-[#368EC2] text-white"
                                  : "bg-[#EAE3F5] dark:bg-[#312647] text-[#61547A] dark:text-[#B5A9CC]"
                              }`}
                            >
                              {isSelected ? "Thêm vào bể" : "Ẩn (vẫn sở hữu)"}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                    {levelUpReward.creatures.length === 1 ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleConfirmAquariumGifts([])}
                          className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold text-[#61547A] dark:text-[#CFC3E6] bg-[#EFEAF7] dark:bg-[#32274A] rounded-full hover:bg-[#E3DAF2] dark:hover:bg-[#3F3159] transition-colors"
                        >
                          Ẩn
                        </button>
                        <button
                          type="button"
                          onClick={() => handleConfirmAquariumGifts([0])}
                          className="inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold text-white bg-[#368EC2] hover:bg-[#2A78A8] rounded-full soft-btn transition-colors"
                        >
                          Thêm vào bể
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleConfirmAquariumGifts(selectedRewardIndices)}
                        className="inline-flex items-center justify-center px-7 py-2.5 text-xs font-bold text-white bg-[#368EC2] hover:bg-[#2A78A8] rounded-full soft-btn transition-colors"
                      >
                        Xác nhận (thêm {selectedRewardIndices.length} · ẩn{" "}
                        {levelUpReward.creatures.length - selectedRewardIndices.length})
                      </button>
                    )}
                  </div>
                </div>
              </div>
              <SparkleFireworks
                triggerKey={levelUpReward.triggerKey}
                mode="celebration"
                durationMs={2000}
              />
            </>
          )}
        </>
      )}
    </div>
  );
}
