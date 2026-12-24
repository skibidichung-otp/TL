import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { MASCOT_IMAGE } from "../data/wellnessData";

interface WelcomeIntroProps {
  greeting: { headline: string; message: string };
  isLeaving: boolean;
  onEnter: () => void;
}

export function WelcomeIntro({
  greeting,
  isLeaving,
  onEnter,
}: WelcomeIntroProps) {
  const [mascotError, setMascotError] = useState(false);

  return (
    <div
      role="region"
      aria-label="Lời chào mở đầu từ SereneMind"
      className={`fixed inset-0 z-50 flex items-center justify-center px-5 py-10 bg-gradient-to-br from-[#F7F2FC]/82 via-[#F3ECFB]/78 to-[#F9EFF6]/84 dark:from-[#181322]/90 dark:via-[#1E172B]/88 dark:to-[#241B32]/90 backdrop-blur-[4px] overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isLeaving
          ? "opacity-0 scale-[1.03] pointer-events-none"
          : "opacity-100 scale-100"
      }`}
    >
      {/* Diffused soft pastel ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-16 w-80 h-80 rounded-full bg-[#E3D4F8]/55 dark:bg-[#5E478F]/35 blur-3xl animate-intro-halo"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-12 w-96 h-96 rounded-full bg-[#F7DFEA]/55 dark:bg-[#6E3E66]/28 blur-3xl animate-intro-halo"
        style={{ animationDelay: "1.6s" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/5 w-56 h-56 rounded-full bg-[#E2F2EC]/50 dark:bg-[#2F6356]/25 blur-3xl animate-intro-halo"
        style={{ animationDelay: "2.4s" }}
      />

      <div className="relative w-full max-w-[490px] rounded-[40px] bg-white/62 dark:bg-[#241D33]/82 backdrop-blur-md border border-white/85 dark:border-[#3D3254] px-8 py-11 sm:px-11 sm:py-12 text-center flex flex-col items-center shadow-[0_24px_60px_-22px_rgba(122,96,178,0.28)] dark:shadow-[0_24px_60px_-18px_rgba(0,0,0,0.65)]">
        {/* Soft animated lavender halo & floating mascot */}
        <div className="relative flex items-center justify-center w-36 h-36 mb-6 animate-intro-rise-1">
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#E6DAFA]/80 dark:bg-[#53407E]/45 blur-sm animate-intro-halo"
          />
          <div
            aria-hidden="true"
            className="absolute inset-3 rounded-full bg-[#F0E8FC] dark:bg-[#3A2D58]/70 animate-intro-halo"
            style={{ animationDelay: "1s" }}
          />
          <div className="relative w-26 h-26 rounded-full overflow-hidden bg-[#EDE7F8] dark:bg-[#2E2442] border-[5px] border-white/95 dark:border-[#3E3256] shadow-[0_12px_28px_-10px_rgba(109,88,168,0.32)] animate-float-gentle">
            {!mascotError ? (
              <img
                src={MASCOT_IMAGE}
                alt="SereneMind đang mỉm cười chào bạn"
                referrerPolicy="no-referrer"
                onError={() => setMascotError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-display text-3xl font-extrabold text-[#6D58A8] dark:text-[#C5B2F0]">
                SM
              </div>
            )}
          </div>
        </div>

        <p className="text-xs font-semibold tracking-wide text-[#7E69AD] dark:text-[#B9A4EB] animate-intro-rise-2">
          Góc nhỏ bình yên · SereneMind
        </p>

        <h1 className="mt-2.5 font-display text-[clamp(1.85rem,4.2vw,2.45rem)] font-bold text-[#332747] dark:text-[#F4EFFC] leading-snug animate-intro-rise-2">
          {greeting.headline}
        </h1>

        <div
          aria-hidden="true"
          className="mt-4 w-12 h-1 rounded-full bg-[#E0D4F2] dark:bg-[#493B66] animate-intro-rise-3"
        />

        <p className="mt-4 text-[15px] md:text-base leading-[1.8] text-[#5C4E74] dark:text-[#C7BCDD] max-w-[36ch] animate-intro-rise-3">
          “{greeting.message}”
        </p>

        <div className="mt-8 animate-intro-rise-4">
          <button
            type="button"
            onClick={onEnter}
            className="inline-flex items-center justify-center gap-2 px-9 py-3.5 text-sm font-bold text-white bg-gradient-to-r from-[#7B66B6] to-[#8F79C7] rounded-full hover:from-[#6D58A8] hover:to-[#826BBF] shadow-[0_12px_26px_-10px_rgba(109,88,168,0.52)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D58A8]"
          >
            Bước vào góc nhỏ
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
