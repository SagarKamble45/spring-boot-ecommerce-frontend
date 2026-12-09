import React from "react";
// Uncomment when using a custom Lottie JSON file:
// import Lottie from "lottie-react";

function DeliveryIllustration({ animationData = null, className = "" }) {
  // Optional Lottie JSON drop-in support
  // if (animationData) {
  //   return (
  //     <div
  //       className={`flex h-28 w-full items-center justify-center overflow-hidden rounded-2xl border border-blue-100/80 bg-white/90 shadow-2xs ${className}`}
  //     >
  //       <Lottie animationData={animationData} loop className="h-28 w-auto" />
  //     </div>
  //   );
  // }

  return (
    <div
      className={`relative h-28 w-full overflow-hidden rounded-2xl border border-blue-100/80 bg-white/90 px-3 pt-2 shadow-2xs ${className}`}
    >
      <style>{`
        @keyframes scooterBounce {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-2.5px); }
        }
        @keyframes riderCruise {
          0%, 100% { transform: translateX(-14px); }
          50% { transform: translateX(16px); }
        }
        @keyframes wheelSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes roadDash {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes cloudDrift {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes speedLine {
          0%, 100% { opacity: 0.25; transform: translateX(0); }
          50% { opacity: 1; transform: translateX(-5px); }
        }
      `}</style>

      {/* Drifting Sky Clouds */}
      <div
        style={{ animation: "cloudDrift 14s linear infinite" }}
        className="pointer-events-none absolute top-2.5 flex w-[200%] items-center justify-around opacity-60"
      >
        <span className="h-2.5 w-10 rounded-full bg-blue-100" />
        <span className="h-2 w-7 rounded-full bg-sky-100" />
        <span className="h-2.5 w-12 rounded-full bg-blue-100" />
        <span className="h-2 w-8 rounded-full bg-sky-100" />
      </div>

      {/* Animated Delivery Courier on Scooter */}
      <div
        style={{ animation: "riderCruise 6.5s ease-in-out infinite" }}
        className="relative z-10 mx-auto mt-1 w-36"
      >
        <svg
          viewBox="0 0 180 105"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-22 w-full overflow-visible"
          style={{ animation: "scooterBounce 0.55s ease-in-out infinite" }}
        >
          {/* Speed Wind Lines */}
          <line
            x1="4"
            y1="42"
            x2="24"
            y2="42"
            stroke="#93C5FD"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ animation: "speedLine 0.8s ease-in-out infinite" }}
          />
          <line
            x1="10"
            y1="54"
            x2="28"
            y2="54"
            stroke="#BFDBFE"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ animation: "speedLine 0.8s ease-in-out 0.25s infinite" }}
          />
          <line
            x1="2"
            y1="66"
            x2="20"
            y2="66"
            stroke="#93C5FD"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ animation: "speedLine 0.8s ease-in-out 0.45s infinite" }}
          />

          {/* Delivery Box on Back Rack */}
          <rect x="36" y="36" width="28" height="24" rx="5" fill="#2563EB" />
          <path d="M44 36V45L50 42L56 45V36" fill="#93C5FD" />

          {/* Courier Rider */}
          <path
            d="M72 34C72 28.5 76.5 24 82 24H89C94.5 24 99 28.5 99 34V54H72V34Z"
            fill="#1D4ED8"
          />
          <path
            d="M93 33L114 45"
            stroke="#1E40AF"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <circle cx="86" cy="15" r="8" fill="#FDBA74" />
          <path
            d="M78 13C78 8.5 81.6 5 86 5C90.4 5 94 8.5 94 13H78Z"
            fill="#2563EB"
          />
          <path
            d="M92 13H100"
            stroke="#2563EB"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Scooter Body */}
          <path
            d="M42 64H112L122 44H112L106 58H68L60 48H44L42 64Z"
            fill="#3B82F6"
          />
          <path
            d="M54 64H118C123.5 64 128 68.5 128 74H44C44 68.5 48.5 64 54 64Z"
            fill="#60A5FA"
          />

          {/* Headlight & Beam */}
          <circle cx="123" cy="46" r="3.5" fill="#FACC15" />
          <path
            d="M127 44L146 39V53L127 48V44Z"
            fill="url(#headlightBeam)"
            opacity="0.65"
          />

          {/* Rear Wheel */}
          <g
            style={{
              transformOrigin: "56px 78px",
              animation: "wheelSpin 0.6s linear infinite",
            }}
          >
            <circle cx="56" cy="78" r="13" fill="#0F172A" />
            <circle cx="56" cy="78" r="7" fill="#E2E8F0" />
            <line
              x1="56"
              y1="71"
              x2="56"
              y2="85"
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <line
              x1="49"
              y1="78"
              x2="63"
              y2="78"
              stroke="#64748B"
              strokeWidth="1.5"
            />
          </g>

          {/* Front Wheel */}
          <g
            style={{
              transformOrigin: "118px 78px",
              animation: "wheelSpin 0.6s linear infinite",
            }}
          >
            <circle cx="118" cy="78" r="13" fill="#0F172A" />
            <circle cx="118" cy="78" r="7" fill="#E2E8F0" />
            <line
              x1="118"
              y1="71"
              x2="118"
              y2="85"
              stroke="#64748B"
              strokeWidth="1.5"
            />
            <line
              x1="111"
              y1="78"
              x2="125"
              y2="78"
              stroke="#64748B"
              strokeWidth="1.5"
            />
          </g>

          <defs>
            <linearGradient
              id="headlightBeam"
              x1="127"
              y1="46"
              x2="146"
              y2="46"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FDE047" />
              <stop offset="1" stopColor="#FDE047" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Moving Dashed Road */}
      <div className="absolute bottom-0 left-0 right-0 h-3 overflow-hidden border-t border-slate-200/80 bg-slate-100">
        <div
          style={{ animation: "roadDash 0.7s linear infinite" }}
          className="flex h-full w-[200%] items-center gap-4 px-2"
        >
          {Array.from({ length: 18 }).map((_, index) => (
            <span
              key={index}
              className="h-0.5 w-4 shrink-0 rounded-full bg-blue-400/70"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default DeliveryIllustration;