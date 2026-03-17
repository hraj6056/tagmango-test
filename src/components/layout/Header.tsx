import React from 'react';
import { Moon, Sun, ChevronLeft, Flame, Bell, Menu } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

interface HeaderProps {
  onMenuClick: () => void;
  isMenuOpen: boolean;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, isMenuOpen }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-20 w-full border-b backdrop-blur-md px-4 py-2.5 md:px-6"
      style={{
        background: isDark ? 'rgba(10,10,10,0.8)' : 'rgba(255,255,255,0.8)',
        borderColor: isDark ? '#2D2D2E' : '#E5E5E5',
      }}>
      
      <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-4">
        {/* Left Section: Controls & Branding */}
        <div className="flex items-center gap-2 md:gap-4">
          <button 
            className="p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors" 
            onClick={onMenuClick}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <ChevronLeft size={22} className="opacity-70 transition-all" />
            ) : (
              <Menu size={22} className="opacity-70 transition-all" />
            )}
          </button>

          <div className="flex flex-col">
            <h1 className="font-bold text-[18px] md:text-[20px] leading-tight tracking-tight">BackstagePass</h1>
            <span className="text-[11px] font-semibold uppercase tracking-wider opacity-50">Day 1 of 9</span>
          </div>
        </div>

        {/* Right Section: Status & Profile */}
        <div className="flex items-center gap-3 md:gap-5">
          {/* Streak Indicator */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20">
            <Flame size={16} className="text-orange-500 fill-orange-500" />
            <span className="font-bold text-[14px] text-orange-600 dark:text-orange-400">30</span>
          </div>

          <div className="flex items-center gap-1">
            <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors" onClick={toggleTheme} aria-label="Toggle theme">
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <div className="relative">
              <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors" aria-label="Notifications">
                <Bell size={18} />
              </button>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2"
                style={{ borderColor: isDark ? '#0A0A0A' : '#FFFFFF' }} />
            </div>
          </div>

          <div className="flex items-center gap-2 cursor-pointer group">
            <img
              src="https://i.pravatar.cc/150?img=68"
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover ring-2 ring-transparent group-hover:ring-black/5 dark:group-hover:ring-white/10 transition-all"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
