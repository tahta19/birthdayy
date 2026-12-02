import { Heart } from 'lucide-react';
import { scrapbookData } from '../data/scrapbookData';

export default function TopHeader() {
  return (
    <header className="sticky top-0 z-40 w-full bg-parchment/90 backdrop-blur-md border-b border-kraft/50 px-4 h-14 flex items-center justify-between">
      {/* Badge Volume Kiri */}
      <span className="px-2.5 py-1 rounded-md bg-kraft/50 text-espresso text-[10px] font-bold uppercase tracking-widest border border-kraft">
        Vol. {scrapbookData.age} • {scrapbookData.recipientName}
      </span>

      {/* Ikon Hati Kanan */}
      <div className="w-8 h-8 rounded-full bg-dusty-blue flex items-center justify-center text-parchment shadow-xs">
        <Heart className="w-4 h-4 fill-parchment" />
      </div>
    </header>
  );
}