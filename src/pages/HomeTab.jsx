import { useState, useRef } from 'react';
import { PlayCircle, PauseCircle, Sparkles, Heart, Play, Pause, Send } from 'lucide-react';
import { scrapbookData } from '../data/scrapbookData';

export default function HomeTab({ isPlaying, onToggleMusic }) {
  const { recipientName, age, birthDateLabel, sinceYear, milestones, letter, featuredPolaroid } = scrapbookData;

  // State khusus untuk Voice Note / Audio pesan di dalam surat (opsional)
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);
  const voiceRef = useRef(null);

  const toggleVoiceNote = () => {
    if (!voiceRef.current) return;
    if (isVoicePlaying) {
      voiceRef.current.pause();
    } else {
      voiceRef.current.play();
    }
    setIsVoicePlaying(!isVoicePlaying);
  };

  return (
    <div className="flex flex-col w-full space-y-5 pb-6">
      {/* 1. HERO CARD: Warm Scrapbook Keepsake Banner */}
      <section className="relative w-full rounded-xl bg-kraft/45 border border-kraft p-4 shadow-sm overflow-hidden">
        {/* Washi Tape Sudut Kiri & Kanan */}
        <div className="absolute -top-2 left-6 w-14 h-4 bg-powder-blue/80 -rotate-3 shadow-xs pointer-events-none rounded-xs" />
        <div className="absolute -top-2 right-6 w-14 h-4 bg-kraft rotate-3 shadow-xs pointer-events-none rounded-xs" />

        {/* Stempel Tanggal (Kanan Atas) */}
        <div className="flex justify-end mb-1">
          <div className="px-2 py-0.5 bg-parchment/90 border border-dusty-blue/30 text-dusty-blue rounded-xs text-[10px] font-bold tracking-wider uppercase flex items-center gap-1 rotate-2">
            <Send className="w-2.5 h-2.5" />
            <span>{birthDateLabel}</span>
          </div>
        </div>

        {/* Ilustrasi Kue & Judul Utama */}
        <div className="flex items-center gap-3.5 mt-1">
          <div className="relative shrink-0 w-16 h-16 rounded-lg bg-parchment border border-kraft flex items-center justify-center shadow-xs text-3xl">
            🎂
          </div>

          <div className="flex flex-col min-w-0">
            <h1 className="font-handwriting text-3xl font-bold text-espresso leading-tight">
              Happy Birthday, {recipientName}! ✨
            </h1>
            <p className="font-sans text-xs text-espresso/75 mt-0.5">
              Volume {age} Archive • Curated with love
            </p>
          </div>
        </div>

        {/* Tombol Play Lagu & Badge Tahun */}
        <div className="mt-4 pt-2 border-t border-espresso/10 flex items-center justify-between gap-2 flex-wrap">
          <button
            onClick={onToggleMusic}
            className={`h-8 px-3.5 rounded-full text-xs font-semibold tracking-wide flex items-center gap-1.5 shadow-xs active:scale-95 transition-all cursor-pointer ${
              isPlaying
                ? 'bg-espresso text-parchment'
                : 'bg-dusty-blue text-parchment hover:bg-dusty-blue/90'
            }`}
          >
            {isPlaying ? <PauseCircle className="w-4 h-4" /> : <PlayCircle className="w-4 h-4" />}
            <span>{isPlaying ? 'Pause Song' : 'Play Birthday Song'}</span>
          </button>

          <div className="flex items-center gap-1 px-2.5 py-1 bg-parchment/80 text-espresso/80 rounded-full text-[11px] font-medium border border-kraft/60">
            <Sparkles className="w-3 h-3 text-dusty-blue" />
            <span>{sinceYear}</span>
          </div>
        </div>
      </section>

      {/* 2. MILESTONE COUNTER CHIPS */}
      <section className="w-full flex items-center gap-2 overflow-x-auto py-1 no-scrollbar select-none">
        {milestones.map((item, idx) => (
          <div
            key={idx}
            className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg shadow-xs border border-espresso/10 text-xs font-bold tracking-wide ${
              item.bg
            } ${idx % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </section>

      {/* 3. THE BIRTHDAY LETTER (Kertas Bergaris Biru Muda) */}
      <article className="relative w-full rounded-xl bg-[#FBF9F5] border border-kraft/80 p-5 shadow-sm overflow-hidden">
        {/* Washi Tape Atas */}
        <div className="absolute -top-1.5 left-5 w-12 h-3.5 bg-kraft/80 -rotate-3 rounded-xs pointer-events-none" />
        <div className="absolute -top-1.5 right-5 w-12 h-3.5 bg-powder-blue/80 rotate-3 rounded-xs pointer-events-none" />

        {/* Garis Margin Vertikal */}
        <div className="relative pl-4 border-l-2 border-powder-blue/60">
          <h2 className="font-handwriting text-2xl font-bold text-dusty-blue mb-3">
            {letter.greeting}
          </h2>

          {/* Paragraf Surat */}
          <div className="space-y-3.5 text-espresso font-sans text-sm leading-relaxed">
            {letter.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Penutup & Stempel Hati */}
          <div className="mt-6 pt-3 border-t border-dashed border-kraft flex items-end justify-between">
            <div className="flex flex-col">
              <span className="font-handwriting text-xl font-bold text-espresso">
                {letter.signOff}
              </span>
              <span className="text-[10px] text-espresso/60 uppercase tracking-widest mt-0.5">
                {letter.footerNote}
              </span>
            </div>

            <div className="w-11 h-11 rounded-full bg-powder-blue/30 border border-dusty-blue/30 flex flex-col items-center justify-center rotate-12 shrink-0 ml-2">
              <Heart className="w-4 h-4 text-dusty-blue fill-dusty-blue" />
              <span className="text-[7px] font-bold uppercase tracking-tighter text-espresso mt-0.5">
                AFFIXED
              </span>
            </div>
          </div>

          {/* Inline Voice Note (Opsional - jika punya file voice note taruh di public/audio/voicenote.mp3) */}
          <div className="mt-5 rounded-lg bg-parchment border border-kraft/70 p-2.5 flex items-center gap-3">
            <audio
              ref={voiceRef}
              src="/audio/voicenote.mp3"
              onEnded={() => setIsVoicePlaying(false)}
            />
            <button
              onClick={toggleVoiceNote}
              aria-label="Play Voice Note"
              className="w-8 h-8 rounded-full bg-dusty-blue flex items-center justify-center text-parchment shrink-0 active:scale-95 transition-transform cursor-pointer"
            >
              {isVoicePlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-espresso truncate">
                  A Little Voice Note For You
                </span>
                <span className="text-[10px] text-espresso/60">
                  {isVoicePlaying ? 'Playing...' : 'Tap to listen'}
                </span>
              </div>
              {/* Bar Visualizer Statis */}
              <div className="flex items-center gap-0.5 h-3 mt-1">
                {[2, 3, 1.5, 3.5, 2, 1, 3, 2.5, 1.5, 3, 2, 1.5, 2.5, 1].map((h, i) => (
                  <span
                    key={i}
                    style={{ height: `${h * 3}px` }}
                    className={`w-1 rounded-full transition-colors ${
                      isVoicePlaying ? 'bg-dusty-blue' : 'bg-dusty-blue/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* 4. PINNED POLAROID KEEPSAKE CARD */}
      <section className="relative w-full rounded-xl bg-[#FBF9F5] border border-kraft p-3 shadow-sm flex flex-col items-center">
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-powder-blue/80 rotate-1 rounded-xs pointer-events-none" />
        <div className="w-full aspect-4/3 rounded-md bg-kraft/30 overflow-hidden mt-1">
          <img
            src={featuredPolaroid.imageUrl}
            alt={featuredPolaroid.caption}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-full px-1 pt-2.5 pb-0.5 flex items-center justify-between text-espresso">
          <span className="font-handwriting text-lg text-espresso">
            {featuredPolaroid.caption}
          </span>
          <span className="text-[10px] font-bold text-espresso/50 uppercase">
            {featuredPolaroid.pageNumber}
          </span>
        </div>
      </section>
    </div>
  );
}