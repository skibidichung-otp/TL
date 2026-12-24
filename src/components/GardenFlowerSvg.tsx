import type { FlowerSpeciesId } from "../types";

interface GardenFlowerSvgProps {
  species: FlowerSpeciesId | null;
  stage: 0 | 1 | 2 | 3;
  className?: string;
}

function SoilBed({ showSproutDirt = false }: { showSproutDirt?: boolean }) {
  return (
    <g>
      <ellipse cx="50" cy="82" rx="34" ry="9.5" fill="#7D563B" />
      <ellipse cx="50" cy="79.5" rx="32" ry="8" fill="#9A6D4C" />
      {showSproutDirt && (
        <>
          <circle cx="38" cy="78" r="2.2" fill="#734E34" />
          <circle cx="62" cy="80" r="2" fill="#734E34" />
          <circle cx="51" cy="75.5" r="1.8" fill="#B58764" />
        </>
      )}
      {/* Little grass tufts framing soil mound */}
      <path
        d="M21 80 Q18 72 22 69 M24 81 Q24 73 27 72 M78 80 Q82 72 78 69 M75 81 Q75 73 72 72"
        stroke="#4EA84E"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />
    </g>
  );
}

export function GardenFlowerSvg({
  species,
  stage,
  className = "w-24 h-24",
}: GardenFlowerSvgProps) {
  if (!species || stage === 0) {
    return (
      <svg viewBox="0 0 100 96" className={className} aria-hidden="true">
        <SoilBed showSproutDirt />
        <ellipse cx="44" cy="77" rx="3.2" ry="2.2" fill="#C9A27E" />
        <ellipse cx="55" cy="79" rx="2.6" ry="1.8" fill="#B88E68" />
      </svg>
    );
  }

  if (stage === 1) {
    return (
      <svg viewBox="0 0 100 96" className={className} aria-hidden="true">
        <SoilBed showSproutDirt />
        <path
          d="M50 78 Q50 64 50 56"
          stroke="#4E9E58"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        <ellipse
          cx="41"
          cy="60"
          rx="9"
          ry="4.8"
          transform="rotate(-26 41 60)"
          fill="#74C96C"
        />
        <ellipse
          cx="59"
          cy="58"
          rx="9"
          ry="4.8"
          transform="rotate(24 59 58)"
          fill="#5DB85A"
        />
      </svg>
    );
  }

  // Stage 2: recognizable budding silhouette per species
  if (stage === 2) {
    return (
      <svg viewBox="0 0 100 96" className={className} aria-hidden="true">
        <SoilBed />
        {species === "lavender" && (
          <g>
            <path d="M50 78 Q49 54 50 34" stroke="#5E8F72" strokeWidth="3.4" strokeLinecap="round" fill="none" />
            <path d="M49 67 L38 56 M51 64 L62 54 M49 58 L41 49 M51 55 L59 46" stroke="#79AB90" strokeWidth="2.6" strokeLinecap="round" />
            <ellipse cx="50" cy="34" rx="4.5" ry="6" fill="#9E82D9" />
            <ellipse cx="47" cy="40" rx="3.4" ry="4" fill="#8A6CCB" />
            <ellipse cx="53" cy="41" rx="3.4" ry="4" fill="#B198E6" />
          </g>
        )}
        {species === "daisy" && (
          <g>
            <path d="M50 78 Q52 58 50 40" stroke="#4D9E56" strokeWidth="3.6" strokeLinecap="round" fill="none" />
            <ellipse cx="40" cy="61" rx="8.5" ry="4" transform="rotate(-26 40 61)" fill="#6EC46A" />
            <ellipse cx="60" cy="59" rx="8.5" ry="4" transform="rotate(24 60 59)" fill="#5CB45B" />
            <path d="M43 44 Q50 30 57 44 Z" fill="#FFFFFF" stroke="#DCE5DE" strokeWidth="1.2" />
            <ellipse cx="50" cy="45" rx="7" ry="4" fill="#63B860" />
          </g>
        )}
        {species === "tulip" && (
          <g>
            <path d="M50 78 Q50 58 50 40" stroke="#4E9C58" strokeWidth="4.2" strokeLinecap="round" fill="none" />
            <path d="M49 77 Q30 62 35 42 Q44 54 49 69 Z" fill="#5CB862" />
            <path d="M51 77 Q70 60 64 43 Q55 54 51 69 Z" fill="#71CA74" />
            <path d="M50 27 C42 32 41 44 50 48 C59 44 58 32 50 27 Z" fill="#F08EB3" />
          </g>
        )}
        {species === "sunflower" && (
          <g>
            <path d="M50 78 Q49 57 50 38" stroke="#48934E" strokeWidth="5.2" strokeLinecap="round" fill="none" />
            <path d="M48 63 Q31 54 34 45 Q44 46 49 60 Z" fill="#63BA60" />
            <path d="M52 60 Q69 51 66 42 Q56 43 51 57 Z" fill="#53A852" />
            <circle cx="50" cy="36" r="10.5" fill="#F5C642" />
            <circle cx="50" cy="36" r="6" fill="#6D4B34" />
          </g>
        )}
        {species === "sakura" && (
          <g>
            <path d="M50 78 Q47 56 54 34" stroke="#7E5746" strokeWidth="3.6" strokeLinecap="round" fill="none" />
            <path d="M49 58 Q38 48 34 42" stroke="#7E5746" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <circle cx="34" cy="40" r="5" fill="#F9B8D0" />
            <circle cx="54" cy="32" r="6" fill="#F497BC" />
            <circle cx="54" cy="32" r="2" fill="#FFF0F6" />
          </g>
        )}
        {species === "hydrangea" && (
          <g>
            <path d="M50 78 Q50 58 50 40" stroke="#4E9E58" strokeWidth="4.2" strokeLinecap="round" fill="none" />
            <ellipse cx="38" cy="60" rx="10" ry="5.5" transform="rotate(-24 38 60)" fill="#63BA60" />
            <ellipse cx="62" cy="58" rx="10" ry="5.5" transform="rotate(24 62 58)" fill="#52A852" />
            <circle cx="44" cy="40" r="6" fill="#9BC8FA" />
            <circle cx="56" cy="40" r="6" fill="#7FB4F2" />
            <circle cx="50" cy="33" r="6.5" fill="#B2D6FF" />
          </g>
        )}
      </svg>
    );
  }

  // Stage 3: Full bloom with true botanical shapes!
  if (species === "lavender") {
    // Iconic vertical purple flower spikes + slender silvery-green leaves
    const drawSpike = (cx: number, bottomY: number, height: number, tilt: number) => (
      <g transform={`rotate(${tilt} ${cx} ${bottomY})`}>
        <path
          d={`M${cx} ${bottomY} Q${cx - 1} ${bottomY - height * 0.55} ${cx} ${bottomY - height}`}
          stroke="#5F9479"
          strokeWidth="2.8"
          strokeLinecap="round"
          fill="none"
        />
        {/* Slender opposite lavender leaves */}
        <path
          d={`M${cx} ${bottomY - 12} L${cx - 10} ${bottomY - 26} M${cx} ${bottomY - 14} L${cx + 10} ${bottomY - 28} M${cx} ${bottomY - 22} L${cx - 8} ${bottomY - 34} M${cx} ${bottomY - 23} L${cx + 8} ${bottomY - 35}`}
          stroke="#80B298"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Clustered tiered florets tapering up the spike */}
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const fy = bottomY - height + 4 + i * 5.2;
          const spread = 1.6 + (i / 5) * 4.4;
          const rx = 2.6 + (i / 5) * 1.4;
          const ry = 3.2 + (i / 5) * 0.9;
          return (
            <g key={i}>
              <ellipse
                cx={cx - spread}
                cy={fy}
                rx={rx}
                ry={ry}
                transform={`rotate(-25 ${cx - spread} ${fy})`}
                fill={i % 2 === 0 ? "#9F7FE0" : "#B59BF0"}
              />
              <ellipse
                cx={cx + spread}
                cy={fy + 1}
                rx={rx}
                ry={ry}
                transform={`rotate(25 ${cx + spread} ${fy + 1})`}
                fill={i % 2 === 0 ? "#8B69CC" : "#A98AE8"}
              />
            </g>
          );
        })}
        <ellipse cx={cx} cy={bottomY - height - 1} rx="3" ry="4.5" fill="#BFA6F5" />
      </g>
    );

    return (
      <svg viewBox="0 0 100 96" className={`${className} animate-float-gentle`} aria-hidden="true">
        <SoilBed />
        {drawSpike(37, 78, 52, -16)}
        {drawSpike(63, 78, 50, 17)}
        {drawSpike(50, 79, 64, 0)}
      </svg>
    );
  }

  if (species === "daisy") {
    // Classic Vietnamese cúc họa mi: slender white radiating petals + bright golden center
    const petals = Array.from({ length: 14 }, (_, i) => i * (360 / 14));
    return (
      <svg viewBox="0 0 100 96" className={`${className} animate-float-gentle`} aria-hidden="true">
        <SoilBed />
        {/* Secondary tiny daisy bud on left */}
        <path d="M46 78 Q34 62 29 48" stroke="#4D9E56" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <g transform="translate(29 47) scale(0.55)">
          {Array.from({ length: 10 }, (_, i) => (
            <ellipse
              key={i}
              cx="0"
              cy="-14"
              rx="4.2"
              ry="11"
              transform={`rotate(${i * 36})`}
              fill="#FFFFFF"
              stroke="#E2EAE5"
              strokeWidth="0.9"
            />
          ))}
          <circle cx="0" cy="0" r="7.5" fill="#F6C84C" />
        </g>

        {/* Main stem & delicate leaves */}
        <path d="M51 78 Q53 54 52 33" stroke="#46964F" strokeWidth="3.6" strokeLinecap="round" fill="none" />
        <ellipse cx="42" cy="64" rx="8.5" ry="3.6" transform="rotate(-28 42 64)" fill="#6EC46A" />
        <ellipse cx="62" cy="59" rx="9" ry="3.8" transform="rotate(24 62 59)" fill="#58B159" />

        {/* Full bloom daisy head */}
        <g transform="translate(53 31)">
          {petals.map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-15.5"
              rx="3.7"
              ry="11.2"
              transform={`rotate(${deg})`}
              fill="#FFFFFF"
              stroke="#E3EBE6"
              strokeWidth="0.8"
            />
          ))}
          <circle cx="0" cy="0" r="8.8" fill="#F4C244" />
          <circle cx="-1.5" cy="-1.5" r="5.2" fill="#FBD968" />
          <circle cx="2" cy="2" r="1.1" fill="#D99B24" />
          <circle cx="-2.4" cy="2.2" r="0.9" fill="#D99B24" />
          <circle cx="1.8" cy="-2.6" r="0.9" fill="#D99B24" />
        </g>
      </svg>
    );
  }

  if (species === "tulip") {
    // Signature cup/chalice-shaped pink tulip framed by broad upright curved leaves
    return (
      <svg viewBox="0 0 100 96" className={`${className} animate-float-gentle`} aria-hidden="true">
        <SoilBed />
        {/* Stem */}
        <path d="M50 78 Q50 56 50 38" stroke="#449654" strokeWidth="4.4" strokeLinecap="round" fill="none" />

        {/* Signature wide curving tulip leaves */}
        <path d="M48 78 Q22 58 29 30 Q43 44 49 71 Z" fill="#52B05E" />
        <path d="M35 45 Q42 54 47 68" stroke="#7BD683" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        <path d="M52 78 Q78 58 70 31 Q56 46 51 71 Z" fill="#64C46D" />
        <path d="M64 46 Q57 55 53 68" stroke="#8EE094" strokeWidth="1.8" strokeLinecap="round" fill="none" />

        {/* Cup-shaped tulip petals (back center, left, right, front highlight) */}
        <g transform="translate(50 28)">
          {/* Center back petal */}
          <path
            d="M0 -20 C-9 -12 -11 5 -6 14 L6 14 C11 5 9 -12 0 -20 Z"
            fill="#DC6E9A"
          />
          {/* Left outer petal */}
          <path
            d="M-16 -12 C-20 1 -14 14 -2 15 C-1 3 -5 -9 -16 -12 Z"
            fill="#F28EB4"
          />
          {/* Right outer petal */}
          <path
            d="M16 -12 C20 1 14 14 2 15 C1 3 5 -9 16 -12 Z"
            fill="#EA7CA6"
          />
          {/* Front center overlapping petal */}
          <path
            d="M0 -13 C-10 -8 -10 10 0 15.5 C10 10 10 -8 0 -13 Z"
            fill="#F9A8C6"
          />
          {/* Soft sunlight sheen */}
          <path
            d="M-3 -7 Q-6 2 -2 9"
            stroke="#FFE3EE"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          {/* Calyx base */}
          <path d="M-7 13 Q0 18 7 13 Q0 16 -7 13 Z" fill="#4BA358" />
        </g>
      </svg>
    );
  }

  if (species === "sakura") {
    // Delicate spring cherry blossom branch with 5-petal notched pink blossoms
    const drawBlossom = (cx: number, cy: number, scale: number, rot = 0) => (
      <g transform={`translate(${cx} ${cy}) rotate(${rot}) scale(${scale})`}>
        {[0, 72, 144, 216, 288].map((deg) => (
          <path
            key={deg}
            d="M0 0 C-7 -4 -8 -16 -3 -19 C-1.5 -16 1.5 -16 3 -19 C8 -16 7 -4 0 0 Z"
            transform={`rotate(${deg})`}
            fill="#FBC8DC"
            stroke="#EC8BB2"
            strokeWidth="0.9"
          />
        ))}
        <circle cx="0" cy="0" r="4.2" fill="#E86597" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <circle
            key={`s-${deg}`}
            cx={Math.cos((deg * Math.PI) / 180) * 6.5}
            cy={Math.sin((deg * Math.PI) / 180) * 6.5}
            r="1.1"
            fill="#FDE047"
          />
        ))}
      </g>
    );

    return (
      <svg viewBox="0 0 100 96" className={`${className} animate-float-gentle`} aria-hidden="true">
        <SoilBed />
        {/* Graceful curving branch */}
        <path
          d="M50 78 Q46 58 55 34 M49 58 Q36 47 26 39 M52 46 Q66 37 74 30"
          stroke="#7E5746"
          strokeWidth="3.8"
          strokeLinecap="round"
          fill="none"
        />
        {/* Fresh tiny spring leaves */}
        <ellipse cx="42" cy="54" rx="6.5" ry="3" transform="rotate(-35 42 54)" fill="#78C97E" />
        <ellipse cx="64" cy="40" rx="6.5" ry="3" transform="rotate(28 64 40)" fill="#62BA69" />
        {/* Blossoms */}
        {drawBlossom(28, 36, 0.72, -12)}
        {drawBlossom(70, 28, 0.68, 18)}
        {drawBlossom(51, 29, 0.96, 6)}
        {drawBlossom(42, 46, 0.54, 24)}
        {/* Floating falling petals */}
        <ellipse cx="22" cy="57" rx="3" ry="1.8" transform="rotate(-25 22 57)" fill="#F9B8D0" opacity="0.9" />
        <ellipse cx="77" cy="52" rx="2.6" ry="1.6" transform="rotate(30 77 52)" fill="#FBCFE8" opacity="0.85" />
      </svg>
    );
  }

  if (species === "hydrangea") {
    // Lush dome cluster of pastel sky-blue and periwinkle 4-petal florets
    const florets = [
      { x: 50, y: 20, s: 0.95, c: "#9FCBFF", d: "#78ADF2" },
      { x: 38, y: 24, s: 0.88, c: "#88B9F7", d: "#689CE3" },
      { x: 62, y: 24, s: 0.88, c: "#B1D4FF", d: "#88B9F7" },
      { x: 32, y: 34, s: 0.92, c: "#9BC8FA", d: "#76A9EC" },
      { x: 68, y: 34, s: 0.92, c: "#87B8F5", d: "#6A9DE0" },
      { x: 44, y: 32, s: 0.98, c: "#C2DEFF", d: "#97C2F8" },
      { x: 56, y: 32, s: 0.96, c: "#A4CEFF", d: "#7FB2F2" },
      { x: 38, y: 42, s: 0.86, c: "#B3D5FF", d: "#86B6F2" },
      { x: 62, y: 42, s: 0.86, c: "#9BC7FA", d: "#72A6EB" },
      { x: 50, y: 41, s: 0.96, c: "#D4E8FF", d: "#A5CEFA" },
    ];
    return (
      <svg viewBox="0 0 100 96" className={`${className} animate-float-gentle`} aria-hidden="true">
        <SoilBed />
        <path d="M50 78 Q50 60 50 40" stroke="#489854" strokeWidth="4.8" strokeLinecap="round" fill="none" />
        {/* Broad lush leaves framing the round bloom */}
        <path d="M48 64 Q24 58 22 42 Q40 42 49 60 Z" fill="#52AD58" />
        <path d="M52 64 Q76 58 78 42 Q60 42 51 60 Z" fill="#63BF68" />
        <path d="M46 61 Q34 53 28 47" stroke="#88DC8B" strokeWidth="1.4" fill="none" />
        <path d="M54 61 Q66 53 72 47" stroke="#99E69C" strokeWidth="1.4" fill="none" />
        {/* Soft backing dome */}
        <circle cx="50" cy="33" r="19" fill="#6C9EE3" opacity="0.5" />
        {/* Clustered 4-petal hydrangea florets */}
        {florets.map((f, idx) => (
          <g key={idx} transform={`translate(${f.x} ${f.y}) scale(${f.s})`}>
            <ellipse cx="-4.6" cy="-4.6" rx="5.2" ry="4.4" transform="rotate(-45 -4.6 -4.6)" fill={f.c} />
            <ellipse cx="4.6" cy="-4.6" rx="5.2" ry="4.4" transform="rotate(45 4.6 -4.6)" fill={f.d} />
            <ellipse cx="-4.6" cy="4.6" rx="5.2" ry="4.4" transform="rotate(45 -4.6 4.6)" fill={f.d} />
            <ellipse cx="4.6" cy="4.6" rx="5.2" ry="4.4" transform="rotate(-45 4.6 4.6)" fill={f.c} />
            <circle cx="0" cy="0" r="2.2" fill="#F0F7FF" />
          </g>
        ))}
      </svg>
    );
  }

  // Sunflower: thick stem, broad heart leaves, lush double ring of pointed golden petals, dark seeded disc
  const outerPetals = Array.from({ length: 14 }, (_, i) => i * (360 / 14));
  const innerPetals = Array.from({ length: 14 }, (_, i) => i * (360 / 14) + 360 / 28);
  return (
    <svg viewBox="0 0 100 96" className={`${className} animate-float-gentle`} aria-hidden="true">
      <SoilBed />
      {/* Sturdy thick stem */}
      <path d="M50 79 Q49 58 50 35" stroke="#428B48" strokeWidth="5.8" strokeLinecap="round" fill="none" />

      {/* Broad heart-shaped sunflower leaves */}
      <path d="M47 64 Q27 56 30 44 Q43 44 49 60 Z" fill="#5CB559" />
      <path d="M45 60 Q36 53 33 47" stroke="#85D67D" strokeWidth="1.4" fill="none" />
      <path d="M53 60 Q73 52 70 40 Q57 40 51 56 Z" fill="#4EA44D" />
      <path d="M55 56 Q64 49 67 43" stroke="#7AD073" strokeWidth="1.4" fill="none" />

      {/* Full sunflower head */}
      <g transform="translate(50 31)">
        {/* Back pointed petal ring */}
        {outerPetals.map((deg) => (
          <path
            key={`o-${deg}`}
            d="M0 -10 Q-5 -18 0 -27 Q5 -18 0 -10 Z"
            transform={`rotate(${deg})`}
            fill="#EBA822"
          />
        ))}
        {/* Front bright golden petal ring */}
        {innerPetals.map((deg) => (
          <path
            key={`i-${deg}`}
            d="M0 -9 Q-4.6 -17 0 -25 Q4.6 -17 0 -9 Z"
            transform={`rotate(${deg})`}
            fill="#FFD449"
          />
        ))}
        {/* Rich brown seeded disc */}
        <circle cx="0" cy="0" r="12.5" fill="#68412A" />
        <circle cx="0" cy="0" r="10.2" fill="#7D5035" />
        {/* Criss-cross sunflower seeds */}
        <g fill="#4E2F1D">
          <circle cx="-4.5" cy="-4.5" r="1.1" />
          <circle cx="0" cy="-5.5" r="1.1" />
          <circle cx="4.5" cy="-4.5" r="1.1" />
          <circle cx="-6" cy="0" r="1.1" />
          <circle cx="-2" cy="-1" r="1.1" />
          <circle cx="2.2" cy="-1" r="1.1" />
          <circle cx="6" cy="0" r="1.1" />
          <circle cx="-4" cy="4" r="1.1" />
          <circle cx="0" cy="3" r="1.1" />
          <circle cx="4" cy="4" r="1.1" />
          <circle cx="0" cy="6.5" r="1" />
        </g>
      </g>
    </svg>
  );
}
