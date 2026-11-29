import { Mail, Camera, Heart } from 'lucide-react';

export default function BottomNav({ activeTab, onChangeTab }) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Mail },
    { id: 'memory', label: 'Memory', icon: Camera },
    { id: 'love', label: 'Love', icon: Heart },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50 bg-parchment/95 backdrop-blur-md border-t border-kraft/70 shadow-[0_-4px_14px_rgba(78,54,41,0.06)]">
      <div className="flex justify-around items-center h-16 px-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onChangeTab(item.id)}
              className={`relative flex flex-col items-center justify-center gap-1 min-w-[64px] py-1 transition-colors cursor-pointer ${
                isActive ? 'text-dusty-blue font-bold' : 'text-espresso/60 hover:text-espresso'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
              <span className="text-[11px] tracking-wide">{item.label}</span>

              {/* Indikator garis bawah saat tab aktif */}
              {isActive && (
                <span className="absolute bottom-0.5 w-7 h-1 bg-dusty-blue rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}