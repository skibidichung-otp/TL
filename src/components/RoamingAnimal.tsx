import { useEffect, useState } from "react";

type AnimalKind = "cat" | "bunny" | "penguin" | "capybara" | "bear";

const ANIMALS: AnimalKind[] = ["cat", "bunny", "penguin", "capybara", "bear"];

function AnimalSvg({ kind }: { kind: AnimalKind }) {
  switch (kind) {
    case "cat":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 drop-shadow-xs">
          <polygon points="18,28 22,12 31,24" fill="#E8DEF7" stroke="#C3B0E3" strokeWidth="1.5" />
          <polygon points="46,28 42,12 33,24" fill="#E8DEF7" stroke="#C3B0E3" strokeWidth="1.5" />
          <path d="M16,44 Q10,36 14,28" stroke="#C3B0E3" strokeWidth="4" strokeLinecap="round" fill="none" />
          <ellipse cx="32" cy="39" rx="16" ry="13" fill="#F2ECFB" stroke="#C3B0E3" strokeWidth="1.5" />
          <circle cx="26" cy="37" r="1.8" fill="#46375E" />
          <circle cx="38" cy="37" r="1.8" fill="#46375E" />
          <ellipse cx="22" cy="40.5" rx="2.8" ry="1.6" fill="#F1C2D6" />
          <ellipse cx="42" cy="40.5" rx="2.8" ry="1.6" fill="#F1C2D6" />
          <path d="M29,40.5 Q32,43 35,40.5" stroke="#46375E" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          <ellipse cx="24" cy="51.5" rx="3.5" ry="2.5" fill="#E4D6F5" />
          <ellipse cx="40" cy="51.5" rx="3.5" ry="2.5" fill="#E4D6F5" />
        </svg>
      );
    case "bunny":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 drop-shadow-xs">
          <ellipse cx="24" cy="18" rx="4.5" ry="11" fill="#F8EAF1" stroke="#DFC0D0" strokeWidth="1.5" />
          <ellipse cx="40" cy="18" rx="4.5" ry="11" fill="#F8EAF1" stroke="#DFC0D0" strokeWidth="1.5" />
          <ellipse cx="24" cy="18" rx="2.1" ry="6.5" fill="#F2C8DA" />
          <ellipse cx="40" cy="18" rx="2.1" ry="6.5" fill="#F2C8DA" />
          <ellipse cx="32" cy="39" rx="15" ry="13.5" fill="#FFF9FC" stroke="#DFC0D0" strokeWidth="1.5" />
          <circle cx="26.5" cy="37.5" r="1.7" fill="#4D3944" />
          <circle cx="37.5" cy="37.5" r="1.7" fill="#4D3944" />
          <circle cx="32" cy="40.5" r="1.6" fill="#E9A5BE" />
          <ellipse cx="24" cy="51.5" rx="3.5" ry="2.4" fill="#F2DCE7" />
          <ellipse cx="40" cy="51.5" rx="3.5" ry="2.4" fill="#F2DCE7" />
        </svg>
      );
    case "penguin":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 drop-shadow-xs">
          <ellipse cx="32" cy="36" rx="14.5" ry="16" fill="#7D729E" />
          <ellipse cx="32" cy="39" rx="10" ry="11.5" fill="#FFFFFF" />
          <circle cx="27" cy="30" r="1.8" fill="#2D233E" />
          <circle cx="37" cy="30" r="1.8" fill="#2D233E" />
          <polygon points="29,33 35,33 32,37" fill="#F0B96B" />
          <ellipse cx="25" cy="51.5" rx="4" ry="2.3" fill="#F0B96B" />
          <ellipse cx="39" cy="51.5" rx="4" ry="2.3" fill="#F0B96B" />
          <ellipse cx="16.5" cy="37" rx="3.5" ry="7.5" transform="rotate(14 16.5 37)" fill="#6C618C" />
          <ellipse cx="47.5" cy="37" rx="3.5" ry="7.5" transform="rotate(-14 47.5 37)" fill="#6C618C" />
        </svg>
      );
    case "capybara":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 drop-shadow-xs">
          <ellipse cx="23" cy="24" rx="4" ry="3.2" fill="#B89B82" />
          <ellipse cx="41" cy="24" rx="4" ry="3.2" fill="#B89B82" />
          <ellipse cx="32" cy="39" rx="18" ry="13" fill="#C9AD94" />
          <ellipse cx="32" cy="40" rx="9" ry="6.5" fill="#B4967B" />
          <path d="M23,35.5 Q25.5,33.8 28,35.5" stroke="#4D3B2F" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M36,35.5 Q38.5,33.8 41,35.5" stroke="#4D3B2F" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <circle cx="29.5" cy="39" r="1.2" fill="#4D3B2F" />
          <circle cx="34.5" cy="39" r="1.2" fill="#4D3B2F" />
          <ellipse cx="32" cy="24" rx="5.5" ry="4.2" fill="#F2AE52" />
          <ellipse cx="32" cy="19.5" rx="1.8" ry="1.1" fill="#639E7C" />
          <ellipse cx="23" cy="51.5" rx="3.5" ry="2.4" fill="#9E8269" />
          <ellipse cx="41" cy="51.5" rx="3.5" ry="2.4" fill="#9E8269" />
        </svg>
      );
    case "bear":
      return (
        <svg viewBox="0 0 64 64" className="w-12 h-12 drop-shadow-xs">
          <circle cx="20" cy="23" r="5.5" fill="#D5C6ED" />
          <circle cx="44" cy="23" r="5.5" fill="#D5C6ED" />
          <circle cx="20" cy="23" r="2.7" fill="#EFE8FA" />
          <circle cx="44" cy="23" r="2.7" fill="#EFE8FA" />
          <ellipse cx="32" cy="38" rx="16.5" ry="14" fill="#DED2F2" />
          <ellipse cx="32" cy="41.5" rx="6.5" ry="4.8" fill="#F7F3FC" />
          <circle cx="25.5" cy="36" r="1.8" fill="#3D2E54" />
          <circle cx="38.5" cy="36" r="1.8" fill="#3D2E54" />
          <circle cx="32" cy="39.8" r="1.7" fill="#594575" />
          <ellipse cx="23.5" cy="51.5" rx="3.6" ry="2.5" fill="#C9B7E8" />
          <ellipse cx="40.5" cy="51.5" rx="3.6" ry="2.5" fill="#C9B7E8" />
        </svg>
      );
  }
}

