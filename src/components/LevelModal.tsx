import {
  BookHeart,
  CheckCircle2,
  ChevronRight,
  Fish,
  Flower2,
  HeartPulse,
  MessageCircleHeart,
  SmilePlus,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import type { AppTab } from "../types";
import { sfx } from "../utils/sfx";
import type { GameMode } from "./MiniGamesView";

export interface LevelProgressInfo {
  level: number;
  title: string;
  currentExp: number;
  levelMinExp: number;
  nextExp: number;
  remainingExp: number;
  percent: number;
}

interface LevelModalProps {
  open: boolean;
  levelInfo: LevelProgressInfo;
  todayMoodLogged: boolean;
  completedReminders: number;
  totalReminders: number;
  journalCount: number;
  bloomedTotal: number;
  aquariumFeeds: number;
  messageCount: number;
  onClose: () => void;
  onNavigateTab: (tab: AppTab, opts?: { trackerSection?: "top" | "quests"; gameMode?: GameMode }) => void;
}

export function LevelModal({
  open,
  levelInfo,
  todayMoodLogged,
  completedReminders,
  totalReminders,
  journalCount,
  bloomedTotal,
  aquariumFeeds,
  messageCount,
  onClose,
  onNavigateTab,
}: LevelModalProps) {
  if (!open) return null;

  const quests = [
    {
      id: "mood",
      icon: SmilePlus,
      iconClass: "text-[#8C5B2B] dark:text-[#FCD34D] bg-[#FEF4E4] dark:bg-[#3B2E1E]",
      title: "Ghi nhận tâm trạng hôm nay",
      reward: "+10 điểm",
      status: todayMoodLogged ? "Đã xong hôm nay" : "Chưa làm hôm nay",
      done: todayMoodLogged,
      actionLabel: todayMoodLogged ? "Xem lại" : "Ghi ngay",
      onAction: () => onNavigateTab("tracker", { trackerSection: "top" }),
    },
    {
      id: "reminder",
      icon: CheckCircle2,
      iconClass: "text-[#276652] dark:text-[#7AD1B3] bg-[#E8F6F1] dark:bg-[#1E362F]",
      title: "Hoàn thành 1 nhắc nhở tự chăm sóc",
      reward: "+10 điểm",
      status: `Đã xong ${completedReminders}/${totalReminders} nhắc nhở`,
      done: totalReminders > 0 && completedReminders === totalReminders,
      actionLabel: "Mở danh sách",
      onAction: () => onNavigateTab("tracker", { trackerSection: "quests" }),
    },
    {
      id: "aquarium",
      icon: Fish,
      iconClass: "text-[#2B7BA8] dark:text-[#84D2F6] bg-[#E6F5FD] dark:bg-[#1B3147]",
      title: "Rải thức ăn cho cá ở Thuỷ cung",
      reward: "+2 điểm/hạt · Cá lạ +5",
      status: `Đã cho ăn ${aquariumFeeds} lần`,
      done: false,
      actionLabel: "Vào Thuỷ cung",
      onAction: () => onNavigateTab("games", { gameMode: "aquarium" }),
    },
    {
      id: "garden",
      icon: Flower2,
      iconClass: "text-[#B54C78] dark:text-[#F9A8D4] bg-[#FDECF3] dark:bg-[#3A2231]",
      title: "Chăm sóc & thu hoạch hoa",
      reward: "+2–10 điểm · Mốc 10 hoa +35",
      status: `Đã nở ${bloomedTotal} bông hoa`,
      done: false,
      actionLabel: "Tưới hoa",
      onAction: () => onNavigateTab("games", { gameMode: "garden" }),
    },
    {
      id: "shooter",
      icon: Target,
      iconClass: "text-[#5B4695] dark:text-[#C5B2F0] bg-[#EFEAF9] dark:bg-[#2F2547]",
      title: "Bắn tan mây lo âu",
      reward: "+10 điểm/đợt · Boss +20",
      status: "Luyện tập thư giãn bất kỳ lúc nào",
      done: false,
      actionLabel: "Chơi ngay",
      onAction: () => onNavigateTab("games", { gameMode: "shooter" }),
    },
    {
      id: "breathe",
      icon: HeartPulse,
      iconClass: "text-[#1D7A68] dark:text-[#6EE7B7] bg-[#E6F7F4] dark:bg-[#1A3531]",
      title: "Hoàn thành 1 chu kỳ thở sâu",
      reward: "+15 điểm",
      status: "Giúp thả lỏng cơ thể tức thì",
      done: false,
      actionLabel: "Tập thở",
      onAction: () => onNavigateTab("breathe"),
    },
    {
      id: "journal",
      icon: BookHeart,
      iconClass: "text-[#9A526F] dark:text-[#FBCFE8] bg-[#FAF0F4] dark:bg-[#382330]",
      title: "Viết 1 dòng nhật ký nhỏ",
      reward: "+5 điểm",
      status: `Đã lưu ${journalCount} ghi chép`,
      done: false,
      actionLabel: "Viết ngay",
      onAction: () => onNavigateTab("tracker", { trackerSection: "top" }),
    },
    {
      id: "chat",
      icon: MessageCircleHeart,
      iconClass: "text-[#5B4695] dark:text-[#D9CCF8] bg-[#F2ECFA] dark:bg-[#302549]",
      title: "Tâm sự cùng SereneMind",
      reward: "+5 điểm/lượt",
      status: `${messageCount} tin nhắn đã trò chuyện`,
      done: false,
      actionLabel: "Nhắn tin",
      onAction: () => onNavigateTab("chat"),
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="level-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[62] flex items-center justify-center p-4 bg-[#2D233E]/45 dark:bg-black/70 backdrop-blur-xs cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-[32px] bg-white dark:bg-[#241D33] border border-[#E4DBF2] dark:border-[#3A2F50] soft-card p-6 md:p-7 animate-popup-in cursor-default"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B4695] dark:text-[#D9CCF8]">
              <Sparkles className="w-3.5 h-3.5 text-[#F59E0B] dark:text-[#FCD34D]" />
              Hành trình bình yên của bạn
            </span>
            <h3
              id="level-modal-title"
              className="mt-1 font-display text-2xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]"
            >
              Cấp {levelInfo.level} · {levelInfo.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              sfx.playTap();
              onClose();
            }}
            aria-label="Đóng bảng cấp độ"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-[#61547A] dark:text-[#CFC3E6] bg-[#F3EEFA] dark:bg-[#32274A] hover:bg-[#E7DDF6] dark:hover:bg-[#3E3159] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Remaining XP summary card */}
        <div className="mt-4 rounded-2xl bg-gradient-to-br from-[#EDF7FE] via-[#F4EEFC] to-[#FEF6EC] dark:from-[#1B2C42] dark:via-[#2C2242] dark:to-[#32283A] border border-[#D4E6F6] dark:border-[#3F4A6D] p-4 space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-display text-base font-extrabold text-[#1E4F73] dark:text-[#C2E4FB] tabular-nums">
              Còn{" "}
              <span className="text-2xl text-[#5B4695] dark:text-[#FDE047]">
                {levelInfo.remainingExp}
              </span>{" "}
              điểm nữa sẽ lên Cấp {levelInfo.level + 1}
            </p>
            <span className="text-xs font-bold text-[#5B4695] dark:text-[#D9CCF8] tabular-nums">
              {levelInfo.currentExp}/{levelInfo.nextExp} điểm ({levelInfo.percent}%)
            </span>
          </div>

          <div className="h-3 w-full rounded-full bg-white/80 dark:bg-[#1E293B] overflow-hidden border border-[#DCE6F5] dark:border-[#37435B]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#818CF8] to-[#F472B6] transition-all duration-300"
              style={{ width: `${levelInfo.percent}%` }}
            />
          </div>

          <p className="text-xs text-[#4F486A] dark:text-[#C9C1DE] leading-relaxed">
            Mỗi lần lên cấp mới, Thuỷ cung sẽ thưởng{" "}
            <strong className="font-bold text-[#2B7BA8] dark:text-[#84D2F6]">
              1 loài cá ngẫu nhiên
            </strong>{" "}
            (chọn thêm vào bể hoặc ẩn, vẫn luôn sở hữu) cùng pháo hoa và tiếng hoan hô chúc mừng!
          </p>
        </div>

        {/* Small quests list */}
        <div className="mt-5">
          <h4 className="font-display text-sm font-extrabold text-[#2D233E] dark:text-[#F1ECF9] mb-3">
            Nhiệm vụ nhỏ để thêm điểm lên cấp
          </h4>
          <div className="space-y-2.5">
            {quests.map((q) => {
              const Icon = q.icon;
              return (
                <div
                  key={q.id}
                  className={`flex items-center justify-between gap-3 rounded-2xl border p-3 transition-colors ${
                    q.done
                      ? "bg-[#F2FBF7] dark:bg-[#182B26] border-[#C9EBD9] dark:border-[#2C5245]"
                      : "bg-[#FAF8FD] dark:bg-[#1E172B] border-[#E8E0F4] dark:border-[#362B4D]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl inline-flex items-center justify-center shrink-0 ${q.iconClass}`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#2D233E] dark:text-[#F1ECF9] truncate">
                        {q.title}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] mt-0.5">
                        <span className="font-bold text-[#2B7BA8] dark:text-[#84D2F6]">
                          {q.reward}
                        </span>
                        <span aria-hidden="true" className="text-[#C2B7D9] dark:text-[#574973]">
                          ·
                        </span>
                        <span className="text-[#786A91] dark:text-[#A99CC2]">
                          {q.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      sfx.playTap();
                      onClose();
                      q.onAction();
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-bold text-[#5B4695] dark:text-[#E4DBF9] bg-white dark:bg-[#2F2547] border border-[#DFD5F2] dark:border-[#493A6E] hover:bg-[#EFEAF9] dark:hover:bg-[#3A2E58] transition-colors shrink-0 whitespace-nowrap"
                  >
                    <span>{q.actionLabel}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
