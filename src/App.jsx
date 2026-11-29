import { useState, useRef } from 'react';
import TopHeader from './components/TopHeader';
import BottomNav from './components/BottomNav';
import HomeTab from './pages/HomeTab';
import MemoryTab from './pages/MemoryTab';
import LoveTab from './pages/LoveTab';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="min-h-screen bg-[#EAE2D6] flex justify-center">
      {/* Audio Backsound Global (taruh file mp3 di public/audio/backsound.mp3) */}
      <audio
        ref={audioRef}
        src="/audio/backsound.mp3"
        loop
        onEnded={() => setIsPlaying(false)}
      />

      {/* Wadah Utama Mobile-First (max-w-md agar rapi di HP maupun Laptop) */}
      <div className="w-full max-w-md min-h-screen bg-journal-dots text-espresso flex flex-col relative shadow-xl">
        <TopHeader isPlaying={isPlaying} onToggleMusic={toggleMusic} />

        <main className="flex-1 px-4 pt-4 pb-24">
          {activeTab === 'home' && (
            <HomeTab isPlaying={isPlaying} onToggleMusic={toggleMusic} />
          )}

          {activeTab === 'memory' && <MemoryTab />}

          {activeTab === 'love' && <LoveTab />}
        </main>

        <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />
      </div>
    </div>
  );
}