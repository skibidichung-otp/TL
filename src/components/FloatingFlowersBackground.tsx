const FLOWERS = [
  { left: "4%", bottom: "-8%", size: 20, color: "#E3D6F7", center: "#F7E3A1", duration: 24, delay: 0, sway: false },
  { left: "12%", bottom: "-14%", size: 15, color: "#F4D6E4", center: "#F9E7A8", duration: 28, delay: -8, sway: true },
  { left: "21%", bottom: "-10%", size: 18, color: "#DCD0F2", center: "#F7E3A1", duration: 22, delay: -4, sway: false },
  { left: "33%", bottom: "-12%", size: 14, color: "#D6ECE3", center: "#F9E7A8", duration: 30, delay: -15, sway: true },
  { left: "46%", bottom: "-9%", size: 17, color: "#EFE0F9", center: "#F7E3A1", duration: 26, delay: -11, sway: false },
  { left: "58%", bottom: "-15%", size: 21, color: "#F6DCE8", center: "#F9E7A8", duration: 29, delay: -6, sway: true },
  { left: "70%", bottom: "-11%", size: 15, color: "#DDD1F4", center: "#F7E3A1", duration: 23, delay: -14, sway: false },
  { left: "81%", bottom: "-13%", size: 19, color: "#D8EDE4", center: "#F7E3A1", duration: 27, delay: -3, sway: true },
  { left: "92%", bottom: "-10%", size: 16, color: "#EAE0FA", center: "#F9E7A8", duration: 25, delay: -18, sway: false },
];

const NIGHT_STARS = [
  { left: "6%", top: "10%", size: 11, duration: 3.6, delay: 0.2, spark: true },
  { left: "14%", top: "24%", size: 7, duration: 4.4, delay: 1.1, spark: false },
  { left: "22%", top: "14%", size: 10, duration: 3.9, delay: 0.6, spark: true },
  { left: "31%", top: "30%", size: 6, duration: 5.1, delay: 1.8, spark: false },
  { left: "40%", top: "9%", size: 9, duration: 3.4, delay: 0.4, spark: true },
  { left: "48%", top: "20%", size: 6, duration: 4.8, delay: 2.1, spark: false },
  { left: "56%", top: "12%", size: 12, duration: 3.8, delay: 0.9, spark: true },
  { left: "64%", top: "28%", size: 7, duration: 4.2, delay: 1.5, spark: false },
  { left: "73%", top: "16%", size: 10, duration: 3.5, delay: 0.3, spark: true },
  { left: "89%", top: "36%", size: 7, duration: 4.6, delay: 1.7, spark: false },
  { left: "10%", top: "48%", size: 8, duration: 4.9, delay: 0.8, spark: true },
  { left: "25%", top: "58%", size: 6, duration: 5.2, delay: 1.9, spark: false },
  { left: "78%", top: "54%", size: 9, duration: 4.1, delay: 0.7, spark: true },
  { left: "92%", top: "64%", size: 7, duration: 4.5, delay: 1.4, spark: false },
  { left: "18%", top: "76%", size: 10, duration: 3.7, delay: 1.0, spark: true },
  { left: "68%", top: "80%", size: 8, duration: 4.3, delay: 0.5, spark: true },
];

export function FloatingFlowersBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 no-print"
    >
      {/* Light mode: soft drifting pastel blossoms */}
      <div className="block dark:hidden absolute inset-0">
        {FLOWERS.map((f, idx) => (
          <div
            key={idx}
            className="absolute will-change-transform"
            style={{
              left: f.left,
              bottom: f.bottom,
              width: `${f.size}px`,
              height: `${f.size}px`,
              animation: `${f.sway ? "drift-flower-sway" : "drift-flower-up"} ${f.duration}s linear ${f.delay}s infinite`,
            }}
          >
            <svg viewBox="0 0 32 32" className="w-full h-full">
              <circle cx="16" cy="7" r="5.5" fill={f.color} />
              <circle cx="24.5" cy="13.2" r="5.5" fill={f.color} />
              <circle cx="21.2" cy="23.2" r="5.5" fill={f.color} />
              <circle cx="10.8" cy="23.2" r="5.5" fill={f.color} />
              <circle cx="7.5" cy="13.2" r="5.5" fill={f.color} />
              <circle cx="16" cy="16" r="4.2" fill={f.center} />
            </svg>
          </div>
        ))}
      </div>

      {/* Dark mode: luminous crescent moon & twinkling night stars */}
      <div className="hidden dark:block absolute inset-0 bg-gradient-to-b from-[#11152B] via-[#17162E] to-[#181322]">
        <div className="absolute top-10 right-[10%] w-24 h-24 rounded-full bg-[#FDE68A]/18 blur-2xl" />
        <svg
          viewBox="0 0 80 80"
          className="absolute top-10 right-[10%] w-16 h-16 drop-shadow-[0_0_16px_rgba(255,240,170,0.65)]"
        >
          <path
            d="M46 12 A26 26 0 1 0 68 50 A21 21 0 1 1 46 12 Z"
            fill="#FFF3B8"
          />
        </svg>

        {NIGHT_STARS.map((star, idx) => (
          <div
            key={idx}
            className="absolute will-change-transform"
            style={{
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animation: `twinkle-star ${star.duration}s ease-in-out ${star.delay}s infinite`,
            }}
          >
            {star.spark ? (
              <svg viewBox="0 0 24 24" className="w-full h-full">
                <path
                  d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z"
                  fill="#FFF4C2"
                />
              </svg>
            ) : (
              <div className="w-full h-full rounded-full bg-[#E8EEFF]" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