interface WalkerState {
  id: number;
  kind: AnimalKind;
  direction: "ltr" | "rtl";
  durationSec: number;
}

export function RoamingAnimal() {
  const [walker, setWalker] = useState<WalkerState | null>(null);

  useEffect(() => {
    let nextTimer: number | null = null;
    let clearTimer: number | null = null;
    let counter = 1;

    const launchWalker = () => {
      const kind = ANIMALS[Math.floor(Math.random() * ANIMALS.length)];
      const direction: "ltr" | "rtl" = Math.random() > 0.5 ? "ltr" : "rtl";
      const durationSec = 13 + Math.floor(Math.random() * 5);
      counter += 1;

      setWalker({ id: counter, kind, direction, durationSec });

      clearTimer = window.setTimeout(() => {
        setWalker(null);
        const delayMs = 26_000 + Math.floor(Math.random() * 18_000);
        nextTimer = window.setTimeout(launchWalker, delayMs);
      }, durationSec * 1000 + 300);
    };

    // First gentle appearance ~9 seconds after opening
    nextTimer = window.setTimeout(launchWalker, 9000);

    return () => {
      if (nextTimer) window.clearTimeout(nextTimer);
      if (clearTimer) window.clearTimeout(clearTimer);
    };
  }, []);

  if (!walker) return null;

  return (
    <div
      key={walker.id}
      aria-hidden="true"
      className="fixed bottom-16 sm:bottom-3 left-0 z-20 pointer-events-none select-none no-print"
      style={{
        animation: `${walker.direction === "ltr" ? "roam-ltr" : "roam-rtl"} ${walker.durationSec}s linear forwards`,
      }}
    >
      <div className="animate-animal-hop">
        <div className={walker.direction === "rtl" ? "-scale-x-100" : ""}>
          <AnimalSvg kind={walker.kind} />
        </div>
      </div>
    </div>
  );
}
