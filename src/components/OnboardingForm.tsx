import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import {
  AGE_GROUPS,
  AI_PERSONALITIES,
  AI_ROLES,
  MASCOT_IMAGE,
  ONBOARDING_QUIZ,
  PRONOUN_PRESETS,
} from "../data/wellnessData";
import type { UserProfile } from "../types";

interface OnboardingFormProps {
  userKey: string;
  initialName: string;
  onComplete: (profile: UserProfile) => void;
}

function suggestDefaultsFromQuiz(answers: Record<string, string>) {
  let role = "best_friend";
  if (answers.support_need === "steps") role = "calm_mentor";
  else if (answers.support_need === "listen") role = "gentle_listener";

  let personality = "warm";
  if (answers.tone_pref === "soft_calm") personality = "serene";
  else if (answers.tone_pref === "bright") personality = "cheerful";
  else if (answers.support_need === "cheer") personality = "witty";

  return { role, personality };
}

export function OnboardingForm({
  userKey,
  initialName,
  onComplete,
}: OnboardingFormProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [displayName, setDisplayName] = useState(initialName);
  const [ageGroup, setAgeGroup] = useState(AGE_GROUPS[1]);
  const [selectedPreset, setSelectedPreset] = useState(PRONOUN_PRESETS[0].id);
  const [customBotPronoun, setCustomBotPronoun] = useState("mình");
  const [customUserPronoun, setCustomUserPronoun] = useState("bạn");
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [aiRole, setAiRole] = useState("best_friend");
  const [aiPersonality, setAiPersonality] = useState("warm");
  const [mascotError, setMascotError] = useState(false);

  const activePreset = PRONOUN_PRESETS.find((p) => p.id === selectedPreset);
  const botPronoun =
    selectedPreset === "custom"
      ? customBotPronoun.trim() || "mình"
      : activePreset?.botPronoun ?? "mình";
  const userPronoun =
    selectedPreset === "custom"
      ? customUserPronoun.trim() || "bạn"
      : activePreset?.userPronoun ?? "bạn";

  const allQuizAnswered = ONBOARDING_QUIZ.every((q) => Boolean(quizAnswers[q.id]));

  const buildPersonaSummary = () => {
    const hints: string[] = [];
    for (const q of ONBOARDING_QUIZ) {
      const picked = q.options.find((o) => o.value === quizAnswers[q.id]);
      if (picked) hints.push(picked.styleHint);
    }
    return hints.join("; ");
  };

  const handleGoToStep3 = () => {
    const suggested = suggestDefaultsFromQuiz(quizAnswers);
    setAiRole(suggested.role);
    setAiPersonality(suggested.personality);
    setStep(3);
  };

  const handleFinish = () => {
    const profile: UserProfile = {
      userKey,
      displayName: displayName.trim() || initialName,
      ageGroup,
      userPronoun,
      botPronoun,
      aiRole,
      aiPersonality,
      aiCustomNote: "",
      quizAnswers,
      personaSummary: buildPersonaSummary(),
      onboardingDone: true,
      createdAt: new Date().toISOString(),
    };
    onComplete(profile);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 relative z-10">
      <div className="w-full max-w-[580px] rounded-[36px] bg-white/84 dark:bg-[#231C31]/94 backdrop-blur-md border border-white/95 dark:border-[#392E4F] shadow-[0_24px_60px_-22px_rgba(122,96,178,0.28)] dark:shadow-[0_24px_60px_-18px_rgba(0,0,0,0.7)] p-6 sm:p-9 animate-popup-in">
        {/* Progress Dots */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <p className="text-xs font-bold text-[#6D58A8] dark:text-[#C0ACEB] tabular-nums">
            Thiết lập lần đầu · Bước {step}/3
          </p>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3].map((n) => (
              <span
                key={n}
                className={`h-2 rounded-full transition-all ${
                  n === step
                    ? "w-7 bg-[#6D58A8] dark:bg-[#9E87D9]"
                    : n < step
                      ? "w-2 bg-[#A794D9] dark:bg-[#7A63B5]"
                      : "w-2 bg-[#E6DDF3] dark:bg-[#3A2F50]"
                }`}
              />
            ))}
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h1 className="font-display text-2xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
                Làm quen một chút nhé
              </h1>
              <p className="mt-1 text-sm text-[#61547A] dark:text-[#BEB3D4]">
                Form này chỉ hiện đúng một lần để SereneMind biết cách xưng hô và đồng hành phù hợp nhất với bạn.
              </p>
            </div>

            <div>
              <label htmlFor="onboard-name" className="block text-xs font-bold text-[#2D233E] dark:text-[#EFEAF9] mb-1.5">
                Bạn muốn SereneMind gọi tên gì?
              </label>
              <input
                id="onboard-name"
                type="text"
                maxLength={40}
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Nhập tên hoặc biệt danh của bạn"
                className="w-full px-4 py-2.5 text-sm text-[#2D233E] dark:text-[#F1ECF9] placeholder:text-[#8E81A5] bg-[#F6F3FA] dark:bg-[#1A1426] border border-[#E4DBF2] dark:border-[#3B3052] rounded-2xl focus:bg-white dark:focus:bg-[#231B33] focus:outline-none focus:border-[#6D58A8] dark:focus:border-[#9E87D9]"
              />
            </div>

            <div>
              <p className="text-xs font-bold text-[#2D233E] dark:text-[#EFEAF9] mb-2">
                Độ tuổi của bạn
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
                Cách xưng hô bạn thích
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PRONOUN_PRESETS.map((preset) => {
                  const active = selectedPreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedPreset(preset.id)}
                      className={`px-3.5 py-2.5 text-left text-xs font-semibold rounded-2xl border transition-all ${
                        active
                          ? "bg-[#EDE7F8] dark:bg-[#3A2E57] text-[#47386E] dark:text-[#F1ECF9] border-[#6D58A8] dark:border-[#9E87D9]"
                          : "bg-[#F6F3FA] dark:bg-[#1C1629] text-[#61547A] dark:text-[#BEB3D4] border-[#E4DBF2] dark:border-[#3B3052] hover:bg-[#EDE7F8]/60 dark:hover:bg-[#2E2444]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setSelectedPreset("custom")}
                  className={`px-3.5 py-2.5 text-left text-xs font-semibold rounded-2xl border transition-all ${
                    selectedPreset === "custom"
                      ? "bg-[#EDE7F8] dark:bg-[#3A2E57] text-[#47386E] dark:text-[#F1ECF9] border-[#6D58A8] dark:border-[#9E87D9]"
                      : "bg-[#F6F3FA] dark:bg-[#1C1629] text-[#61547A] dark:text-[#BEB3D4] border-[#E4DBF2] dark:border-[#3B3052] hover:bg-[#EDE7F8]/60 dark:hover:bg-[#2E2444]"
                  }`}
                >
                  Tự chọn cách xưng hô khác
                </button>
              </div>

              {selectedPreset === "custom" && (
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="custom-bot" className="block text-[11px] font-semibold text-[#61547A] dark:text-[#BEB3D4] mb-1">
                      SereneMind xưng là
                    </label>
                    <input
                      id="custom-bot"
                      type="text"
                      maxLength={20}
                      value={customBotPronoun}
                      onChange={(e) => setCustomBotPronoun(e.target.value)}
                      placeholder="VD: mình, em, tớ..."
                      className="w-full px-3 py-2 text-xs text-[#2D233E] dark:text-[#F1ECF9] bg-[#F6F3FA] dark:bg-[#1A1426] border border-[#E4DBF2] dark:border-[#3B3052] rounded-xl focus:bg-white dark:focus:bg-[#231B33] focus:outline-none focus:border-[#6D58A8]"
                    />
                  </div>
                  <div>
                    <label htmlFor="custom-user" className="block text-[11px] font-semibold text-[#61547A] dark:text-[#BEB3D4] mb-1">
                      Gọi bạn là
                    </label>
                    <input
                      id="custom-user"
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

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white bg-[#6D58A8] rounded-full hover:bg-[#5B4695] soft-btn transition-all"
              >
                Tiếp theo
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
                Trắc nghiệm nhỏ hiểu {userPronoun} hơn
              </h2>
              <p className="mt-1 text-sm text-[#61547A] dark:text-[#BEB3D4]">
                SereneMind sẽ dựa vào câu trả lời này để điều chỉnh cách lắng nghe và trò chuyện.
              </p>
            </div>

            <div className="space-y-4 max-h-[54vh] overflow-y-auto pr-1">
              {ONBOARDING_QUIZ.map((q, qIdx) => (
                <div key={q.id} className="space-y-2">
                  <p className="text-sm font-bold text-[#2D233E] dark:text-[#EFEAF9]">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {q.options.map((opt) => {
                      const active = quizAnswers[q.id] === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: opt.value }))
                          }
                          className={`px-3.5 py-2.5 text-left text-xs font-medium rounded-2xl border transition-all flex items-center justify-between gap-2 ${
                            active
                              ? "bg-[#EDE7F8] dark:bg-[#3A2E57] text-[#3F2F6E] dark:text-[#F1ECF9] border-[#6D58A8] dark:border-[#9E87D9] font-semibold"
                              : "bg-[#F8F5FC] dark:bg-[#1C1629] text-[#56486E] dark:text-[#C4B9D9] border-[#E8E0F4] dark:border-[#372C4C] hover:bg-[#EDE7F8]/60 dark:hover:bg-[#2E2444]"
                          }`}
                        >
                          <span>{opt.label}</span>
                          {active && (
                            <Check className="w-3.5 h-3.5 text-[#6D58A8] dark:text-[#C5B2F0] shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-[#61547A] dark:text-[#BEB3D4] hover:text-[#2D233E] dark:hover:text-[#F1ECF9] rounded-full hover:bg-[#EFEAF7] dark:hover:bg-[#322847]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Quay lại
              </button>
              <button
                type="button"
                disabled={!allQuizAnswered}
                onClick={handleGoToStep3}
                className="inline-flex items-center gap-2 px-7 py-3 text-sm font-bold text-white bg-[#6D58A8] rounded-full hover:bg-[#5B4695] soft-btn disabled:opacity-40 disabled:shadow-none transition-all"
              >
                Xem kết quả
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-5">
            <div className="text-center flex flex-col items-center">
              <div className="w-20 h-20 rounded-full overflow-hidden bg-[#EDE7F8] dark:bg-[#2F2544] border-4 border-white dark:border-[#3E3256] shadow-sm animate-float-gentle">
                {!mascotError ? (
                  <img
                    src={MASCOT_IMAGE}
                    alt="SereneMind"
                    referrerPolicy="no-referrer"
                    onError={() => setMascotError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-display text-2xl font-bold text-[#6D58A8] dark:text-[#C5B2F0]">
                    SM
                  </div>
                )}
              </div>

              <h2 className="mt-3 font-display text-2xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
                {botPronoun.charAt(0).toUpperCase() + botPronoun.slice(1)} đã nhớ rồi nè,{" "}
                {displayName.trim() || userPronoun}!
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-[#61547A] dark:text-[#BEB3D4] leading-relaxed max-w-md mx-auto">
                Từ giờ {botPronoun} sẽ luôn xưng <strong>{botPronoun}</strong>, gọi{" "}
                <strong>{userPronoun}</strong> ({ageGroup}). Chọn thêm vai trò & tính cách bạn
                thích để bắt đầu nhé (đổi lại bất cứ lúc nào khi chat):
              </p>
            </div>

            <div className="space-y-3 rounded-2xl bg-[#F8F5FC] dark:bg-[#1B1528] border border-[#E8E0F4] dark:border-[#372C4C] p-4">
              <div>
                <p className="text-[11px] font-bold text-[#6D58A8] dark:text-[#B9A4EB] mb-1.5">
                  Vai trò của SereneMind
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {AI_ROLES.map((r) => {
                    const active = aiRole === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setAiRole(r.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                          active
                            ? "bg-[#6D58A8] text-white border-[#6D58A8]"
                            : "bg-white dark:bg-[#241D33] text-[#47386E] dark:text-[#CEC3E3] border-[#E4DBF2] dark:border-[#3A2F50] hover:bg-[#EDE7F8] dark:hover:bg-[#332948]"
                        }`}
                      >
                        {r.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-bold text-[#6D58A8] dark:text-[#B9A4EB] mb-1.5">
                  Tính cách khi trò chuyện
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {AI_PERSONALITIES.map((p) => {
                    const active = aiPersonality === p.id;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setAiPersonality(p.id)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-full border transition-all ${
                          active
                            ? "bg-[#6D58A8] text-white border-[#6D58A8]"
                            : "bg-white dark:bg-[#241D33] text-[#47386E] dark:text-[#CEC3E3] border-[#E4DBF2] dark:border-[#3A2F50] hover:bg-[#EDE7F8] dark:hover:bg-[#332948]"
                        }`}
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-1 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="px-4 py-2.5 text-xs font-bold text-[#61547A] dark:text-[#BEB3D4] hover:text-[#2D233E] dark:hover:text-[#F1ECF9] rounded-full hover:bg-[#EFEAF7] dark:hover:bg-[#322847]"
              >
                Sửa trắc nghiệm
              </button>
              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-[#7B66B6] to-[#8F79C7] rounded-full hover:from-[#6D58A8] hover:to-[#826BBF] soft-btn transition-all"
              >
                Bắt đầu cùng SereneMind
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
