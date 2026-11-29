import { useState } from 'react';
import { Camera, RotateCw, Sparkles } from 'lucide-react';
import { scrapbookData } from '../data/scrapbookData';

export default function MemoryTab() {
  const { memories } = scrapbookData;
  // Menyimpan ID kartu yang sedang dibalik
  const [flippedCards, setFlippedCards] = useState({});

  const toggleFlip = (id) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="flex flex-col w-full space-y-6 pb-8">
      {/* Header Halaman Album */}
      <section className="relative rounded-xl bg-kraft/40 border border-kraft p-4 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1.5 text-dusty-blue mb-0.5">
            <Camera className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">
              Snapshot Archive
            </span>
          </div>
          <h1 className="font-handwriting text-3xl font-bold text-espresso leading-none">
            Our Little Album
          </h1>
          <p className="text-xs text-espresso/75 mt-1">
            Tap setiap foto untuk melihat cerita di baliknya ✨
          </p>
        </div>

        {/* Stempel Pos Bulat */}
        <div className="w-12 h-12 rounded-full border-2 border-dashed border-dusty-blue/50 flex flex-col items-center justify-center -rotate-12 text-dusty-blue shrink-0">
          <Sparkles className="w-3.5 h-3.5" />
          <span className="text-[8px] font-bold uppercase tracking-tighter mt-0.5">
            {memories.length} PICS
          </span>
        </div>
      </section>

      {/* Daftar Kartu Polaroid */}
      <section className="grid grid-cols-1 gap-7 px-2">
        {memories.map((item) => {
          const isFlipped = !!flippedCards[item.id];

          return (
            <div
              key={item.id}
              onClick={() => toggleFlip(item.id)}
              className={`relative cursor-pointer transition-transform duration-300 hover:scale-[1.01] ${item.tilt}`}
            >
              {/* Washi Tape Atas */}
              <div
                className={`absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-4 ${item.tapeColor} rounded-xs shadow-xs z-10 pointer-events-none`}
              />

              {/* SISI DEPAN: Foto Polaroid */}
              {!isFlipped ? (
                <div className="rounded-lg bg-[#FBF9F5] border border-kraft p-3 pb-4 shadow-md">
                  <div className="relative w-full aspect-4/3 rounded-xs bg-kraft/30 overflow-hidden">
                    <img
                      src={item.imageUrl}
                      alt={item.caption}
                      className="w-full h-full object-cover"
                    />
                    {/* Badge Petunjuk Flip */}
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-espresso/70 text-parchment text-[10px] flex items-center gap-1 backdrop-blur-xs">
                      <RotateCw className="w-2.5 h-2.5" />
                      <span>Flip</span>
                    </div>
                  </div>

                  {/* Area Caption Bawah Polaroid */}
                  <div className="pt-3 px-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold tracking-widest text-dusty-blue uppercase">
                        {item.date}
                      </span>
                      <span className="text-[10px] text-espresso/40 font-mono">
                        #{String(item.id).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="font-handwriting text-xl text-espresso leading-snug">
                      {item.caption}
                    </p>
                  </div>
                </div>
              ) : (
                /* SISI BELAKANG: Catatan Cerita (Nuansa Powder Blue) */
                <div className="rounded-lg bg-powder-blue/35 border-2 border-dusty-blue/40 p-5 min-h-[260px] shadow-md flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-dusty-blue/20 pb-2 mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-dusty-blue">
                        Behind The Photo • {item.date}
                      </span>
                      <RotateCw className="w-3.5 h-3.5 text-dusty-blue" />
                    </div>
                    <p className="font-handwriting text-2xl text-espresso leading-relaxed">
                      “{item.backStory}”
                    </p>
                  </div>

                  <div className="pt-3 text-right">
                    <span className="text-[10px] font-semibold text-espresso/60">
                      Tap lagi untuk lihat foto →
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}