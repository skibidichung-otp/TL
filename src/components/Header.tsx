import {
  Cloud,
  Gamepad2,
  HeartHandshake,
  HeartPulse,
  LogOut,
  MessageCircleHeart,
  Moon,
  Sun,
  UserRound,
} from "lucide-react";
import type { AppTab } from "../types";
import { AmbientMusicControl } from "./AmbientMusicControl";

interface HeaderProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  level: number;
  exp: number;
  userName: string;
  isDark: boolean;
  isDriveConnected?: boolean;
  onOpenDrive: () => void;
  onOpenLevel: () => void;
  onToggleTheme: () => void;
  onOpenProfile: () => void;
  onLogout: () => void;
}

const TABS: Array<{ id: AppTab; label: string; icon: typeof MessageCircleHeart }> = [
  { id: "chat", label: "Nhắn tin", icon: MessageCircleHeart },
  { id: "tracker", label: "Theo dõi", icon: HeartHandshake },
  { id: "games", label: "Trò chơi", icon: Gamepad2 },
  { id: "breathe", label: "Sức khoẻ", icon: HeartPulse },
];

export function Header({
  activeTab,
  onSelectTab,
  level,
  exp,
  userName,
  isDark,
  isDriveConnected = false,
  onOpenDrive,
  onOpenLevel,
  onToggleTheme,
  onOpenProfile,
  onLogout,
}: HeaderProps) {
  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F6F3FA]/90 dark:bg-[#181322]/90 backdrop-blur-md border-b border-[#E4DBF2] dark:border-[#342A47] transition-colors">
        <div className="max-w-[1160px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectTab("chat")}
            className="font-display text-xl font-extrabold tracking-tight text-[#2D233E] dark:text-[#F1ECF9] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D58A8]"
          >
            SereneMind
          </button>

          <nav
            aria-label="Điều hướng chính"
            className="hidden sm:flex items-center gap-1.5 p-1 bg-[#EFEAF7] dark:bg-[#241D33] rounded-full border border-[#E4DBF2] dark:border-[#3A2F50]"
          >
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelectTab(tab.id)}
                  className={`px-4 py-1.5 text-sm font-semibold rounded-full transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D58A8] ${
                    active
                      ? "bg-white dark:bg-[#3A2E57] text-[#5B4695] dark:text-[#EFEAF9] shadow-sm"
                      : "text-[#61547A] dark:text-[#B5A9CC] hover:text-[#2D233E] dark:hover:text-[#F1ECF9]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenLevel}
              title="Xem tiến độ lên cấp và nhiệm vụ nhận điểm"
              aria-label={`Cấp ${level}, ${exp} điểm. Nhấn để xem tiến độ lên cấp và nhiệm vụ`}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-bold text-[#5B4695] dark:text-[#D9CCF8] bg-[#EDE7F8] dark:bg-[#2E2444] border border-[#D9CCF0] dark:border-[#493B69] rounded-full hover:bg-[#E4DBF5] dark:hover:bg-[#392D54] transition-colors whitespace-nowrap shrink-0 tabular-nums cursor-pointer"
            >
              <span>Cấp {level}</span>
              <span aria-hidden="true" className="hidden md:inline">·</span>
              <span className="hidden md:inline">{exp} điểm</span>
            </button>

            <AmbientMusicControl />

            <button
              type="button"
              onClick={onOpenDrive}
              title="Google Drive"
              aria-label="Mở Google Drive"
              className={`w-8 h-8 rounded-full inline-flex items-center justify-center border transition-colors shrink-0 ${
                isDriveConnected
                  ? "text-[#2B6CB0] dark:text-[#8AB9F7] bg-[#EBF3FE] dark:bg-[#1E2E4A] border-[#C6DDF9] dark:border-[#344F78] hover:bg-[#DBEAFE] dark:hover:bg-[#273B5E]"
                  : "text-[#61547A] dark:text-[#CEC3E3] bg-white dark:bg-[#282039] border-[#E4DBF2] dark:border-[#3E3256] hover:bg-[#EFEAF7] dark:hover:bg-[#362B4D]"
              }`}
            >
              <Cloud className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              title={isDark ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}
              aria-label={isDark ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}
              className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#5B4695] dark:text-[#F2D388] bg-white dark:bg-[#282039] border border-[#E4DBF2] dark:border-[#3E3256] hover:bg-[#EFEAF7] dark:hover:bg-[#362B4D] transition-colors shrink-0"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenProfile}
              title="Thông tin người dùng"
              aria-label={`Chỉnh sửa thông tin người dùng (${userName})`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#5B4695] dark:text-[#DFD5F5] bg-white dark:bg-[#241D33] border border-[#E4DBF2] dark:border-[#3B3052] rounded-full hover:bg-[#EFEAF7] dark:hover:bg-[#322847] transition-colors whitespace-nowrap shrink-0 max-w-[130px]"
            >
              <UserRound className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{userName}</span>
            </button>

            <button
              type="button"
              onClick={onLogout}
              title="Đổi tài khoản"
              aria-label="Đổi tài khoản"
              className="w-8 h-8 rounded-full inline-flex items-center justify-center text-[#61547A] dark:text-[#CEC3E3] bg-white dark:bg-[#241D33] border border-[#E4DBF2] dark:border-[#3B3052] hover:bg-[#EFEAF7] dark:hover:bg-[#322847] hover:text-[#2D233E] dark:hover:text-[#F1ECF9] transition-colors shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      <nav
        aria-label="Điều hướng di động"
        className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#211A30]/95 backdrop-blur-md border-t border-[#E4DBF2] dark:border-[#382D4D] px-2 py-1.5 grid grid-cols-4 gap-1"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center min-h-[48px] rounded-2xl transition-colors ${
                active
                  ? "bg-[#EDE7F8] dark:bg-[#372B52] text-[#5B4695] dark:text-[#EFEAF9]"
                  : "text-[#61547A] dark:text-[#A99CC2]"
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.9} />
              <span className="text-[11px] font-semibold mt-0.5 leading-none">{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
