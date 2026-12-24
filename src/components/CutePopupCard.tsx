import { PawPrint, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { CutePopupItem } from "../types";
import { sfx } from "../utils/sfx";

interface CutePopupCardProps {
  item: CutePopupItem | null;
  onClose: () => void;
}

export function CutePopupCard({ item, onClose }: CutePopupCardProps) {
  const [expandedOnMobile, setExpandedOnMobile] = useState(false);

  useEffect(() => {
    setExpandedOnMobile(false);
  }, [item]);

  if (!item) return null;

  const isAnimal = item.type === "animal";

  const fullCard = (
    <div className="rounded-[24px] bg-white/96 dark:bg-[#241D33]/96 backdrop-blur-md border border-[#DFD5EF] dark:border-[#3D3254] soft-card p-4">
      <div className="flex items-start justify-between gap-2">
        <p
          className={`text-[11px] font-bold ${
            isAnimal
              ? "text-[#276652] dark:text-[#7AD1B3]"
              : "text-[#6D58A8] dark:text-[#B9A4EB]"
          }`}
        >
          {item.label}
        </p>

        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng thẻ thông điệp"
          className="p-1 -mr-1 -mt-1 rounded-full text-[#786A91] dark:text-[#A99CC2] hover:bg-[#EFEAF7] dark:hover:bg-[#332948] hover:text-[#2D233E] dark:hover:text-[#F1ECF9] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-1.5 text-sm leading-relaxed text-[#2D233E] dark:text-[#EFEAF9] font-medium">
        “{item.text}”
      </p>

      <p className="mt-2.5 text-[11px] text-[#786A91] dark:text-[#9E91B8]">Quà nhỏ mỗi 3 phút</p>
    </div>
  );

  return (
    <>
      {/* Mobile: compact corner notification icon until tapped */}
      {!expandedOnMobile && (
        <button
          type="button"
          onClick={() => {
            sfx.playTap();
            setExpandedOnMobile(true);
          }}
          aria-label={`Mở thông báo: ${item.label}`}
          className={`sm:hidden fixed bottom-20 right-4 z-50 w-12 h-12 rounded-full inline-flex items-center justify-center shadow-lg border-2 animate-popup-in no-print transition-transform active:scale-95 ${
            isAnimal
              ? "bg-[#E8F6F1] dark:bg-[#1E362F] text-[#276652] dark:text-[#7AD1B3] border-[#9ADBC4] dark:border-[#3A7562]"
              : "bg-[#F2ECFA] dark:bg-[#302549] text-[#6D58A8] dark:text-[#D9CCF8] border-[#CDBEEB] dark:border-[#554280]"
          }`}
        >
          {isAnimal ? <PawPrint className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#F59E0B] border-2 border-white dark:border-[#181322] animate-bling-twinkle"
          />
        </button>
      )}

      {/* Full card: always shown on desktop (sm:block), shown on mobile only after tapping icon */}
      <aside
        aria-live="polite"
        className={`${
          expandedOnMobile ? "block" : "hidden sm:block"
        } fixed bottom-20 sm:bottom-6 right-4 left-4 sm:left-auto sm:w-[360px] z-50 animate-popup-in no-print`}
      >
        {fullCard}
      </aside>
    </>
  );
}
