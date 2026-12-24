import { Check, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AGE_GROUPS, PRONOUN_PRESETS } from "../data/wellnessData";
import type { UserProfile } from "../types";

interface ProfileModalProps {
  open: boolean;
  profile: UserProfile;
  onSave: (updates: {
    displayName: string;
    ageGroup: string;
    userPronoun: string;
    botPronoun: string;
    personaSummary: string;
  }) => void;
  onClose: () => void;
}

function detectPronounPreset(botPronoun: string, userPronoun: string): string {
  const matched = PRONOUN_PRESETS.find(
    (p) => p.botPronoun === botPronoun && p.userPronoun === userPronoun
  );
  return matched ? matched.id : "custom";
}

export function ProfileModal({ open, profile, onSave, onClose }: ProfileModalProps) {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [ageGroup, setAgeGroup] = useState(profile.ageGroup);
  const [selectedPreset, setSelectedPreset] = useState(() =>
    detectPronounPreset(profile.botPronoun, profile.userPronoun)
  );
  const [customBotPronoun, setCustomBotPronoun] = useState(profile.botPronoun);
  const [customUserPronoun, setCustomUserPronoun] = useState(profile.userPronoun);
  const [personaSummary, setPersonaSummary] = useState(profile.personaSummary);

  useEffect(() => {
    if (!open) return;
    setDisplayName(profile.displayName);
    setAgeGroup(profile.ageGroup || AGE_GROUPS[1]);
    setSelectedPreset(detectPronounPreset(profile.botPronoun, profile.userPronoun));
    setCustomBotPronoun(profile.botPronoun || "mình");
    setCustomUserPronoun(profile.userPronoun || "bạn");
    setPersonaSummary(profile.personaSummary || "");
  }, [open, profile]);

  if (!open) return null;

  const activePreset = PRONOUN_PRESETS.find((p) => p.id === selectedPreset);
  const finalBotPronoun =
    selectedPreset === "custom"
      ? customBotPronoun.trim() || "mình"
      : activePreset?.botPronoun ?? "mình";
  const finalUserPronoun =
    selectedPreset === "custom"
      ? customUserPronoun.trim() || "bạn"
      : activePreset?.userPronoun ?? "bạn";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      displayName: displayName.trim().slice(0, 40) || profile.displayName || profile.userKey,
      ageGroup,
      userPronoun: finalUserPronoun.slice(0, 20),
      botPronoun: finalBotPronoun.slice(0, 20),
      personaSummary: personaSummary.trim().slice(0, 240),
    });
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Chỉnh sửa thông tin người dùng"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D233E]/35 dark:bg-black/60 backdrop-blur-[3px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[540px] max-h-[88vh] overflow-y-auto rounded-[32px] bg-white dark:bg-[#231C31] border border-[#E4DBF2] dark:border-[#3A2F50] shadow-[0_24px_60px_-18px_rgba(92,70,150,0.3)] dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.75)] p-6 sm:p-7 animate-popup-in"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#EDE7F8] dark:bg-[#33274D] text-[#5B4695] dark:text-[#C5B2F0] flex items-center justify-center shrink-0">
              <UserRound className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
                Thông tin người dùng
              </h2>
              <p className="mt-0.5 text-xs text-[#61547A] dark:text-[#BEB3D4]">
                Tuỳ chỉnh tên gọi, độ tuổi và cách xưng hô bất cứ lúc nào.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#61547A] dark:text-[#BEB3D4] hover:bg-[#EFEAF7] dark:hover:bg-[#322847] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          <div>
            <label
              htmlFor="profile-display-name"
              className="block text-xs font-bold text-[#2D233E] dark:text-[#EFEAF9] mb-1.5"
            >
              Tên hiển thị / biệt danh
            </label>
            <input
              id="profile-display-name"
              type="text"
              maxLength={40}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Nhập tên bạn muốn SereneMind gọi"
              className="w-full px-4 py-2.5 text-sm text-[#2D233E] dark:text-[#F1ECF9] placeholder:text-[#8E81A5] bg-[#F6F3FA] dark:bg-[#1A1426] border border-[#E4DBF2] dark:border-[#3B3052] rounded-2xl focus:bg-white dark:focus:bg-[#231B33] focus:outline-none focus:border-[#6D58A8] dark:focus:border-[#9E87D9]"
            />
          </div>

          <div>
            <p className="text-xs font-bold text-[#2D233E] dark:text-[#EFEAF9] mb-2">
              Độ tuổi
            </p>
            <div className="flex flex-wrap gap-2">
              {AGE_GROUPS.map((age) => {
                const active = ageGroup === age;
                return (
                  <button
                    key={age}
                    type="button"
                    onClick={() => setAgeGroup(age)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-full border transition-all ${
                      active
                        ? "bg-[#6D58A8] text-white border-[#6D58A8]"
                        : "bg-[#F6F3FA] dark:bg-[#1C1629] text-[#47386E] dark:text-[#D1C6E6] border-[#E4DBF2] dark:border-[#3B3052] hover:bg-[#EDE7F8] dark:hover:bg-[#2E2444]"
                    }`}
                  >
                    {age}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-[#2D233E] dark:text-[#EFEAF9] mb-2">
              Cách xưng hô khi trò chuyện
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {PRONOUN_PRESETS.map((preset) => {
                const active = selectedPreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSelectedPreset(preset.id)}
                    className={`px-3.5 py-2.5 text-left text-xs font-semibold rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                      active
                        ? "bg-[#EDE7F8] dark:bg-[#3A2E57] text-[#47386E] dark:text-[#F1ECF9] border-[#6D58A8] dark:border-[#9E87D9]"
                        : "bg-[#F6F3FA] dark:bg-[#1C1629] text-[#61547A] dark:text-[#BEB3D4] border-[#E4DBF2] dark:border-[#3B3052] hover:bg-[#EDE7F8]/60 dark:hover:bg-[#2E2444]"
                    }`}
                  >
                    <span>{preset.label}</span>
                    {active && (
                      <Check className="w-3.5 h-3.5 text-[#6D58A8] dark:text-[#C5B2F0] shrink-0" />
                    )}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setSelectedPreset("custom")}
                className={`px-3.5 py-2.5 text-left text-xs font-semibold rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                  selectedPreset === "custom"
                    ? "bg-[#EDE7F8] dark:bg-[#3A2E57] text-[#47386E] dark:text-[#F1ECF9] border-[#6D58A8] dark:border-[#9E87D9]"
                    : "bg-[#F6F3FA] dark:bg-[#1C1629] text-[#61547A] dark:text-[#BEB3D4] border-[#E4DBF2] dark:border-[#3B3052] hover:bg-[#EDE7F8]/60 dark:hover:bg-[#2E2444]"
                }`}
              >
                <span>Tự nhập xưng hô riêng</span>
                {selectedPreset === "custom" && (
                  <Check className="w-3.5 h-3.5 text-[#6D58A8] dark:text-[#C5B2F0] shrink-0" />
                )}
              </button>
            </div>

            {selectedPreset === "custom" && (
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="profile-bot-pronoun"
                    className="block text-[11px] font-semibold text-[#61547A] dark:text-[#BEB3D4] mb-1"
                  >
                    SereneMind xưng là
                  </label>
                  <input
                    id="profile-bot-pronoun"
                    type="text"
                    maxLength={20}
                    value={customBotPronoun}
                    onChange={(e) => setCustomBotPronoun(e.target.value)}
                    placeholder="VD: mình, tớ, em..."
                    className="w-full px-3 py-2 text-xs text-[#2D233E] dark:text-[#F1ECF9] bg-[#F6F3FA] dark:bg-[#1A1426] border border-[#E4DBF2] dark:border-[#3B3052] rounded-xl focus:bg-white dark:focus:bg-[#231B33] focus:outline-none focus:border-[#6D58A8]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="profile-user-pronoun"
                    className="block text-[11px] font-semibold text-[#61547A] dark:text-[#BEB3D4] mb-1"
                  >
                    Gọi bạn là
                  </label>
                  <input
                    id="profile-user-pronoun"
                    type="text"
                    maxLength={20}
                    value={customUserPronoun}
                    onChange={(e) => setCustomUserPronoun(e.target.value)}
                    placeholder="VD: bạn, cậu, chị..."
                    className="w-full px-3 py-2 text-xs text-[#2D233E] dark:text-[#F1ECF9] bg-[#F6F3FA] dark:bg-[#1A1426] border border-[#E4DBF2] dark:border-[#3B3052] rounded-xl focus:bg-white dark:focus:bg-[#231B33] focus:outline-none focus:border-[#6D58A8]"
                  />
                </div>
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor="profile-persona-summary"
              className="block text-xs font-bold text-[#2D233E] dark:text-[#EFEAF9] mb-1.5"
            >
              Đôi điều về bạn (sở thích, thói quen hoặc điều muốn AI nhớ)
            </label>
            <textarea
              id="profile-persona-summary"
              rows={2}
              maxLength={240}
              value={personaSummary}
              onChange={(e) => setPersonaSummary(e.target.value)}
              placeholder="VD: Đang ôn thi, thích nghe nhạc lofi nhẹ và uống trà hoa cúc buổi tối..."
              className="w-full resize-none px-3.5 py-2.5 text-xs text-[#2D233E] dark:text-[#F1ECF9] placeholder:text-[#8E81A5] bg-[#F6F3FA] dark:bg-[#1A1426] border border-[#E4DBF2] dark:border-[#3B3052] rounded-2xl focus:bg-white dark:focus:bg-[#231B33] focus:outline-none focus:border-[#6D58A8] dark:focus:border-[#9E87D9]"
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-bold text-[#61547A] dark:text-[#BEB3D4] rounded-full hover:bg-[#EFEAF7] dark:hover:bg-[#322847] transition-colors"
            >
              Huỷ
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 text-xs font-bold text-white bg-[#6D58A8] rounded-full hover:bg-[#5B4695] soft-btn transition-all"
            >
              Lưu thông tin
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
