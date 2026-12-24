export type AppTab = "chat" | "tracker" | "games" | "breathe";

export type MoodScore = 1 | 2 | 3 | 4 | 5;

export interface MoodLogEntry {
  dateKey: string;
  label: string;
  score: MoodScore;
  sleepHours: number;
  note: string;
}

export type IntentType =
  | "listening"
  | "coping"
  | "habit"
  | "reminder"
  | "knowledge"
  | "escalation";

export type RiskLevel = "normal" | "elevated" | "crisis";

export interface SuggestedReminder {
  title: string;
  timeLabel: string;
  category: "giấc ngủ" | "vận động" | "cảm xúc" | "kết nối";
}

export interface SessionReminder extends SuggestedReminder {
  id: string;
  done: boolean;
  source: "ai" | "manual";
}

export interface SessionMemory {
  mood: string;
  sleepIssue: string;
  mainStressor: string;
  preferredActivities: string[];
  keyFacts: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  intent?: IntentType;
  riskLevel?: RiskLevel;
  suggestedReminder?: SuggestedReminder | null;
}

export type FlowerSpeciesId =
  | "lavender"
  | "daisy"
  | "tulip"
  | "sunflower"
  | "sakura"
  | "hydrangea";

export type BouquetId =
  | "morning_meadow"
  | "lavender_dream"
  | "pink_promise"
  | "sunlit_joy"
  | "pastel_whisper"
  | "royal_garden";

export interface CollectedBouquet {
  id: string;
  bouquetId: BouquetId;
  milestone: number;
  receivedAtLabel: string;
}

export interface GardenPlot {
  id: number;
  species: FlowerSpeciesId | null;
  stage: 0 | 1 | 2 | 3; // 0: empty, 1: seed, 2: sprout/bud, 3: full bloom
}

export type SeaCreatureId =
  | "clownfish"
  | "shark"
  | "orca"
  | "otter"
  | "dolphin"
  | "turtle"
  | "pufferfish"
  | "jellyfish"
  | "narwhal"
  | "octopus"
  | "penguin"
  | "whale"
  | "sperm_whale"
  | "manta"
  | "seahorse"
  | "crab"
  | "scallop"
  | "starfish"
  | "lobster"
  | "hermit_crab"
  | "axolotl"
  | "seal"
  | "sea_lion"
  | "sea_dragon"
  | "mermaid"
  | "merman";

export interface CutePopupItem {
  type: "silly" | "animal";
  label: string;
  text: string;
}

export type ChatThemeId = "cozy" | "zen" | "meadow";

export interface UserProfile {
  userKey: string;
  displayName: string;
  ageGroup: string;
  userPronoun: string;
  botPronoun: string;
  aiRole?: string;
  aiPersonality?: string;
  aiCustomNote?: string;
  chatTheme?: ChatThemeId;
  quizAnswers: Record<string, string>;
  personaSummary: string;
  onboardingDone: boolean;
  createdAt: string;
}

export interface CalendarDayNote {
  dateKey: string;
  note: string;
  updatedAtLabel: string;
  updatedAtIso: string;
}

export interface JournalArchiveEntry {
  id: string;
  dateKey: string;
  createdAtIso: string;
  createdAtLabel: string;
  content: string;
  moodScore?: MoodScore;
  source: "mood" | "calendar" | "journal";
}

export interface StoredUserData {
  profile: UserProfile;
  messages: ChatMessage[];
  memory: SessionMemory;
  reminders: SessionReminder[];
  moodLogs: MoodLogEntry[];
  calendarNotes?: Record<string, CalendarDayNote>;
  journalEntries?: JournalArchiveEntry[];
  exp: number;
  gardenPlots: GardenPlot[];
  bloomedTotal: number;
  bouquets?: CollectedBouquet[];
  aquariumCreatures?: SeaCreatureId[];
  aquariumFeeds?: number;
  aquariumGrowth?: Record<string, number>;
  hiddenAquariumUids?: string[];
  pendingAquariumGifts?: SeaCreatureId[];
  lastRewardedLevel?: number;
}
