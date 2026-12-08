import { IBM_Plex_Sans } from "next/font/google";

// Demeter publishes no logo file: its mark is this hexagon plus the word
// "demeter" in IBM Plex Sans Bold, as drawn in the demeter.run header.
const plex = IBM_Plex_Sans({ weight: "700", subsets: ["latin"], preload: false });

export function DemeterLogo({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Demeter"
      className={`inline-flex items-center gap-[0.45em] leading-none text-white ${className}`}
    >
      <svg viewBox="0 0 1227 1415" fill="none" aria-hidden="true" className="h-[1em] w-auto">
        <path
          d="M17.6899 363.3V1051.36L613.57 1395.38L1209.44 1051.36V363.3L613.57 19.28L17.6899 363.3Z"
          stroke="currentColor"
          strokeWidth="33.39"
          strokeMiterlimit="10"
        />
        <path
          d="M621.82 19.62L324.31 193.77L920.48 534.1L919.7 880.63L621.82 1052.6L620.72 363.03L323.79 535.6V1224.62L621.82 1395.72L1217.69 1051.69V363.64L621.82 19.62Z"
          fill="currentColor"
        />
      </svg>
      <span aria-hidden="true" className={`${plex.className} font-bold tracking-[-0.02em]`}>
        demeter
      </span>
    </span>
  );
}
