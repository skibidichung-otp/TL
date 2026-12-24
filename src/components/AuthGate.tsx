import { ArrowRight, UserRound } from "lucide-react";
import { useState } from "react";
import { MASCOT_IMAGE } from "../data/wellnessData";
import type { UserProfile } from "../types";
import { GoogleSignInButton } from "./GoogleSignInButton";

interface AuthGateProps {
  savedProfiles: UserProfile[];
  onLogin: (username: string) => void;
  onGoogleSignIn?: () => void;
  isGoogleSigningIn?: boolean;
  googleAuthNotice?: string | null;
}

export function AuthGate({
  savedProfiles,
  onLogin,
  onGoogleSignIn,
  isGoogleSigningIn = false,
  googleAuthNotice = null,
}: AuthGateProps) {
  const [username, setUsername] = useState("");
  const [mascotError, setMascotError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return;
    onLogin(trimmed);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-5 py-12 relative z-10">
      <div className="w-full max-w-[460px] rounded-[36px] bg-white/78 dark:bg-[#231C31]/92 backdrop-blur-md border border-white/90 dark:border-[#392E4F] shadow-[0_24px_60px_-22px_rgba(122,96,178,0.26)] dark:shadow-[0_24px_60px_-18px_rgba(0,0,0,0.65)] p-7 sm:p-9 animate-popup-in">
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full overflow-hidden bg-[#EDE7F8] dark:bg-[#2F2544] border-4 border-white dark:border-[#3E3256] shadow-sm mb-4">
            {!mascotError ? (
              <img
                src={MASCOT_IMAGE}
                alt="SereneMind"
                referrerPolicy="no-referrer"
                onError={() => setMascotError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-display text-xl font-bold text-[#6D58A8] dark:text-[#C5B2F0]">
                SM
              </div>
            )}
          </div>

          <h1 className="font-display text-2xl font-extrabold text-[#2D233E] dark:text-[#F1ECF9]">
            Đăng nhập vào SereneMind
          </h1>
          <p className="mt-1.5 text-sm text-[#61547A] dark:text-[#BEB3D4] leading-relaxed">
            Nhập tên đăng nhập để lưu riêng cách xưng hô, tâm trạng và hành trình chăm sóc của bạn
            trên trình duyệt này.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
          <div>
            <label htmlFor="auth-username" className="block text-xs font-bold text-[#2D233E] dark:text-[#EFEAF9] mb-1.5">
              Tên đăng nhập hoặc biệt danh
            </label>
            <input
              id="auth-username"
              type="text"
              required
              maxLength={40}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ví dụ: minh_anh, lan2005..."
              className="w-full px-4 py-3 text-sm text-[#2D233E] dark:text-[#F1ECF9] placeholder:text-[#8E81A5] dark:placeholder:text-[#8B7DA6] bg-[#F6F3FA] dark:bg-[#1A1426] border border-[#E4DBF2] dark:border-[#3B3052] rounded-2xl focus:bg-white dark:focus:bg-[#231B33] focus:outline-none focus:border-[#6D58A8] dark:focus:border-[#9E87D9]"
            />
          </div>

          <button
            type="submit"
            disabled={!username.trim()}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-[#7B66B6] to-[#8F79C7] rounded-full hover:from-[#6D58A8] hover:to-[#826BBF] soft-btn disabled:opacity-45 transition-all"
          >
            Tiếp tục
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {onGoogleSignIn && (
          <div className="mt-5 pt-4 border-t border-[#EFEAF7] dark:border-[#382D4D] flex flex-col items-center gap-2.5">
            <p className="text-[11px] font-medium text-[#786A91] dark:text-[#A497BC] text-center">
              Hoặc đăng nhập để sao lưu & duyệt tệp qua Google Drive
            </p>
            <GoogleSignInButton
              onClick={onGoogleSignIn}
              loading={isGoogleSigningIn}
              className="w-full"
            />
            {googleAuthNotice && (
              <p className="text-[11px] font-semibold text-[#9B2C2C] dark:text-[#FCA5A5] text-center">
                {googleAuthNotice}
              </p>
            )}
          </div>
        )}

        {savedProfiles.length > 0 && (
          <div className="mt-6 pt-5 border-t border-[#EFEAF7] dark:border-[#382D4D]">
            <p className="text-xs font-semibold text-[#786A91] dark:text-[#A497BC] mb-2.5">
              Tài khoản đã lưu trên máy này
            </p>
            <div className="space-y-2">
              {savedProfiles.map((p) => (
                <button
                  key={p.userKey}
                  type="button"
                  onClick={() => onLogin(p.userKey)}
                  className="w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[#F6F3FA] dark:bg-[#1D172B] border border-[#E8E0F4] dark:border-[#3A2F50] hover:bg-[#EDE7F8] dark:hover:bg-[#2F2544] hover:border-[#C9B8E6] dark:hover:border-[#6E5AA3] transition-colors text-left"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-full bg-white dark:bg-[#2B223E] flex items-center justify-center text-[#6D58A8] dark:text-[#C0ACEB] shrink-0">
                      <UserRound className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#2D233E] dark:text-[#F1ECF9] truncate">
                        {p.displayName || p.userKey}
                      </p>
                      <p className="text-[11px] text-[#61547A] dark:text-[#B5A9CC] truncate">
                        {p.onboardingDone
                          ? `${p.ageGroup} · Xưng hô: ${p.botPronoun} – ${p.userPronoun}`
                          : "Chưa hoàn tất khảo sát đầu tiên"}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6D58A8] dark:text-[#B9A4EB] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
