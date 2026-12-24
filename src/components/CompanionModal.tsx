import { Check, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AI_PERSONALITIES, AI_ROLES } from "../data/wellnessData";

interface CompanionModalProps {
  open: boolean;
  initialRole: string;
  initialPersonality: string;
  initialCustomNote: string;
  onSave: (aiRole: string, aiPersonality: string, aiCustomNote: string) => void;
  onClose: () => void;
}

export function CompanionModal({
  open,
  initialRole,
  initialPersonality,
  initialCustomNote,
  onSave,
  onClose,
}: CompanionModalProps) {
  const isPresetRole = AI_ROLES.some((r) => r.id === initialRole);
  const isPresetPersonality = AI_PERSONALITIES.some((p) => p.id === initialPersonality);

  const [selectedRole, setSelectedRole] = useState(
    isPresetRole ? initialRole : "custom"
  );
  const [customRole, setCustomRole] = useState(isPresetRole ? "" : initialRole);

  const [selectedPersonality, setSelectedPersonality] = useState(
    isPresetPersonality ? initialPersonality : "custom"
  );
  const [customPersonality, setCustomPersonality] = useState(
    isPresetPersonality ? "" : initialPersonality
  );

  const [customNote, setCustomNote] = useState(initialCustomNote);

  useEffect(() => {
    if (!open) return;
    const presetR = AI_ROLES.some((r) => r.id === initialRole);
    const presetP = AI_PERSONALITIES.some((p) => p.id === initialPersonality);
    setSelectedRole(presetR ? initialRole : "custom");
    setCustomRole(presetR ? "" : initialRole);
    setSelectedPersonality(presetP ? initialPersonality : "custom");
    setCustomPersonality(presetP ? "" : initialPersonality);
    setCustomNote(initialCustomNote);
  }, [open, initialRole, initialPersonality, initialCustomNote]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalRole =
      selectedRole === "custom" ? customRole.trim() || "best_friend" : selectedRole;
    const finalPersonality =
      selectedPersonality === "custom"
        ? customPersonality.trim() || "warm"
        : selectedPersonality;
    onSave(finalRole, finalPersonality, customNote.trim());
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Tuỳ chỉnh vai trò và tính cách AI"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2D233E]/35 dark:bg-black/60 backdrop-blur-[3px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[540px] max-h-[88vh] overflow-y-auto rounded-[32px] bg-white dark:bg-[#231C31] border border-[#E4DBF2] dark:border-[#3A2F50] shadow-[0_24px_60px_-18px_rgba(92,70,150,0.3)] dark:shadow-[0_24px_60px_-14px_rgba(0,0,0,0.75)] p-6 sm:p-7 animate-popup-in"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
              Tuỳ chỉnh bạn đồng hành AI
            </h2>
            <p className="mt-1 text-xs text-[#61547A] dark:text-[#BEB3D4]">
              Chọn vai trò và tính cách để SereneMind trò chuyện hợp gu với bạn nhất. Thay đổi áp dụng ngay lập tức.
            </p>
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
          {/* Role Selector */}
          <div>
            <p className="text-xs font-bold text-[#2D233E] dark:text-[#EFEAF9] mb-2">
              1. Vai trò của SereneMind khi ở bên bạn
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {AI_ROLES.map((role) => {
                const active = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRole(role.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      active
                        ? "bg-[#EDE7F8] dark:bg-[#3A2E57] border-[#6D58A8] dark:border-[#9E87D9]"
                        : "bg-[#F8F5FC] dark:bg-[#1B1528] border-[#E8E0F4] dark:border-[#352A4A] hover:bg-[#EDE7F8]/60 dark:hover:bg-[#2B223E]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-xs font-bold text-[#2D233E] dark:text-[#F1ECF9]">
                        {role.label}
                      </span>
                      {active && (
                        <Check className="w-3.5 h-3.5 text-[#6D58A8] dark:text-[#C5B2F0] shrink-0" />
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#61547A] dark:text-[#B5A9CC] leading-snug">
                      {role.shortDesc}
                    </p>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setSelectedRole("custom")}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  selectedRole === "custom"
                    ? "bg-[#EDE7F8] dark:bg-[#3A2E57] border-[#6D58A8] dark:border-[#9E87D9]"
                    : "bg-[#F8F5FC] dark:bg-[#1B1528] border-[#E8E0F4] dark:border-[#352A4A] hover:bg-[#EDE7F8]/60 dark:hover:bg-[#2B223E]"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-xs font-bold text-[#2D233E] dark:text-[#F1ECF9]">
                    Tự nhập vai trò khác
                  </span>
                  {selectedRole === "custom" && (
                    <Check className="w-3.5 h-3.5 text-[#6D58A8] dark:text-[#C5B2F0] shrink-0" />
                  )}
                </div>
                <p className="mt-0.5 text-[11px] text-[#61547A] dark:text-[#B5A9CC] leading-snug">
                  Ví dụ: Bạn cùng bàn, tri kỷ đêm khuya...
                </p>
              </button>
            </div>

            {selectedRole === "custom" && (
              <input
                type="text"
                maxLength={50}
                value={customRole}
                onChange={(e) => setCustomRole(e.target.value)}
                placeholder="Nhập vai trò bạn muốn (VD: Bạn cùng lớp dễ thương)"
                className="mt-2.5 w-full px-3.5 py-2.5 text-xs text-[#2D233E] dark:text-[#F1ECF9] placeholder:text-[#8E81A5] bg-[#F6F3FA] dark:bg-[#1A1426] border border-[#DFD5EF] dark:border-[#3B3052] rounded-xl focus:bg-white dark:focus:bg-[#231B33] focus:outline-none focus:border-[#6D58A8] dark:focus:border-[#9E87D9]"
              />
            )}
          </div>

          {/* Personality Selector */}
          <div>
            <p className="text-xs font-bold text-[#2D233E] dark:text-[#EFEAF9] mb-2">
              2. Tính cách & giọng điệu trò chuyện
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {AI_PERSONALITIES.map((trait) => {
                const active = selectedPersonality === trait.id;
                return (
                  <button
                    key={trait.id}
                    type="button"
                    onClick={() => setSelectedPersonality(trait.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      active
                        ? "bg-[#EDE7F8] dark:bg-[#3A2E57] border-[#6D58A8] dark:border-[#9E87D9]"
                        : "bg-[#F8F5FC] dark:bg-[#1B1528] border-[#E8E0F4] dark:border-[#352A4A] hover:bg-[#EDE7F8]/60 dark:hover:bg-[#2B223E]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-xs font-bold text-[#2D233E] dark:text-[#F1ECF9]">
                        {trait.label}
                      </span>
                      {active && (
                        <Check className="w-3.5 h-3.5 text-[#6D58A8] dark:text-[#C5B2F0] shrink-0" />
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#61547A] dark:text-[#B5A9CC] leading-snug">
                      {trait.shortDesc}
                    </p>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setSelectedPersonality("custom")}
                className={`p-3 rounded-2xl border text-left transition-all ${
                  selectedPersonality === "custom"
                    ? "bg-[#EDE7F8] dark:bg-[#3A2E57] border-[#6D58A8] dark:border-[#9E87D9]"
                    : "bg-[#F8F5FC] dark:bg-[#1B1528] border-[#E8E0F4] dark:border-[#352A4A] hover:bg-[#EDE7F8]/60 dark:hover:bg-[#2B223E]"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="text-xs font-bold text-[#2D233E] dark:text-[#F1ECF9]">
                    Tự nhập tính cách khác
                  </span>
                  {selectedPersonality === "custom" && (
                    <Check className="w-3.5 h-3.5 text-[#6D58A8] dark:text-[#C5B2F0] shrink-0" />
                  )}
                </div>
                <p className="mt-0.5 text-[11px] text-[#61547A] dark:text-[#B5A9CC] leading-snug">
                  Ví dụ: Dịu dàng như mưa đầu mùa...
                </p>
              </button>
            </div>

            {selectedPersonality === "custom" && (
              <input
                type="text"
                maxLength={50}
                value={customPersonality}
                onChange={(e) => setCustomPersonality(e.target.value)}
                placeholder="Nhập tính cách bạn muốn (VD: Năng động, hay kể chuyện vui)"
                className="mt-2.5 w-full px-3.5 py-2.5 text-xs text-[#2D233E] dark:text-[#F1ECF9] placeholder:text-[#8E81A5] bg-[#F6F3FA] dark:bg-[#1A1426] border border-[#DFD5EF] dark:border-[#3B3052] rounded-xl focus:bg-white dark:focus:bg-[#231B33] focus:outline-none focus:border-[#6D58A8] dark:focus:border-[#9E87D9]"
              />
            )}
          </div>

          {/* Optional extra note */}
          <div>
            <label
              htmlFor="ai-custom-note"
              className="block text-xs font-bold text-[#2D233E] dark:text-[#EFEAF9] mb-1.5"
            >
              3. Ghi chú nhỏ thêm cho SereneMind (tuỳ chọn)
            </label>
            <input
              id="ai-custom-note"
              type="text"
              maxLength={140}
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder="VD: Trả lời ngắn gọn, thỉnh thoảng nhắc mình uống nước nhé"
              className="w-full px-3.5 py-2.5 text-xs text-[#2D233E] dark:text-[#F1ECF9] placeholder:text-[#8E81A5] bg-[#F6F3FA] dark:bg-[#1A1426] border border-[#E4DBF2] dark:border-[#3B3052] rounded-xl focus:bg-white dark:focus:bg-[#231B33] focus:outline-none focus:border-[#6D58A8] dark:focus:border-[#9E87D9]"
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
              Lưu phong cách
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
