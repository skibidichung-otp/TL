import { Music, Sparkles, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { type MusicTrackId, ambientMusicEngine } from "../utils/ambientMusic";
import { sfx } from "../utils/sfx";

const STORAGE_KEY_MUSIC = "serenemind_music_prefs_v1";

interface MusicPrefs {
  volume: number;
  track: MusicTrackId;
}

function loadMusicPrefs(): MusicPrefs {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MUSIC);
    if (!raw) return { volume: 45, track: "piano" };
    const parsed = JSON.parse(raw) as Partial<MusicPrefs>;
    const volume =
      typeof parsed.volume === "number" && Number.isFinite(parsed.volume)
        ? Math.max(0, Math.min(100, Math.round(parsed.volume)))
        : 45;
    const track: MusicTrackId = parsed.track === "musicbox" ? "musicbox" : "piano";
    return { volume, track };
  } catch {
    return { volume: 45, track: "piano" };
  }
}

export function AmbientMusicControl() {
  const initial = loadMusicPrefs();
  const initialSfx = sfx.getPrefs();
  const [enabled, setEnabled] = useState(false);
  const [volume, setVolume] = useState(initial.volume);
  const [track, setTrack] = useState<MusicTrackId>(initial.track);
  const [sfxEnabled, setSfxEnabled] = useState(initialSfx.enabled);
  const [sfxVolume, setSfxVolume] = useState(initialSfx.volume);
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_MUSIC, JSON.stringify({ volume, track }));
    } catch {
      // Ignore storage quota errors
    }
  }, [volume, track]);

  useEffect(() => {
    return () => {
      ambientMusicEngine.stop();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [open]);

  const handleTogglePlay = async () => {
    if (enabled) {
      ambientMusicEngine.stop();
      setEnabled(false);
    } else {
      await ambientMusicEngine.start(volume / 100, track);
      setEnabled(true);
    }
  };

  const handleVolumeChange = (nextVal: number) => {
    setVolume(nextVal);
    ambientMusicEngine.setVolume(nextVal / 100);
    if (nextVal > 0 && !enabled) {
      void ambientMusicEngine.start(nextVal / 100, track);
      setEnabled(true);
    }
  };

  const handleSelectTrack = (nextTrack: MusicTrackId) => {
    setTrack(nextTrack);
    ambientMusicEngine.setTrack(nextTrack);
    if (!enabled) {
      void ambientMusicEngine.start(volume / 100, nextTrack);
      setEnabled(true);
    }
  };

  const handleToggleSfx = () => {
    const next = sfx.updatePrefs({ enabled: !sfxEnabled });
    setSfxEnabled(next.enabled);
    if (next.enabled) sfx.playTap();
  };

  const handleSfxVolumeChange = (nextVal: number) => {
    const next = sfx.updatePrefs({ volume: nextVal, enabled: nextVal > 0 ? true : sfxEnabled });
    setSfxVolume(next.volume);
    setSfxEnabled(next.enabled);
  };

  const isMuted = !enabled || volume === 0;

  return (
    <div ref={wrapRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          sfx.playTap();
        }}
        title={enabled ? "Âm thanh & nhạc nền — bấm để chỉnh" : "Bật nhạc nền & hiệu ứng âm thanh"}
        aria-label="Tuỳ chỉnh nhạc nền và hiệu ứng âm thanh"
        aria-expanded={open}
        className={`w-8 h-8 rounded-full inline-flex items-center justify-center border transition-colors shrink-0 ${
          enabled
            ? "text-white bg-[#6D58A8] border-[#6D58A8] hover:bg-[#5B4695]"
            : "text-[#5B4695] dark:text-[#C8B7F5] bg-white dark:bg-[#282039] border-[#E4DBF2] dark:border-[#3E3256] hover:bg-[#EFEAF7] dark:hover:bg-[#362B4D]"
        }`}
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Music className="w-4 h-4" />}
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Điều chỉnh âm thanh"
          className="absolute right-0 mt-2.5 w-68 rounded-2xl bg-white/95 dark:bg-[#241D33]/95 backdrop-blur-md border border-[#E4DBF2] dark:border-[#3A2F50] soft-card p-4 z-50 space-y-3.5 animate-popup-in"
        >
          {/* Background music section */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Music className="w-4 h-4 text-[#6D58A8] dark:text-[#B9A4EB] shrink-0" />
                <span className="font-display text-sm font-bold text-[#2D233E] dark:text-[#F1ECF9] truncate">
                  Nhạc không lời
                </span>
              </div>

              <button
                type="button"
                onClick={handleTogglePlay}
                className={`px-3 py-1 text-[11px] font-bold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                  enabled
                    ? "bg-[#6D58A8] text-white hover:bg-[#5B4695]"
                    : "bg-[#EDE7F8] dark:bg-[#34294D] text-[#5B4695] dark:text-[#DFD5F5] hover:bg-[#E1D7F4] dark:hover:bg-[#41335F]"
                }`}
              >
                {enabled ? "Đang bật" : "Đang tắt"}
              </button>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#61547A] dark:text-[#BEB3D4]">
                <span className="inline-flex items-center gap-1">
                  {volume === 0 ? (
                    <VolumeX className="w-3.5 h-3.5" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                  Âm lượng nhạc
                </span>
                <span className="tabular-nums">{volume}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={volume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                aria-label="Âm lượng nhạc nền"
                className="w-full h-1.5 rounded-full appearance-none bg-[#E4DBF2] dark:bg-[#3A2F50] accent-[#6D58A8] cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectTrack("piano")}
                className={`px-2.5 py-1.5 text-[11px] font-bold rounded-xl border transition-colors ${
                  track === "piano"
                    ? "bg-[#EDE7F8] dark:bg-[#3A2E57] text-[#5B4695] dark:text-[#EFEAF9] border-[#CFC0E6] dark:border-[#5D4C85]"
                    : "bg-transparent text-[#61547A] dark:text-[#B5A9CC] border-transparent hover:bg-[#F6F3FA] dark:hover:bg-[#2F2544]"
                }`}
              >
                Piano êm dịu
              </button>
              <button
                type="button"
                onClick={() => handleSelectTrack("musicbox")}
                className={`px-2.5 py-1.5 text-[11px] font-bold rounded-xl border transition-colors ${
                  track === "musicbox"
                    ? "bg-[#EDE7F8] dark:bg-[#3A2E57] text-[#5B4695] dark:text-[#EFEAF9] border-[#CFC0E6] dark:border-[#5D4C85]"
                    : "bg-transparent text-[#61547A] dark:text-[#B5A9CC] border-transparent hover:bg-[#F6F3FA] dark:hover:bg-[#2F2544]"
                }`}
              >
                Hộp nhạc nhẹ
              </button>
            </div>
          </div>

          {/* Sound effects section */}
          <div className="pt-3 border-t border-[#EFEAF7] dark:border-[#352A4A] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Sparkles className="w-4 h-4 text-[#276652] dark:text-[#86DAB8] shrink-0" />
                <span className="font-display text-sm font-bold text-[#2D233E] dark:text-[#F1ECF9] truncate">
                  Hiệu ứng tiếng
                </span>
              </div>

              <button
                type="button"
                onClick={handleToggleSfx}
                className={`px-3 py-1 text-[11px] font-bold rounded-full transition-colors whitespace-nowrap shrink-0 ${
                  sfxEnabled
                    ? "bg-[#2C7A64] text-white hover:bg-[#226350]"
                    : "bg-[#EFEAF7] dark:bg-[#2F2544] text-[#61547A] dark:text-[#B5A9CC] hover:bg-[#E4DBF2] dark:hover:bg-[#3C3057]"
                }`}
              >
                {sfxEnabled ? "Đang bật" : "Đang tắt"}
              </button>
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-semibold text-[#61547A] dark:text-[#BEB3D4]">
                <span className="inline-flex items-center gap-1">
                  {sfxVolume === 0 || !sfxEnabled ? (
                    <VolumeX className="w-3.5 h-3.5" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                  Âm lượng hiệu ứng
                </span>
                <span className="tabular-nums">{sfxVolume}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={1}
                value={sfxVolume}
                onChange={(e) => handleSfxVolumeChange(Number(e.target.value))}
                onPointerUp={() => sfx.playTap()}
                aria-label="Âm lượng hiệu ứng thao tác và game"
                className="w-full h-1.5 rounded-full appearance-none bg-[#DCEFE6] dark:bg-[#29433B] accent-[#2C7A64] cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
