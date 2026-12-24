import {
  AlertCircle,
  BarChart3,
  BookOpenText,
  CalendarDays,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  CloudRain,
  Frown,
  Meh,
  Plus,
  Search,
  Smile,
  Sparkles,
  Sun,
  Trash2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import autumnLeavesBg from "../assets/images/scenic_autumn_leaves_1798100076670.jpg";
import lavenderDuskBg from "../assets/images/scenic_lavender_dusk_1798100077892.jpg";
import nightMoonStarsBg from "../assets/images/scenic_night_moon_stars_1798100632264.jpg";
import skyCloudsBg from "../assets/images/scenic_sky_clouds_1798100078351.jpg";
import { MOOD_OPTIONS, SPECIALIST_WARNING_SIGNS } from "../data/wellnessData";
import type {
  CalendarDayNote,
  JournalArchiveEntry,
  MoodLogEntry,
  MoodScore,
  SessionReminder,
  SuggestedReminder,
} from "../types";
import { CardCornerDecor } from "./CardCornerDecor";

const CATEGORIES: Array<"tất cả" | SuggestedReminder["category"]> = [
  "tất cả",
  "giấc ngủ",
  "vận động",
  "cảm xúc",
  "kết nối",
];

const QUICK_HABIT_IDEAS: Array<{
  title: string;
  timeLabel: string;
  category: SuggestedReminder["category"];
}> = [
  { title: "Uống một ly nước ấm buổi sáng", timeLabel: "07:30", category: "vận động" },
  { title: "Rời màn hình, nhìn xa 5 phút", timeLabel: "15:00", category: "cảm xúc" },
  { title: "Đi bộ nhẹ 15 phút ngoài trời", timeLabel: "17:30", category: "vận động" },
  { title: "Cất điện thoại trước giờ ngủ", timeLabel: "22:30", category: "giấc ngủ" },
];

const WEEKDAY_HEADERS = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

const SOURCE_LABELS: Record<JournalArchiveEntry["source"], string> = {
  journal: "Nhật ký",
  calendar: "Ghi chú lịch",
  mood: "Theo dõi tâm trạng",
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

function toDateKey(d: Date): string {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function formatDisplayDate(dateKey: string): string {
  const parts = dateKey.split("-");
  if (parts.length !== 3) return dateKey;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function getLast7Days(): Array<{ dateKey: string; label: string; displayDate: string }> {
  const days: Array<{ dateKey: string; label: string; displayDate: string }> = [];
  const weekdayMap = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const now = new Date();
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    days.push({
      dateKey: toDateKey(d),
      label: i === 0 ? "Nay" : weekdayMap[d.getDay()],
      displayDate: `${dd}/${mm}`,
    });
  }
  return days;
}

function buildMonthCells(year: number, monthIndex: number): Array<{ dateKey: string; day: number } | null> {
  const firstDay = new Date(year, monthIndex, 1);
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  // Monday-first offset: Sun(0) -> 6, Mon(1) -> 0, ...
  const leadingEmpty = (firstDay.getDay() + 6) % 7;

  const cells: Array<{ dateKey: string; day: number } | null> = [];
  for (let i = 0; i < leadingEmpty; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= daysInMonth; day += 1) {
    const mm = String(monthIndex + 1).padStart(2, "0");
    const dd = String(day).padStart(2, "0");
    cells.push({ dateKey: `${year}-${mm}-${dd}`, day });
  }
  return cells;
}

interface TrackerViewProps {
  moodLogs: MoodLogEntry[];
  reminders: SessionReminder[];
  calendarNotes: Record<string, CalendarDayNote>;
  journalEntries: JournalArchiveEntry[];
  streakDays: number;
  levelInfo: { level: number; title: string; currentExp: number; nextExp: number; percent: number };
  scrollTarget?: { section: "top" | "quests"; nonce: number };
  onSaveMoodLog: (dateKey: string, score: MoodScore, sleepHours: number, note: string) => void;
  onSaveCalendarNote: (dateKey: string, note: string) => void;
  onAddJournalEntry: (dateKey: string, content: string, moodScore?: MoodScore) => void;
  onDeleteJournalEntry: (id: string) => void;
  onAddReminder: (reminder: SuggestedReminder, source: "ai" | "manual") => void;
  onToggleReminder: (id: string) => void;
  onDeleteReminder: (id: string) => void;
}

export function TrackerView({
  moodLogs,
  reminders,
  calendarNotes,
  journalEntries,
  streakDays,
  levelInfo,
  scrollTarget,
  onSaveMoodLog,
  onSaveCalendarNote,
  onAddJournalEntry,
  onDeleteJournalEntry,
  onAddReminder,
  onToggleReminder,
  onDeleteReminder,
}: TrackerViewProps) {
  const overviewRef = useRef<HTMLElement | null>(null);
  const calendarRef = useRef<HTMLElement | null>(null);
  const journalRef = useRef<HTMLElement | null>(null);
  const questsSectionRef = useRef<HTMLElement | null>(null);
  const ideasRef = useRef<HTMLElement | null>(null);

  const days = useMemo(() => getLast7Days(), []);
  const todayKey = useMemo(() => toDateKey(new Date()), []);
  const [selectedDateKey, setSelectedDateKey] = useState(days[days.length - 1].dateKey);
  const selectedDayInfo = days.find((d) => d.dateKey === selectedDateKey) ?? days[days.length - 1];
  const existingLog = moodLogs.find((l) => l.dateKey === selectedDateKey);

  const [draftScore, setDraftScore] = useState<MoodScore>(existingLog?.score ?? 3);
  const [draftSleep, setDraftSleep] = useState<number>(existingLog?.sleepHours ?? 7);
  const [draftNote, setDraftNote] = useState<string>(existingLog?.note ?? "");
  const [savedFeedback, setSavedFeedback] = useState(false);

  // Calendar & date notes state
  const nowDate = useMemo(() => new Date(), []);
  const [calMonth, setCalMonth] = useState(() => ({
    year: nowDate.getFullYear(),
    month: nowDate.getMonth(),
  }));
  const [calSelectedDate, setCalSelectedDate] = useState(todayKey);
  const [calNoteDraft, setCalNoteDraft] = useState(
    () => calendarNotes[todayKey]?.note ?? ""
  );
  const [calSavedFeedback, setCalSavedFeedback] = useState(false);

  // Journal archive state
  const [journalDraft, setJournalDraft] = useState("");
  const [journalDate, setJournalDate] = useState(todayKey);
  const [journalSearch, setJournalSearch] = useState("");
  const [journalSourceFilter, setJournalSourceFilter] = useState<
    "all" | JournalArchiveEntry["source"]
  >("all");
  const [journalSavedFeedback, setJournalSavedFeedback] = useState(false);

  // Quests state
  const [categoryFilter, setCategoryFilter] = useState<"tất cả" | SuggestedReminder["category"]>("tất cả");
  const [questTitle, setQuestTitle] = useState("");
  const [questTime, setQuestTime] = useState("21:30");
  const [questCategory, setQuestCategory] = useState<SuggestedReminder["category"]>("giấc ngủ");
  const [showWarnings, setShowWarnings] = useState(false);

  useEffect(() => {
    if (scrollTarget?.section === "quests") {
      window.setTimeout(() => {
        questsSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 60);
    }
  }, [scrollTarget]);

  const jumpToSection = (target: "overview" | "calendar" | "journal" | "quests" | "ideas") => {
    const map = {
      overview: overviewRef.current,
      calendar: calendarRef.current,
      journal: journalRef.current,
      quests: questsSectionRef.current,
      ideas: ideasRef.current,
    };
    map[target]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSelectDay = (dateKey: string) => {
    setSelectedDateKey(dateKey);
    const log = moodLogs.find((l) => l.dateKey === dateKey);
    setDraftScore(log?.score ?? 3);
    setDraftSleep(log?.sleepHours ?? 7);
    setDraftNote(log?.note ?? "");
    setSavedFeedback(false);
  };

  const handleSaveDay = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveMoodLog(selectedDateKey, draftScore, draftSleep, draftNote.trim());
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 2200);
  };

  const handleSelectCalendarDate = (dateKey: string) => {
    setCalSelectedDate(dateKey);
    setCalNoteDraft(calendarNotes[dateKey]?.note ?? "");
    setCalSavedFeedback(false);
  };

  const handleSaveCalNote = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveCalendarNote(calSelectedDate, calNoteDraft);
    setCalSavedFeedback(true);
    window.setTimeout(() => setCalSavedFeedback(false), 2200);
  };

  const handleClearCalNote = () => {
    setCalNoteDraft("");
    onSaveCalendarNote(calSelectedDate, "");
    setCalSavedFeedback(false);
  };

  const handlePrevMonth = () => {
    setCalMonth((prev) =>
      prev.month === 0
        ? { year: prev.year - 1, month: 11 }
        : { year: prev.year, month: prev.month - 1 }
    );
  };

  const handleNextMonth = () => {
    setCalMonth((prev) =>
      prev.month === 11
        ? { year: prev.year + 1, month: 0 }
        : { year: prev.year, month: prev.month + 1 }
    );
  };

  const handleJumpToday = () => {
    const d = new Date();
    setCalMonth({ year: d.getFullYear(), month: d.getMonth() });
    handleSelectCalendarDate(todayKey);
  };

  const handleSaveNewJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalDraft.trim()) return;
    const dayMood = moodLogs.find((m) => m.dateKey === journalDate)?.score;
    onAddJournalEntry(journalDate, journalDraft, dayMood);
    setJournalDraft("");
    setJournalSavedFeedback(true);
    window.setTimeout(() => setJournalSavedFeedback(false), 2200);
  };

  const handleAddQuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!questTitle.trim()) return;
    onAddReminder(
      {
        title: questTitle.trim(),
        timeLabel: questTime.trim() || "Hôm nay",
        category: questCategory,
      },
      "manual"
    );
    setQuestTitle("");
  };

  const doneCount = reminders.filter((r) => r.done).length;
  const avgSleep = useMemo(() => {
    if (moodLogs.length === 0) return null;
    const sum = moodLogs.reduce((acc, item) => acc + item.sleepHours, 0);
    return (sum / moodLogs.length).toFixed(1);
  }, [moodLogs]);

  const monthCells = useMemo(
    () => buildMonthCells(calMonth.year, calMonth.month),
    [calMonth.year, calMonth.month]
  );

  const moodMap = useMemo(() => {
    const m = new Map<string, MoodLogEntry>();
    for (const item of moodLogs) {
      m.set(item.dateKey, item);
    }
    return m;
  }, [moodLogs]);

  const filteredJournal = useMemo(() => {
    const q = journalSearch.trim().toLowerCase();
    return journalEntries.filter((entry) => {
      if (journalSourceFilter !== "all" && entry.source !== journalSourceFilter) {
        return false;
      }
      if (!q) return true;
      return (
        entry.content.toLowerCase().includes(q) ||
        entry.createdAtLabel.toLowerCase().includes(q) ||
        formatDisplayDate(entry.dateKey).includes(q)
      );
    });
  }, [journalEntries, journalSearch, journalSourceFilter]);

  const filteredReminders =
    categoryFilter === "tất cả"
      ? reminders
      : reminders.filter((r) => r.category === categoryFilter);

  const selectedCalMood = moodMap.get(calSelectedDate);
  const selectedCalNoteMeta = calendarNotes[calSelectedDate];

  const shortcuts: Array<{
    id: "overview" | "calendar" | "journal" | "quests" | "ideas";
    label: string;
    icon: typeof BarChart3;
  }> = [
    { id: "overview", label: "7 ngày gần nhất", icon: BarChart3 },
    { id: "calendar", label: "Lịch & ghi chú ngày", icon: CalendarDays },
    { id: "journal", label: `Kho nhật ký (${journalEntries.length})`, icon: BookOpenText },
    { id: "quests", label: `Nhiệm vụ nhỏ (${doneCount}/${reminders.length})`, icon: CheckSquare },
    { id: "ideas", label: "Gợi ý nhẹ nhàng", icon: Sparkles },
  ];

  return (
    <div className="w-full pb-20 sm:pb-0">
      {/* BAND 1: Sky & Clouds (Day) / Moon & Stars (Night) */}
      <section
        id="tracker-overview"
        ref={overviewRef}
        className="relative w-full overflow-hidden border-b border-[#D2E6F0] dark:border-[#2E3354] scroll-mt-16"
      >
        <img
          src={skyCloudsBg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="block dark:hidden absolute inset-0 w-full h-full object-cover pointer-events-none select-none opacity-80"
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
          className="absolute inset-0 bg-gradient-to-b from-[#EAF6FC]/55 via-[#F2F9FC]/70 to-[#FFFFFF]/82 dark:from-[#0E1326]/35 dark:via-[#151A2E]/58 dark:to-[#181826]/90 pointer-events-none"
        />

        <div className="relative z-10 max-w-[1160px] mx-auto px-4 md:px-6 py-8 md:py-12 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h1 className="font-display text-2xl md:text-4xl font-extrabold text-[#1A3540] dark:text-[#EDF7FA]">
              Theo dõi mỗi ngày
            </h1>
            <p className="text-xs font-semibold text-[#2B5868] dark:text-[#A9CFDC] tabular-nums">
              Cấp {levelInfo.level} · {levelInfo.title}
            </p>
          </div>

          {/* Quick-Jump Shortcut Bar */}
          <nav
            aria-label="Lối tắt di chuyển nhanh trong trang theo dõi"
            className="flex flex-wrap items-center gap-2"
          >
            {shortcuts.map((sc) => {
              const Icon = sc.icon;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => jumpToSection(sc.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-full bg-white/85 dark:bg-[#1C2836]/85 text-[#225366] dark:text-[#CFE9F2] border border-[#C6E0EC] dark:border-[#344E5E] hover:bg-[#2C7A8C] hover:text-white hover:border-[#2C7A8C] dark:hover:bg-[#3A8EA1] dark:hover:text-white transition-all whitespace-nowrap shrink-0 shadow-xs"
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{sc.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Minimal 3-stat strip */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 pb-6 border-b border-[#CBE1EB] dark:border-[#2E4856]">
            <div>
              <p className="text-xs font-medium text-[#476875] dark:text-[#9EC0CC]">Chuỗi ngày</p>
              <p className="mt-1 font-display text-2xl md:text-4xl font-extrabold text-[#226778] dark:text-[#7AD1E0] tabular-nums">
                {streakDays}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#476875] dark:text-[#9EC0CC]">Nhiệm vụ xong</p>
              <p className="mt-1 font-display text-2xl md:text-4xl font-extrabold text-[#276652] dark:text-[#7AD1B3] tabular-nums">
                {doneCount}/{reminders.length}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#476875] dark:text-[#9EC0CC]">Ngủ trung bình</p>
              <p className="mt-1 font-display text-2xl md:text-4xl font-extrabold text-[#3E5F8A] dark:text-[#95B8E6] tabular-nums">
                {avgSleep ? `${avgSleep}h` : "—"}
              </p>
            </div>
          </div>

          {/* 7-Day Mood Chart + Decorated Inline Editor */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <div className="flex items-baseline justify-between gap-2 mb-5">
                <h2 className="font-display text-lg font-bold text-[#1A3540] dark:text-[#EDF7FA]">
                  7 ngày gần nhất
                </h2>
                <span className="text-xs text-[#476875] dark:text-[#9EC0CC]">
                  Chạm ngày để sửa
                </span>
              </div>

              <div className="grid grid-cols-7 gap-2 md:gap-3 items-end h-[180px]">
                {days.map((day) => {
                  const log = moodLogs.find((l) => l.dateKey === day.dateKey);
                  const opt = log ? MOOD_OPTIONS.find((o) => o.score === log.score) : null;
                  const isSelected = selectedDateKey === day.dateKey;
                  const heightPct = log ? log.score * 18 + 10 : 12;

                  return (
                    <button
                      key={day.dateKey}
                      type="button"
                      onClick={() => handleSelectDay(day.dateKey)}
                      className="flex flex-col items-center justify-end h-full gap-2 group focus-visible:outline-none"
                    >
                      <span className="text-[11px] font-semibold text-[#476875] dark:text-[#A4C6D2] tabular-nums">
                        {log ? `${log.sleepHours}h` : "—"}
                      </span>
                      <div className="w-full max-w-[46px] h-[120px] bg-white/75 dark:bg-[#192832]/85 rounded-full flex items-end p-1 transition-colors group-hover:bg-white dark:group-hover:bg-[#223542]">
                        <div
                          className={`w-full rounded-full transition-all duration-300 ${
                            isSelected
                              ? "ring-2 ring-[#2C7A8C] dark:ring-[#7AD1E0] ring-offset-1 dark:ring-offset-[#192832]"
                              : ""
                          }`}
                          style={{
                            height: `${heightPct}%`,
                            backgroundColor: opt ? opt.barColor : "#88A8B8",
                          }}
                        />
                      </div>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full transition-colors ${
                          isSelected
                            ? "bg-[#2C7A8C] text-white"
                            : "text-[#385866] dark:text-[#B5D2DD]"
                        }`}
                      >
                        {day.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <form
              onSubmit={handleSaveDay}
              className="relative overflow-hidden lg:col-span-5 rounded-[28px] bg-white/90 dark:bg-[#1A2832]/92 backdrop-blur-md border border-[#CFE5EE] dark:border-[#304D5C] soft-card p-5 md:p-6 space-y-4"
            >
              <CardCornerDecor variant="sky" />
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#1A3540] dark:text-[#EDF7FA] tabular-nums">
                    Ngày {selectedDayInfo.displayDate}
                  </p>
                  {savedFeedback && (
                    <span className="text-xs font-bold text-[#276652] dark:text-[#7AD1B3]">
                      Đã lưu
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-5 gap-1.5">
                  {MOOD_OPTIONS.map((opt) => {
                    const Icon = getMoodIcon(opt.score);
                    const active = draftScore === opt.score;
                    return (
                      <button
                        key={opt.score}
                        type="button"
                        onClick={() => setDraftScore(opt.score)}
                        className={`flex flex-col items-center justify-center gap-1 py-2.5 px-1 rounded-2xl border transition-all min-h-[58px] ${
                          active
                            ? `${opt.activeBg} text-white border-transparent`
                            : `${opt.bg} dark:bg-[#142028] ${opt.text} dark:text-[#C5DCE4] border-transparent hover:border-[#9EC4D4] dark:hover:border-[#497285]`
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span className="text-[10px] font-semibold leading-tight text-center">
                          {opt.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="sleep-slider" className="font-semibold text-[#1A3540] dark:text-[#EDF7FA]">
                      Giấc ngủ
                    </label>
                    <span className="font-mono font-semibold text-[#226778] dark:text-[#7AD1E0] tabular-nums">
                      {draftSleep} giờ
                    </span>
                  </div>
                  <input
                    id="sleep-slider"
                    type="range"
                    min={3}
                    max={11}
                    step={0.5}
                    value={draftSleep}
                    onChange={(e) => setDraftSleep(Number(e.target.value))}
                    className="w-full accent-[#2C7A8C] dark:accent-[#7AD1E0] cursor-pointer"
                  />
                </div>

                <input
                  id="mood-note"
                  type="text"
                  aria-label="Ghi chú hôm nay"
                  value={draftNote}
                  onChange={(e) => setDraftNote(e.target.value)}
                  placeholder="Ghi chú ngắn (tự lưu vào Kho nhật ký)..."
                  className="w-full px-4 py-2.5 text-sm text-[#1A3540] dark:text-[#EDF7FA] placeholder:text-[#6B8B99] bg-[#F2F9FC] dark:bg-[#142028] border border-[#CFE3EB] dark:border-[#2F4B58] rounded-2xl focus:bg-white dark:focus:bg-[#1C2C36] focus:outline-none focus:border-[#2C7A8C]"
                />

                <button
                  type="submit"
                  className="w-full px-5 py-2.5 text-sm font-bold text-white bg-[#2C7A8C] rounded-full hover:bg-[#226170] transition-colors"
                >
                  Lưu ngày {selectedDayInfo.displayDate}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* BAND 2: Interactive Calendar & Date Notes */}
      <section
        id="tracker-calendar"
        ref={calendarRef}
        className="relative w-full overflow-hidden border-b border-[#E3DAF0] dark:border-[#342A48] bg-gradient-to-b from-[#F7F9FD] via-[#F6F3FB] to-[#F3EFF9] dark:from-[#161928] dark:via-[#1A1628] dark:to-[#181322] scroll-mt-16"
      >
        <div className="relative z-10 max-w-[1160px] mx-auto px-4 md:px-6 py-10 md:py-14 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
                Lịch & ghi chú từng ngày
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#61547A] dark:text-[#BEB3D4]">
                Chọn một ngày trên lịch để viết ghi chú riêng hoặc xem lại cảm xúc đã ghi nhận.
              </p>
            </div>
            <button
              type="button"
              onClick={handleJumpToday}
              className="self-start sm:self-auto px-4 py-1.5 text-xs font-bold rounded-full bg-white dark:bg-[#261E36] text-[#5B4695] dark:text-[#D5C7F7] border border-[#DDD4EE] dark:border-[#3E3256] hover:bg-[#EDE7F8] dark:hover:bg-[#322747] transition-colors whitespace-nowrap"
            >
              Về hôm nay
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Calendar Card */}
            <div className="relative overflow-hidden lg:col-span-7 rounded-[28px] bg-white/92 dark:bg-[#221B31]/92 border border-[#E4DBF2] dark:border-[#3A2F50] soft-card p-5 md:p-6">
              <CardCornerDecor variant="meadow" />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    aria-label="Tháng trước"
                    className="w-9 h-9 rounded-full inline-flex items-center justify-center bg-[#F4F0FA] dark:bg-[#2E2542] text-[#47386E] dark:text-[#DCD2F2] hover:bg-[#E7DDF5] dark:hover:bg-[#3A2E54] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <p className="font-display text-base md:text-lg font-extrabold text-[#2D233E] dark:text-[#F1ECF9] tabular-nums">
                    Tháng {calMonth.month + 1} / {calMonth.year}
                  </p>

                  <button
                    type="button"
                    onClick={handleNextMonth}
                    aria-label="Tháng sau"
                    className="w-9 h-9 rounded-full inline-flex items-center justify-center bg-[#F4F0FA] dark:bg-[#2E2542] text-[#47386E] dark:text-[#DCD2F2] hover:bg-[#E7DDF5] dark:hover:bg-[#3A2E54] transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1.5 text-center mb-2">
                  {WEEKDAY_HEADERS.map((wd) => (
                    <span
                      key={wd}
                      className="text-[11px] font-bold text-[#786A91] dark:text-[#A396BD] py-1"
                    >
                      {wd}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {monthCells.map((cell, idx) => {
                    if (!cell) {
                      return <div key={`empty-${idx}`} className="h-12" />;
                    }
                    const isSelected = calSelectedDate === cell.dateKey;
                    const isToday = todayKey === cell.dateKey;
                    const hasNote = Boolean(calendarNotes[cell.dateKey]?.note);
                    const mood = moodMap.get(cell.dateKey);
                    const moodColor = mood
                      ? MOOD_OPTIONS.find((o) => o.score === mood.score)?.barColor
                      : undefined;

                    return (
                      <button
                        key={cell.dateKey}
                        type="button"
                        onClick={() => handleSelectCalendarDate(cell.dateKey)}
                        className={`relative h-12 rounded-2xl flex flex-col items-center justify-center gap-0.5 border text-xs font-bold tabular-nums transition-all ${
                          isSelected
                            ? "bg-[#6D58A8] text-white border-[#6D58A8] shadow-sm"
                            : isToday
                              ? "bg-[#F1ECFA] dark:bg-[#322749] text-[#5B4695] dark:text-[#E5DCFA] border-[#B6A3E6] dark:border-[#6A579C]"
                              : "bg-[#FAF8FD] dark:bg-[#1B1528] text-[#2D233E] dark:text-[#E5DCF5] border-transparent hover:border-[#D6C9EC] dark:hover:border-[#493B6B]"
                        }`}
                      >
                        <span>{cell.day}</span>
                        <span className="flex items-center gap-1 h-1.5">
                          {moodColor && (
                            <span
                              className="w-1.5 h-1.5 rounded-full"
                              style={{ backgroundColor: isSelected ? "#FFFFFF" : moodColor }}
                            />
                          )}
                          {hasNote && (
                            <span
                              className={`w-1.5 h-1.5 rounded-full ${
                                isSelected ? "bg-[#FFE082]" : "bg-[#D97706] dark:bg-[#FBBF24]"
                              }`}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 pt-3 border-t border-[#EFEAF7] dark:border-[#342A4A] flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] text-[#61547A] dark:text-[#BEB3D4]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#D97706] dark:bg-[#FBBF24]" />
                    Ngày có ghi chú
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#57B894]" />
                    Ngày có điểm danh tâm trạng
                  </span>
                </div>
              </div>
            </div>

            {/* Date Note Editor Card */}
            <form
              onSubmit={handleSaveCalNote}
              className="relative overflow-hidden lg:col-span-5 rounded-[28px] bg-white/92 dark:bg-[#221B31]/92 border border-[#E4DBF2] dark:border-[#3A2F50] soft-card p-5 md:p-6 space-y-4"
            >
              <CardCornerDecor variant="lavender" />
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold text-[#6D58A8] dark:text-[#C5B2F0]">
                      Ghi chú theo lịch
                    </p>
                    <h3 className="font-display text-lg font-extrabold text-[#2D233E] dark:text-[#F1ECF9] tabular-nums">
                      Ngày {formatDisplayDate(calSelectedDate)}
                    </h3>
                  </div>
                  {calSavedFeedback && (
                    <span className="text-xs font-bold text-[#276652] dark:text-[#7AD1B3]">
                      Đã lưu
                    </span>
                  )}
                </div>

                {selectedCalMood && (
                  <div className="px-3.5 py-2.5 rounded-2xl bg-[#F5F1FB] dark:bg-[#1B1528] text-xs text-[#47386E] dark:text-[#DED5F2] flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-bold">
                      {MOOD_OPTIONS.find((o) => o.score === selectedCalMood.score)?.shortLabel}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">Ngủ {selectedCalMood.sleepHours} giờ</span>
                    {selectedCalMood.note && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="italic">“{selectedCalMood.note}”</span>
                      </>
                    )}
                  </div>
                )}

                <div>
                  <label htmlFor="calendar-day-note" className="sr-only">
                    Ghi chú cho ngày đã chọn
                  </label>
                  <textarea
                    id="calendar-day-note"
                    rows={4}
                    value={calNoteDraft}
                    onChange={(e) => setCalNoteDraft(e.target.value)}
                    placeholder={`Viết điều bạn muốn nhớ hoặc việc quan trọng cho ngày ${formatDisplayDate(calSelectedDate)}...`}
                    className="w-full px-4 py-3 text-sm text-[#2D233E] dark:text-[#F1ECF9] placeholder:text-[#8E81A5] bg-[#FAF8FD] dark:bg-[#1B1528] border border-[#E2D8F2] dark:border-[#3A2F50] rounded-2xl focus:bg-white dark:focus:bg-[#271F39] focus:outline-none focus:border-[#6D58A8] resize-none leading-relaxed"
                  />
                  {selectedCalNoteMeta?.updatedAtLabel && (
                    <p className="mt-1.5 text-[11px] text-[#786A91] dark:text-[#9E91B8] tabular-nums">
                      Lưu gần nhất: {selectedCalNoteMeta.updatedAtLabel}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="flex-1 px-5 py-2.5 text-sm font-bold text-white bg-[#6D58A8] rounded-full hover:bg-[#5B4695] transition-colors"
                  >
                    Lưu ghi chú ngày
                  </button>
                  {selectedCalNoteMeta && (
                    <button
                      type="button"
                      onClick={handleClearCalNote}
                      aria-label="Xóa ghi chú ngày này"
                      className="px-4 py-2.5 text-xs font-semibold text-[#7E2A2A] dark:text-[#F29BA6] bg-[#FCEAEA] dark:bg-[#3B1E26] rounded-full hover:brightness-95 transition-all"
                    >
                      Xóa
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* BAND 3: Lavender Dusk — Journal Archive with Exact Date & Time */}
      <section
        id="tracker-journal"
        ref={journalRef}
        className="relative w-full overflow-hidden border-b border-[#E1D7F0] dark:border-[#342A47] scroll-mt-16"
      >
        <img
          src={lavenderDuskBg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none opacity-70 dark:opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#F5F1FA]/68 via-[#F6F3FA]/82 to-[#F6F3FA]/92 dark:from-[#1B1526]/86 dark:via-[#181322]/90 dark:to-[#181322]/95 pointer-events-none"
        />

        <div className="relative z-10 max-w-[1160px] mx-auto px-4 md:px-6 py-10 md:py-14 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
                Kho lưu trữ nhật ký
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-[#61547A] dark:text-[#BEB3D4]">
                Lưu lại trọn vẹn những dòng tâm sự và ghi chú đã nhập kèm ngày giờ chính xác.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#786A91] dark:text-[#A396BD] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  aria-label="Tìm nhật ký đã lưu"
                  value={journalSearch}
                  onChange={(e) => setJournalSearch(e.target.value)}
                  placeholder="Tìm theo từ khóa, ngày..."
                  className="pl-8 pr-3 py-1.5 text-xs bg-white/90 dark:bg-[#231C31]/90 text-[#2D233E] dark:text-[#F1ECF9] placeholder:text-[#8E81A5] border border-[#DDD4EE] dark:border-[#3A2F50] rounded-full focus:outline-none focus:border-[#6D58A8]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Compose New Timestamped Journal Entry */}
            <form
              onSubmit={handleSaveNewJournal}
              className="relative overflow-hidden lg:col-span-5 rounded-[28px] bg-white/90 dark:bg-[#231C31]/92 backdrop-blur-md border border-[#E2D8F2] dark:border-[#3A2F50] soft-card p-5 md:p-6 space-y-4"
            >
              <CardCornerDecor variant="lavender" />
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#2D233E] dark:text-[#F1ECF9]">
                    Viết nhật ký mới
                  </p>
                  {journalSavedFeedback && (
                    <span className="text-xs font-bold text-[#276652] dark:text-[#7AD1B3]">
                      Đã lưu kho
                    </span>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="journal-date-input"
                    className="block text-xs font-semibold text-[#61547A] dark:text-[#BEB3D4] mb-1"
                  >
                    Ngày ghi nhận
                  </label>
                  <input
                    id="journal-date-input"
                    type="date"
                    value={journalDate}
                    onChange={(e) => setJournalDate(e.target.value || todayKey)}
                    className="w-full px-3.5 py-2 text-xs font-mono text-[#2D233E] dark:text-[#F1ECF9] bg-[#FAF8FD] dark:bg-[#1B1528] border border-[#E2D8F2] dark:border-[#3A2F50] rounded-2xl focus:outline-none focus:border-[#6D58A8]"
                  />
                </div>

                <div>
                  <label htmlFor="journal-content-input" className="sr-only">
                    Nội dung nhật ký
                  </label>
                  <textarea
                    id="journal-content-input"
                    rows={4}
                    value={journalDraft}
                    onChange={(e) => setJournalDraft(e.target.value)}
                    placeholder="Hôm nay lòng bạn thế nào? Viết ra đây để lưu giữ lại theo ngày giờ nhé..."
                    className="w-full px-4 py-3 text-sm text-[#2D233E] dark:text-[#F1ECF9] placeholder:text-[#8E81A5] bg-[#FAF8FD] dark:bg-[#1B1528] border border-[#E2D8F2] dark:border-[#3A2F50] rounded-2xl focus:bg-white dark:focus:bg-[#271F39] focus:outline-none focus:border-[#6D58A8] resize-none leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!journalDraft.trim()}
                  className="w-full px-5 py-2.5 text-sm font-bold text-white bg-[#6D58A8] rounded-full hover:bg-[#5B4695] disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                >
                  Lưu vào kho nhật ký
                </button>
              </div>
            </form>

            {/* Archived Journal Timeline */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "all", label: "Tất cả" },
                    { id: "journal", label: "Nhật ký" },
                    { id: "calendar", label: "Ghi chú lịch" },
                    { id: "mood", label: "Tâm trạng" },
                  ] as const
                ).map((tab) => {
                  const active = journalSourceFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setJournalSourceFilter(tab.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors ${
                        active
                          ? "bg-[#6D58A8] text-white"
                          : "bg-white/80 dark:bg-[#231C31]/80 text-[#61547A] dark:text-[#C5B9DB] hover:text-[#2D233E] dark:hover:text-[#F1ECF9]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {filteredJournal.length === 0 ? (
                <div className="relative overflow-hidden rounded-[26px] bg-white/85 dark:bg-[#231C31]/85 border border-[#E4DBF2] dark:border-[#3A2F50] p-8 text-center">
                  <CardCornerDecor variant="zen" />
                  <p className="relative z-10 text-sm text-[#61547A] dark:text-[#BEB3D4]">
                    {journalEntries.length === 0
                      ? "Chưa có dòng nhật ký nào được lưu. Khi bạn viết nhật ký, ghi chú lịch hoặc ghi chú tâm trạng, mọi bản ghi sẽ nằm gọn ở đây kèm ngày giờ."
                      : "Không tìm thấy bản ghi nào khớp với bộ lọc hiện tại."}
                  </p>
                </div>
              ) : (
                <ul className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
                  {filteredJournal.map((entry) => {
                    const moodLabel = entry.moodScore
                      ? MOOD_OPTIONS.find((o) => o.score === entry.moodScore)?.shortLabel
                      : null;

                    return (
                      <li
                        key={entry.id}
                        className="relative overflow-hidden rounded-2xl bg-white/90 dark:bg-[#231C31]/90 border border-[#E4DBF2] dark:border-[#3A2F50] px-4 py-3.5 backdrop-blur-sm"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold text-[#6D58A8] dark:text-[#C5B2F0] tabular-nums">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {entry.createdAtLabel}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#61547A] dark:text-[#BEB3D4]">
                                {SOURCE_LABELS[entry.source]}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#61547A] dark:text-[#BEB3D4]">
                                Ngày {formatDisplayDate(entry.dateKey)}
                              </span>
                              {moodLabel && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span className="text-[#276652] dark:text-[#7AD1B3]">
                                    {moodLabel}
                                  </span>
                                </>
                              )}
                            </div>

                            <p className="mt-2 text-sm text-[#2D233E] dark:text-[#F1ECF9] leading-relaxed whitespace-pre-wrap">
                              {entry.content}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onDeleteJournalEntry(entry.id)}
                            aria-label="Xóa mục nhật ký này"
                            className="p-1.5 text-[#9183AD] dark:text-[#9E91B8] hover:text-[#7E2A2A] dark:hover:text-[#F29BA6] rounded-full shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BAND 4: Autumn Leaves — Daily Gentle Quests */}
      <section
        id="tracker-quests"
        ref={questsSectionRef}
        className="relative w-full overflow-hidden border-b border-[#EAD9C0] dark:border-[#42352A] scroll-mt-16"
      >
        <img
          src={autumnLeavesBg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none opacity-75 dark:opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#FCF6EC]/62 via-[#FBF4E8]/74 to-[#FBF5EC]/82 dark:from-[#211A14]/84 dark:via-[#231B15]/88 dark:to-[#1C1612]/94 pointer-events-none"
        />

        <div className="relative z-10 max-w-[1160px] mx-auto px-4 md:px-6 py-10 md:py-14 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-2xl md:text-3xl font-extrabold text-[#3B2C1E] dark:text-[#F6ECE0]">
              Nhiệm vụ nhỏ
            </h2>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-colors capitalize ${
                      active
                        ? "bg-[#A86B2D] text-white"
                        : "bg-white/75 dark:bg-[#2E241C] text-[#6E543A] dark:text-[#D5C1A8] hover:text-[#3B2C1E] dark:hover:text-[#F6ECE0]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <ul className="lg:col-span-7 space-y-2.5">
              {filteredReminders.length === 0 ? (
                <li className="py-8 text-center text-sm text-[#7A6147] dark:text-[#C9B399] bg-white/75 dark:bg-[#241C16]/80 rounded-2xl">
                  Chưa có nhiệm vụ nào.
                </li>
              ) : (
                filteredReminders.map((item) => (
                  <li
                    key={item.id}
                    className={`flex items-center gap-3.5 px-4 py-3.5 rounded-2xl border backdrop-blur-sm transition-all ${
                      item.done
                        ? "bg-[#EAF5EF]/88 dark:bg-[#1D322B]/88 border-[#C4E0D4] dark:border-[#32574A]"
                        : "bg-white/88 dark:bg-[#261E18]/90 border-[#E6D4BC] dark:border-[#47382B]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleReminder(item.id)}
                      aria-label={`Hoàn thành ${item.title}`}
                      className={`w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${
                        item.done
                          ? "bg-[#4A967D] border-[#4A967D] text-white"
                          : "bg-white dark:bg-[#31261E] border-[#D4B58D] dark:border-[#6D553D] hover:border-[#A86B2D]"
                      }`}
                    >
                      {item.done && <Check className="w-4 h-4" strokeWidth={2.8} />}
                    </button>

                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-sm font-semibold leading-snug ${
                          item.done
                            ? "line-through text-[#5A756A] dark:text-[#86B8A6]"
                            : "text-[#3B2C1E] dark:text-[#F6ECE0]"
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#7D644B] dark:text-[#C5B096] mt-0.5 tabular-nums">
                        {item.timeLabel} · {item.category}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDeleteReminder(item.id)}
                      aria-label={`Xóa ${item.title}`}
                      className="p-1.5 text-[#9A7F64] dark:text-[#B59F85] hover:text-[#7E2A2A] dark:hover:text-[#F29BA6] rounded-full shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))
              )}
            </ul>

            <form
              onSubmit={handleAddQuest}
              className="relative overflow-hidden lg:col-span-5 rounded-[28px] bg-white/90 dark:bg-[#241C16]/92 backdrop-blur-md border border-[#E6D4BC] dark:border-[#47382B] soft-card p-5 space-y-3"
            >
              <CardCornerDecor variant="autumn" />
              <div className="relative z-10 space-y-3">
                <p className="text-sm font-bold text-[#3B2C1E] dark:text-[#F6ECE0]">
                  Thêm thói quen mới
                </p>
                <input
                  id="quest-title"
                  type="text"
                  aria-label="Tên nhiệm vụ mới"
                  value={questTitle}
                  onChange={(e) => setQuestTitle(e.target.value)}
                  placeholder="Ví dụ: uống 1 ly nước ấm"
                  className="w-full px-4 py-2.5 text-sm text-[#3B2C1E] dark:text-[#F6ECE0] placeholder:text-[#9A8066] bg-[#FCF7EE] dark:bg-[#1B1510] border border-[#E5D3B8] dark:border-[#493A2D] rounded-2xl focus:bg-white dark:focus:bg-[#2A211A] focus:outline-none focus:border-[#A86B2D]"
                />
                <div className="flex items-center gap-2">
                  <select
                    aria-label="Nhóm thói quen"
                    value={questCategory}
                    onChange={(e) => setQuestCategory(e.target.value as SuggestedReminder["category"])}
                    className="flex-1 px-3 py-2 text-xs text-[#3B2C1E] dark:text-[#F6ECE0] bg-[#FCF7EE] dark:bg-[#1B1510] border border-[#E5D3B8] dark:border-[#493A2D] rounded-2xl focus:outline-none focus:border-[#A86B2D]"
                  >
                    <option value="giấc ngủ">Giấc ngủ</option>
                    <option value="vận động">Vận động</option>
                    <option value="cảm xúc">Cảm xúc</option>
                    <option value="kết nối">Kết nối</option>
                  </select>
                  <input
                    type="text"
                    aria-label="Giờ nhắc"
                    value={questTime}
                    onChange={(e) => setQuestTime(e.target.value)}
                    className="w-20 px-3 py-2 text-xs font-mono tabular-nums text-[#3B2C1E] dark:text-[#F6ECE0] bg-[#FCF7EE] dark:bg-[#1B1510] border border-[#E5D3B8] dark:border-[#493A2D] rounded-2xl focus:outline-none focus:border-[#A86B2D]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1 px-4 py-2 text-xs font-bold text-white bg-[#A86B2D] rounded-full hover:bg-[#8E5822] shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    Thêm
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* BAND 5: Light Quick Ideas & Optional Warning Toggle */}
      <section
        id="tracker-ideas"
        ref={ideasRef}
        className="relative w-full overflow-hidden bg-[#F6F3FA] dark:bg-[#181322] scroll-mt-16"
      >
        <div className="relative z-10 max-w-[1160px] mx-auto px-4 md:px-6 py-10 md:py-12 space-y-6">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-display text-lg font-bold text-[#2D233E] dark:text-[#F1ECF9]">
              Gợi ý nhẹ nhàng
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {QUICK_HABIT_IDEAS.map((idea) => {
              const added = reminders.some(
                (r) => r.title.toLowerCase() === idea.title.toLowerCase()
              );
              return (
                <button
                  key={idea.title}
                  type="button"
                  disabled={added}
                  onClick={() => onAddReminder(idea, "manual")}
                  className={`relative overflow-hidden text-left p-4 rounded-2xl border backdrop-blur-sm transition-colors flex flex-col justify-between gap-3 ${
                    added
                      ? "bg-[#EAF5EF]/80 dark:bg-[#1D322B]/80 border-[#C4E0D4] dark:border-[#32574A] cursor-default"
                      : "bg-white/90 dark:bg-[#231C31]/90 border-[#E2D8F2] dark:border-[#3A2F50] hover:bg-white dark:hover:bg-[#2B223C]"
                  }`}
                >
                  <CardCornerDecor variant="lavender" />
                  <p className="relative z-10 text-sm font-semibold text-[#2D233E] dark:text-[#F1ECF9] leading-snug">
                    {idea.title}
                  </p>
                  <span
                    className={`relative z-10 inline-flex items-center gap-1 text-xs font-semibold tabular-nums ${
                      added
                        ? "text-[#276652] dark:text-[#7AD1B3]"
                        : "text-[#6D58A8] dark:text-[#C5B2F0]"
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Đã thêm
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        {idea.timeLabel} · Thêm
                      </>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#E4DBF2] dark:border-[#342A47]">
            <button
              type="button"
              onClick={() => setShowWarnings((v) => !v)}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#8A5A00] dark:text-[#F0C173] hover:underline"
            >
              <AlertCircle className="w-4 h-4" />
              Khi nào nên gặp chuyên gia?
              {showWarnings ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {showWarnings && (
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-[#5B4F70] dark:text-[#C5B9DB]">
                {SPECIALIST_WARNING_SIGNS.map((sign) => (
                  <li key={sign}>— {sign}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
