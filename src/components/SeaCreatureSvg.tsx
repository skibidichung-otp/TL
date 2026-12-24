import type { SeaCreatureId } from "../types";

interface SeaCreatureSvgProps {
  species: SeaCreatureId;
  className?: string;
}

export function SeaCreatureSvg({ species, className = "w-16 h-16" }: SeaCreatureSvgProps) {
  switch (species) {
    case "clownfish":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M14 32 L5 23 L7 32 L5 41 Z" fill="#FF7E3E" stroke="#2C2438" strokeWidth="1.6" strokeLinejoin="round" />
          <ellipse cx="34" cy="32" rx="20" ry="13" fill="#FF7E3E" stroke="#2C2438" strokeWidth="1.6" />
          <path d="M25 20 Q28 32 25 44" stroke="#FFF9F2" strokeWidth="5.5" fill="none" />
          <path d="M39 21 Q41 32 39 43" stroke="#FFF9F2" strokeWidth="4.5" fill="none" />
          <path d="M28 19 Q33 12 38 19" fill="#FF985E" stroke="#2C2438" strokeWidth="1.5" />
          <circle cx="46" cy="29" r="2.6" fill="#2C2438" />
          <circle cx="46.8" cy="28.2" r="0.9" fill="#FFFFFF" />
          <circle cx="45" cy="34" r="2" fill="#FFB5A7" opacity="0.7" />
        </svg>
      );

    case "shark":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M27 21 L33 9 L39 22 Z" fill="#6B9CC3" stroke="#365773" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M13 33 L4 23 L8 33 L4 43 Z" fill="#6B9CC3" stroke="#365773" strokeWidth="1.5" strokeLinejoin="round" />
          <ellipse cx="35" cy="33" rx="22" ry="12.5" fill="#6B9CC3" stroke="#365773" strokeWidth="1.5" />
          <path d="M18 35 Q35 45 53 35 Q40 44 18 35 Z" fill="#EBF4FB" />
          <ellipse cx="36" cy="38" rx="16" ry="6.5" fill="#EBF4FB" />
          <path d="M29 37 L24 46 L34 40 Z" fill="#6B9CC3" stroke="#365773" strokeWidth="1.3" />
          <circle cx="48" cy="30" r="2.5" fill="#1E293B" />
          <circle cx="48.8" cy="29.2" r="0.9" fill="#FFFFFF" />
          <path d="M46 36 Q49 38 52 36" stroke="#365773" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "orca":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M28 21 L33 8 L38 21 Z" fill="#282D3C" />
          <path d="M12 33 L4 25 L8 33 L4 41 Z" fill="#282D3C" />
          <ellipse cx="34" cy="33" rx="22" ry="13" fill="#282D3C" />
          <ellipse cx="37" cy="39" rx="15" ry="6.2" fill="#F8FAFC" />
          <ellipse cx="45" cy="28" rx="4.5" ry="2.6" transform="rotate(-12 45 28)" fill="#F8FAFC" />
          <circle cx="49" cy="30" r="2.1" fill="#111827" />
          <circle cx="49.7" cy="29.4" r="0.8" fill="#FFFFFF" />
          <path d="M30 37 L25 46 L35 40 Z" fill="#282D3C" />
        </svg>
      );

    case "otter":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M12 38 Q6 36 8 30 Q14 33 18 35 Z" fill="#8C6247" />
          <ellipse cx="32" cy="38" rx="17" ry="12" fill="#9D7356" />
          <ellipse cx="34" cy="39" rx="11" ry="7.5" fill="#EBD6C3" />
          <circle cx="43" cy="25" r="11" fill="#9D7356" />
          <circle cx="35" cy="17" r="3.2" fill="#8C6247" />
          <circle cx="50" cy="17" r="3.2" fill="#8C6247" />
          <ellipse cx="44" cy="28" rx="6.5" ry="5" fill="#EBD6C3" />
          <ellipse cx="44" cy="26.5" rx="2.5" ry="1.8" fill="#3F2A1D" />
          <circle cx="39" cy="23.5" r="1.9" fill="#241911" />
          <circle cx="49" cy="23.5" r="1.9" fill="#241911" />
          <circle cx="39.6" cy="22.9" r="0.7" fill="#FFFFFF" />
          <circle cx="49.6" cy="22.9" r="0.7" fill="#FFFFFF" />
          <ellipse cx="29" cy="38" rx="3.2" ry="4.4" fill="#8C6247" />
          <ellipse cx="39" cy="38" rx="3.2" ry="4.4" fill="#8C6247" />
        </svg>
      );

    case "dolphin":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M27 22 L32 10 L37 22 Z" fill="#5CB5E6" />
          <path d="M12 36 L4 27 L9 36 L5 44 Z" fill="#5CB5E6" />
          <path d="M11 35 Q25 18 46 25 Q57 29 58 35 Q50 38 44 37 Q29 44 11 35 Z" fill="#5CB5E6" />
          <path d="M19 36 Q32 42 46 35 Q36 39 19 36 Z" fill="#E6F7FF" />
          <circle cx="47" cy="30" r="2.2" fill="#1E293B" />
          <circle cx="47.7" cy="29.3" r="0.8" fill="#FFFFFF" />
        </svg>
      );

    case "turtle":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="22" cy="43" rx="6" ry="3.5" transform="rotate(-25 22 43)" fill="#7DC488" />
          <ellipse cx="40" cy="43" rx="6.5" ry="3.8" transform="rotate(20 40 43)" fill="#7DC488" />
          <circle cx="51" cy="30" r="6.5" fill="#7DC488" />
          <circle cx="53" cy="28.5" r="1.8" fill="#1E293B" />
          <circle cx="53.6" cy="28" r="0.7" fill="#FFFFFF" />
          <path d="M15 35 Q31 15 47 35 Z" fill="#4E9F6E" stroke="#33734E" strokeWidth="1.6" />
          <ellipse cx="31" cy="36" rx="16" ry="3.5" fill="#CBE9B4" />
          <circle cx="26" cy="28" r="3" fill="#70BF8B" />
          <circle cx="35" cy="27" r="3.4" fill="#70BF8B" />
        </svg>
      );

    case "pufferfish":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M13 32 L5 26 L7 32 L5 38 Z" fill="#E3B146" />
          <circle cx="34" cy="32" r="18" fill="#F4CE6A" stroke="#B38032" strokeWidth="1.5" />
          <ellipse cx="36" cy="39" rx="12" ry="7.5" fill="#FFF6D1" />
          <circle cx="25" cy="22" r="2" fill="#D49A37" />
          <circle cx="33" cy="18" r="2" fill="#D49A37" />
          <circle cx="42" cy="21" r="2" fill="#D49A37" />
          <circle cx="42" cy="30" r="3.2" fill="#FFFFFF" />
          <circle cx="42.6" cy="30" r="1.9" fill="#1E293B" />
          <circle cx="43.2" cy="29.3" r="0.7" fill="#FFFFFF" />
          <ellipse cx="48" cy="35" rx="2.6" ry="1.8" fill="#F48FB1" />
        </svg>
      );

    case "jellyfish":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M20 35 Q18 46 22 55" stroke="#B68AF2" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M28 36 Q26 48 30 57" stroke="#D2B4FC" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M36 36 Q38 48 34 57" stroke="#B68AF2" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M44 35 Q46 46 42 55" stroke="#D2B4FC" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M14 34 C14 14 50 14 50 34 Q41 38 32 34 Q23 38 14 34 Z" fill="#C5A3F7" stroke="#8E63D4" strokeWidth="1.5" />
          <circle cx="27" cy="27" r="2" fill="#3B2563" />
          <circle cx="37" cy="27" r="2" fill="#3B2563" />
          <path d="M29 31 Q32 33 35 31" stroke="#3B2563" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <circle cx="24" cy="20" r="2.5" fill="#F3E8FF" opacity="0.8" />
        </svg>
      );

    case "narwhal":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M48 27 L61 20 L49 30 Z" fill="#F6C95E" stroke="#C9922B" strokeWidth="1.1" />
          <path d="M13 35 L5 28 L9 35 L5 42 Z" fill="#88B6E8" />
          <ellipse cx="32" cy="34" rx="20" ry="12" fill="#88B6E8" />
          <ellipse cx="34" cy="39" rx="14" ry="5.5" fill="#EEF6FF" />
          <circle cx="44" cy="31" r="2.2" fill="#1E293B" />
          <circle cx="44.7" cy="30.3" r="0.8" fill="#FFFFFF" />
          <circle cx="41" cy="35" r="2" fill="#F9A8D4" opacity="0.7" />
        </svg>
      );

    case "octopus":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M18 37 Q10 47 16 53" stroke="#F28AA8" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M26 39 Q22 50 26 56" stroke="#F28AA8" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M38 39 Q42 50 38 56" stroke="#F28AA8" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path d="M46 37 Q54 47 48 53" stroke="#F28AA8" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <circle cx="32" cy="27" r="15" fill="#F28AA8" stroke="#C75A7B" strokeWidth="1.5" />
          <circle cx="26.5" cy="27" r="2.2" fill="#2C1B29" />
          <circle cx="37.5" cy="27" r="2.2" fill="#2C1B29" />
          <circle cx="27.2" cy="26.2" r="0.8" fill="#FFFFFF" />
          <circle cx="38.2" cy="26.2" r="0.8" fill="#FFFFFF" />
          <path d="M29 32 Q32 35 35 32" stroke="#2C1B29" strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "penguin":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="26" cy="52" rx="5.5" ry="2.8" fill="#F5A33E" />
          <ellipse cx="38" cy="52" rx="5.5" ry="2.8" fill="#F5A33E" />
          <ellipse cx="32" cy="34" rx="16" ry="19" fill="#343E57" />
          <ellipse cx="32" cy="37" rx="11" ry="14" fill="#FFFFFF" />
          <path d="M16 30 Q10 38 16 44" fill="#343E57" />
          <path d="M48 30 Q54 38 48 44" fill="#343E57" />
          <circle cx="27" cy="25" r="2.1" fill="#111827" />
          <circle cx="37" cy="25" r="2.1" fill="#111827" />
          <path d="M28 28 L36 28 L32 33 Z" fill="#F5A33E" />
          <circle cx="23.5" cy="28" r="2.2" fill="#F9A8D4" opacity="0.7" />
          <circle cx="40.5" cy="28" r="2.2" fill="#F9A8D4" opacity="0.7" />
        </svg>
      );

    case "whale":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M35 16 Q32 8 27 11" stroke="#BAE6FD" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M37 16 Q41 8 46 11" stroke="#BAE6FD" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M12 36 L4 27 L9 36 L4 44 Z" fill="#5386C9" />
          <path d="M12 37 C12 20 53 18 54 36 C54 45 42 47 30 46 C18 45 12 41 12 37 Z" fill="#5386C9" />
          <path d="M18 41 Q35 47 52 40 Q42 46 18 41 Z" fill="#DCEBFF" />
          <circle cx="45" cy="34" r="2.3" fill="#1E293B" />
          <circle cx="45.7" cy="33.3" r="0.8" fill="#FFFFFF" />
        </svg>
      );

    case "manta":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M16 36 L5 45" stroke="#4C6B94" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 16 Q48 26 56 35 Q42 41 32 48 Q22 41 8 35 Q16 26 32 16 Z" fill="#4C6B94" />
          <path d="M32 23 Q42 30 47 36 Q38 40 32 44 Q26 40 17 36 Q22 30 32 23 Z" fill="#E8F0FA" opacity="0.85" />
          <circle cx="38" cy="27" r="1.9" fill="#1E293B" />
          <circle cx="26" cy="27" r="1.9" fill="#1E293B" />
        </svg>
      );

    case "crab":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M18 34 Q11 27 14 19 Q19 23 20 28" stroke="#F06449" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M46 34 Q53 27 50 19 Q45 23 44 28" stroke="#F06449" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="14" cy="18" r="5" fill="#F06449" />
          <circle cx="50" cy="18" r="5" fill="#F06449" />
          <path d="M14 14 L18 19 L14 18 Z" fill="#FFF2ED" />
          <path d="M50 14 L46 19 L50 18 Z" fill="#FFF2ED" />
          <path d="M18 42 L11 49 M22 45 L17 53 M46 42 L53 49 M42 45 L47 53" stroke="#D94E34" strokeWidth="3.2" strokeLinecap="round" />
          <ellipse cx="32" cy="38" rx="17" ry="12" fill="#F06449" />
          <ellipse cx="32" cy="40" rx="11" ry="6" fill="#FFD7C9" opacity="0.55" />
          <path d="M26 26 L26 21 M38 26 L38 21" stroke="#F06449" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="26" cy="20" r="3" fill="#1E293B" />
          <circle cx="38" cy="20" r="3" fill="#1E293B" />
          <circle cx="26.8" cy="19.2" r="1" fill="#FFFFFF" />
          <circle cx="38.8" cy="19.2" r="1" fill="#FFFFFF" />
        </svg>
      );

    case "scallop":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M12 38 Q12 16 32 16 Q52 16 52 38 Q42 48 32 48 Q22 48 12 38 Z" fill="#F497B6" stroke="#C46284" strokeWidth="1.5" />
          <path d="M20 20 L32 44 M28 17 L32 44 M36 17 L32 44 M44 20 L32 44" stroke="#FFD6E4" strokeWidth="1.8" opacity="0.7" />
          <path d="M15 39 Q32 52 49 39 Q43 52 32 52 Q21 52 15 39 Z" fill="#FAD1E0" stroke="#C46284" strokeWidth="1.3" />
          <circle cx="32" cy="36" r="8" fill="#FFF9F2" stroke="#F1DAE4" strokeWidth="1.2" />
          <circle cx="29.5" cy="33.5" r="2.2" fill="#FFFFFF" />
          <circle cx="28" cy="28" r="1.6" fill="#3B2542" opacity="0.7" />
          <circle cx="36" cy="28" r="1.6" fill="#3B2542" opacity="0.7" />
        </svg>
      );

    case "starfish":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M32 9 L38.5 23.5 L54 25 L42.5 35.5 L45.8 51 L32 43.2 L18.2 51 L21.5 35.5 L10 25 L25.5 23.5 Z"
            fill="#FF8C5A"
            stroke="#D95F2B"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="27.5" cy="31" r="2.1" fill="#2C1B15" />
          <circle cx="36.5" cy="31" r="2.1" fill="#2C1B15" />
          <circle cx="28.2" cy="30.2" r="0.7" fill="#FFFFFF" />
          <circle cx="37.2" cy="30.2" r="0.7" fill="#FFFFFF" />
          <path d="M29 35.5 Q32 38.5 35 35.5" stroke="#2C1B15" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <circle cx="32" cy="18" r="1.7" fill="#FFD9BF" />
          <circle cx="21" cy="28" r="1.5" fill="#FFD9BF" />
          <circle cx="43" cy="28" r="1.5" fill="#FFD9BF" />
        </svg>
      );

    case "lobster":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M48 27 Q56 17 58 12" stroke="#E85D55" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <path d="M48 31 Q57 28 60 24" stroke="#E85D55" strokeWidth="1.5" fill="none" strokeLinecap="round" />
          <path d="M12 34 L5 26 L8 34 L5 42 Z" fill="#D1453D" />
          <ellipse cx="22" cy="34" rx="8" ry="6" fill="#E85D55" />
          <ellipse cx="32" cy="34" rx="10" ry="8" fill="#E85D55" />
          <ellipse cx="43" cy="33" rx="9" ry="7.5" fill="#F0736C" />
          <path d="M40 26 Q38 18 33 17" stroke="#E85D55" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <circle cx="32" cy="16" r="4.5" fill="#E85D55" />
          <path d="M38 41 L35 49 M44 40 L43 49" stroke="#C73E36" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="46" cy="30.5" r="2" fill="#1E293B" />
          <circle cx="46.6" cy="29.9" r="0.7" fill="#FFFFFF" />
        </svg>
      );

    case "hermit_crab":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M12 40 C10 22 30 14 40 22 C44 26 44 38 38 44 Q24 50 12 40 Z" fill="#E8C29B" stroke="#B58354" strokeWidth="1.6" />
          <path d="M18 36 Q24 22 34 26 Q38 30 33 38" stroke="#C99667" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <circle cx="44" cy="38" r="8" fill="#F29E5E" />
          <path d="M50 37 L57 32 L54 41 Z" fill="#F06449" />
          <path d="M42 45 L40 52 M48 45 L51 52" stroke="#D96B2B" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="46" cy="34.5" r="2" fill="#1E293B" />
          <circle cx="46.6" cy="33.9" r="0.7" fill="#FFFFFF" />
        </svg>
      );

    case "axolotl":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M10 34 Q2 32 4 40 Q12 42 20 38 Z" fill="#F9B4CE" />
          <ellipse cx="29" cy="36" rx="14" ry="9.5" fill="#F9B4CE" />
          <path d="M38 22 L32 14 M38 26 L30 22 M50 22 L56 14 M50 26 L58 22" stroke="#E06D97" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="44" cy="27" r="10.5" fill="#FBCFE8" />
          <circle cx="40.5" cy="26.5" r="2" fill="#2C1B29" />
          <circle cx="47.5" cy="26.5" r="2" fill="#2C1B29" />
          <circle cx="41.1" cy="25.9" r="0.7" fill="#FFFFFF" />
          <circle cx="48.1" cy="25.9" r="0.7" fill="#FFFFFF" />
          <path d="M41 31 Q44 33.5 47 31" stroke="#9D4B6A" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "seal":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M14 42 Q6 40 8 33 Q14 35 18 39 Z" fill="#94A3B8" />
          <ellipse cx="32" cy="38" rx="19" ry="12" fill="#CBD5E1" />
          <ellipse cx="34" cy="42" rx="13" ry="6.5" fill="#F8FAFC" />
          <circle cx="44" cy="28" r="10" fill="#CBD5E1" />
          <ellipse cx="47" cy="31" rx="4.5" ry="3" fill="#F8FAFC" />
          <circle cx="48" cy="29.5" r="1.8" fill="#334155" />
          <circle cx="43.5" cy="26" r="2" fill="#1E293B" />
          <circle cx="44.2" cy="25.3" r="0.7" fill="#FFFFFF" />
          <ellipse cx="39" cy="30" rx="2.4" ry="1.5" fill="#F9A8D4" opacity="0.65" />
          <path d="M27 43 Q22 49 30 47" fill="#94A3B8" />
        </svg>
      );

    case "sea_dragon":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M22 21 Q14 10 24 14 Q28 18 27 25" fill="#6EE7B7" />
          <path d="M36 22 Q40 10 46 16 Q44 21 39 26" fill="#FCD34D" />
          <path d="M14 40 Q8 48 16 49 Q22 44 20 39" fill="#38B2AC" />
          <path d="M14 36 C22 20 42 22 48 30 C44 40 28 46 14 36 Z" fill="#38B2AC" />
          <path d="M46 27 L58 24 L47 32 Z" fill="#38B2AC" />
          <circle cx="44" cy="28" r="2.2" fill="#1E293B" />
          <circle cx="44.7" cy="27.3" r="0.8" fill="#FFFFFF" />
          <circle cx="28" cy="33" r="2.5" fill="#C6F6D5" opacity="0.8" />
        </svg>
      );

    case "mermaid":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M16 44 Q4 38 6 28 Q14 34 18 39 Q12 48 18 54 Q22 49 20 43" fill="#2DD4BF" />
          <path d="M17 41 Q28 46 38 35 L33 29 Q24 37 17 41 Z" fill="#2DD4BF" />
          <ellipse cx="38" cy="30" rx="6" ry="5" fill="#FDE2CF" />
          <circle cx="38.5" cy="31" r="3" fill="#F472B6" />
          <path d="M39 14 Q24 14 20 28 Q26 24 32 27 Z" fill="#FB7185" />
          <circle cx="42" cy="20" r="8" fill="#FDE2CF" />
          <path d="M35 18 Q40 10 49 16 Q44 16 35 18 Z" fill="#FB7185" />
          <circle cx="44.5" cy="19.5" r="1.4" fill="#1E293B" />
          <circle cx="42.5" cy="22.5" r="1.6" fill="#FB7185" opacity="0.5" />
          <path d="M44 23 Q46 24 47.5 22.8" stroke="#9D4B5D" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <circle cx="52" cy="28" r="3" fill="#FFF7E8" stroke="#FDE047" strokeWidth="1" />
        </svg>
      );

    case "merman":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M17 45 Q5 40 7 30 Q14 35 19 40 Q13 49 19 55 Q23 50 21 44" fill="#0284C7" />
          <path d="M18 42 Q29 47 39 36 L34 29 Q25 38 18 42 Z" fill="#38BDF8" />
          <ellipse cx="38" cy="30" rx="6.8" ry="5.6" fill="#F8D5BC" />
          <path d="M35 28 Q38 31 41 28" stroke="#FACC15" strokeWidth="1.6" fill="none" />
          <circle cx="42" cy="20" r="8" fill="#F8D5BC" />
          <path d="M34 19 Q38 9 49 15 Q43 17 34 19 Z" fill="#1D4ED8" />
          <circle cx="44.5" cy="19.5" r="1.4" fill="#1E293B" />
          <path d="M44 23 Q46 24 47.5 22.8" stroke="#855138" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M51 39 L51 15 M47 19 L51 15 L55 19 M47 22 L55 22" stroke="#FACC15" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "sea_lion":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M13 44 Q5 40 7 31 Q13 35 18 40 Z" fill="#8C5D38" />
          <path d="M15 43 Q29 28 45 27 C52 27 54 36 47 44 Q33 50 15 43 Z" fill="#B07D52" />
          <path d="M23 44 Q34 36 44 37 Q38 45 23 44 Z" fill="#EDD5BE" opacity="0.65" />
          {/* Long front flipper */}
          <path d="M35 37 Q44 45 38 54 Q30 50 31 39 Z" fill="#9A6940" />
          {/* Head & ears */}
          <circle cx="45" cy="22" r="9.5" fill="#B07D52" />
          <ellipse cx="36.5" cy="18" rx="1.8" ry="3.2" transform="rotate(-25 36.5 18)" fill="#8C5D38" />
          <ellipse cx="52" cy="24" rx="5.5" ry="4" fill="#EDD5BE" />
          <ellipse cx="55.5" cy="22.8" rx="2.2" ry="1.6" fill="#3B2414" />
          {/* Whiskers */}
          <path d="M51 25 L59 26 M50 26.5 L57 29.5" stroke="#6B4423" strokeWidth="1" strokeLinecap="round" opacity="0.8" />
          <circle cx="46.5" cy="19.5" r="2.1" fill="#1E293B" />
          <circle cx="47.2" cy="18.8" r="0.7" fill="#FFFFFF" />
          <ellipse cx="42" cy="23.5" rx="2" ry="1.3" fill="#F4A2A2" opacity="0.55" />
        </svg>
      );

    case "sperm_whale":
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M39 16 Q37 9 32 12" stroke="#BAE6FD" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M41 16 Q44 9 49 12" stroke="#BAE6FD" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Tail fluke */}
          <path d="M13 35 L4 26 L8 35 L4 44 Z" fill="#4A5A7A" />
          {/* Classic square-headed sperm whale body */}
          <path
            d="M12 35 Q20 20 42 20 L55 20 Q58 20 58 25 L58 37 Q58 41 53 41 L34 42 Q20 42 12 35 Z"
            fill="#4A5A7A"
          />
          {/* Subtle skin groove & lower pale jaw */}
          <path d="M34 41 L55 41 Q56 44 51 45 L33 44 Z" fill="#DCE3F0" />
          <path d="M27 38 Q30 43 34 41" fill="#374561" />
          <path d="M42 24 L42 36 M48 24 L48 35" stroke="#374561" strokeWidth="1.2" opacity="0.45" />
          <circle cx="43.5" cy="33" r="2.2" fill="#111827" />
          <circle cx="44.2" cy="32.3" r="0.7" fill="#FFFFFF" />
          <path d="M46 41.5 Q51 42.5 55 41" stroke="#2C374F" strokeWidth="1.1" fill="none" strokeLinecap="round" />
        </svg>
      );

    case "seahorse":
    default:
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M27 21 Q21 27 26 33 Q22 37 26 41" stroke="#E09E36" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M33 14 C40 14 44 21 38 26 C35 28 40 35 37 42 C35 48 28 52 25 48 C23 45 27 42 30 44" stroke="#F6C25B" strokeWidth="9" fill="none" strokeLinecap="round" />
          <path d="M40 20 L48 21 L40 23 Z" fill="#F6C25B" />
          <circle cx="36" cy="19" r="2" fill="#2C2438" />
          <circle cx="36.6" cy="18.4" r="0.7" fill="#FFFFFF" />
        </svg>
      );
  }
}
