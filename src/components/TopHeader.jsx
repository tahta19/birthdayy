import { Music, Play, Pause, Heart } from 'lucide-react';
import { scrapbookData } from '../data/scrapbookData';

export default function TopHeader({ isPlaying, onToggleMusic }) {
  return (
    <header className="sticky top-0 z-40 w-full bg-parchment/90 backdrop-blur-md border-b border-kraft/50 px-4 h-14 flex items-center justify-between">
      {/* Badge Volume Kiri */}
      <span className="px-2.5 py-1 rounded-md bg-kraft/50 text-espresso text-[10px] font-bold uppercase tracking-widest border border-kraft">
        Vol. {scrapbookData.age} • {scrapbookData.recipientName}
      </span>

      {/* Pemutar Musik Mini & Ikon Kanan */}
      <div className="flex items-center gap-2">
        <button
          onClick={onToggleMusic}
          aria-label="Toggle background music"
          className="h-9 pl-2 pr-3 rounded-full bg-[#FBF9F5] border border-kraft shadow-xs flex items-center gap-2 active:scale-95 transition-transform cursor-pointer"
        >
          {/* Piringan Vinyl Mini */}
          <div
            className={`relative w-5 h-5 rounded-full bg-powder-blue border border-dusty-blue flex items-center justify-center ${
              isPlaying ? 'animate-spin' : ''
            }`}
            style={{ animationDuration: '4s' }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-espresso" />
          </div>

          <Music className="w-3.5 h-3.5 text-dusty-blue" />
          <span className="text-[11px] font-semibold text-espresso max-w-[80px] truncate">
            {scrapbookData.songTitle}
          </span>
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 text-espresso" />
          ) : (
            <Play className="w-3.5 h-3.5 text-espresso" />
          )}
        </button>

        <div className="w-8 h-8 rounded-full bg-dusty-blue flex items-center justify-center text-parchment shadow-xs">
          <Heart className="w-4 h-4 fill-parchment" />
        </div>
      </div>
    </header>
  );
}