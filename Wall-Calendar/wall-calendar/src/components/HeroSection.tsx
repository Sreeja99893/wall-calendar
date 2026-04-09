"use client";

import { format } from "date-fns";

interface HeroSectionProps {
  viewDate: Date;
}

// Seasonal hero images from Unsplash (free, no auth needed via direct URL)
const SEASONAL_IMAGES: Record<number, { url: string; credit: string; accent: string }> = {
  0:  { url: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800&q=80", credit: "Winter morning", accent: "#8b4455" },
  1:  { url: "https://images.unsplash.com/photo-1478427107432-4c15e0b08eca?w=800&q=80", credit: "February frost",  accent: "#8b4455" },
  2:  { url: "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=800&q=80", credit: "Spring bloom",    accent: "#7a6b8a" },
  3:  { url: "https://images.unsplash.com/photo-1490750967868-88df5691cc49?w=800&q=80", credit: "April flowers",   accent: "#7a6b8a" },
  4:  { url: "https://images.unsplash.com/photo-1470058869958-2a77ade41c02?w=800&q=80", credit: "May meadow",      accent: "#5a7a5a" },
  5:  { url: "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=800&q=80", credit: "Summer sun",      accent: "#8a6030" },
  6:  { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", credit: "July beach",      accent: "#3a6a8a" },
  7:  { url: "https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=800&q=80", credit: "August golden",   accent: "#8a7030" },
  8:  { url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80", credit: "Autumn leaves",   accent: "#8a4020" },
  9:  { url: "https://images.unsplash.com/photo-1508739826987-b79cd8b7da12?w=800&q=80", credit: "October haze",    accent: "#7a3820" },
  10: { url: "https://images.unsplash.com/photo-1477601263568-180e2c6d046e?w=800&q=80", credit: "November fog",    accent: "#6a5848" },
  11: { url: "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=800&q=80", credit: "December snow",   accent: "#4a5a7a" },
};

export default function HeroSection({ viewDate }: HeroSectionProps) {
  const month = viewDate.getMonth();
  const { url, credit } = SEASONAL_IMAGES[month];
  const yearStr = format(viewDate, "yyyy");

  return (
    <div className="relative w-full h-48 md:h-full md:min-h-[520px] overflow-hidden rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none flex-shrink-0 md:w-56 lg:w-64">
      {/* Binder rings */}
      <div className="absolute top-0 left-0 right-0 flex justify-around items-start z-20 pointer-events-none md:hidden">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="w-5 h-8 -mt-1">
            <div className="w-5 h-5 rounded-full border-[3px] border-ink-600 dark:border-ink-300 bg-parchment-200 dark:bg-ink-700 shadow-sm" />
          </div>
        ))}
      </div>

      {/* Side rings for desktop */}
      <div className="absolute top-0 bottom-0 right-0 flex flex-col justify-around items-end z-20 pointer-events-none hidden md:flex pr-0">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="w-7 mr-[-14px]">
            <div className="w-7 h-7 rounded-full border-[3px] border-ink-600 dark:border-ink-300 bg-parchment-200 dark:bg-ink-700 shadow-sm" />
          </div>
        ))}
      </div>

      {/* Image */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt={credit}
        className="w-full h-full object-cover"
        loading="lazy"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent md:bg-gradient-to-r" />

      {/* Year label */}
      <div className="absolute bottom-4 left-4 z-10">
        <p className="font-serif text-white/80 text-sm tracking-widest uppercase">{credit}</p>
        <p className="font-serif text-white text-4xl font-bold leading-none">{yearStr}</p>
      </div>
    </div>
  );
}
