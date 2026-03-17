import React, { useRef, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Lock, PlayCircle } from 'lucide-react';
import { DAYS_DATA } from '../../data/mockData';
import type { DayItem } from '../../data/mockData';
import { useTheme } from '../../context/ThemeContext';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const [days, setDays] = useState<DayItem[]>(DAYS_DATA);
  const [activeId, setActiveId] = useState<number>(2); // Day 2 is active by default
  const buttonRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const [indicatorStyle, setIndicatorStyle] = useState({ top: 0, height: 48 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Update indicator position whenever activeId changes
  useEffect(() => {
    const btn = buttonRefs.current.get(activeId);
    const container = containerRef.current;
    if (btn && container) {
      const btnTop = btn.offsetTop;
      setIndicatorStyle({ top: btnTop, height: btn.offsetHeight });
    }
  }, [activeId, days]);

  const handleDayClick = (day: DayItem) => {
    if (day.status === 'locked') return;
    setDays(prev =>
      prev.map(d => {
        if (d.id === activeId && d.status === 'active') return { ...d, status: 'completed' };
        if (d.id === day.id) return { ...d, status: 'active' };
        return d;
      })
    );
    setActiveId(day.id);
    if (onClose) onClose(); // Close sidebar on mobile after selection
  };

  const isDark = theme === 'dark';

  const sidebarContent = (
    <div
      className="flex flex-col h-full"
      style={{
        background: isDark ? 'rgba(10,10,10,0.85)' : 'rgba(255,255,255,0.75)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
      }}
    >
      <div className="p-6 pb-2 flex-shrink-0">
        <h2 className="font-bold text-[19px] tracking-tight">Challenge Days</h2>
      </div>

      {/* Days list */}
      <div ref={containerRef} className="relative flex flex-col gap-0.5 px-4 flex-1 overflow-y-auto">
        {/* Framer Motion Sliding Indicator */}
        <motion.div
          className="absolute left-4 right-4 rounded-xl pointer-events-none"
          style={{
            background: isDark ? '#1C1C1E' : '#FFFFFF',
            boxShadow: isDark ? 'inset 0 0 0 1px #2D2D2E' : '0 2px 10px rgba(0,0,0,0.08)',
          }}
          animate={{ top: indicatorStyle.top, height: indicatorStyle.height }}
          transition={{ type: 'spring', stiffness: 400, damping: 35 }}
        />

        {days.map(day => {
          const isActive = day.status === 'active';
          const isCompleted = day.status === 'completed';
          const isLocked = day.status === 'locked';
          const isBlurred = day.status === 'blurred';

          let btnClass = 'day-btn';
          if (isActive) btnClass += ' active';
          if (isBlurred) btnClass += ' blurred';
          if (isLocked) btnClass += ' locked';

          const iconColor = isDark ? '#5DC461' : '#4CAF50';
          const lockColor = isDark ? '#555' : '#999';
          const playColor = isDark ? '#A1A1A1' : '#888';

          return (
            <button
              key={day.id}
              ref={el => { if (el) buttonRefs.current.set(day.id, el); }}
              className={btnClass}
              onClick={() => handleDayClick(day)}
              aria-label={`Select ${day.label}`}
              tabIndex={isLocked ? -1 : 0}
            >
              <div className="flex flex-col items-start gap-0.5 pointer-events-none">
                <span className="text-[14px] font-medium leading-tight">{day.label}</span>
                <span className="text-[11px] font-medium leading-tight" style={{ color: isDark ? '#888' : '#999' }}>
                  {day.subtitle}
                </span>
              </div>

              <span className="pointer-events-none flex-shrink-0">
                {isCompleted && <CheckCircle2 size={18} color={iconColor} />}
                {isActive && <PlayCircle size={18} color={playColor} />}
                {(isLocked || isBlurred) && <Lock size={15} color={lockColor} />}
              </span>
            </button>
          );
        })}
      </div>

      {/* Bottom Stat */}
      <div className="p-6 pt-4 flex-shrink-0 border-t" style={{ borderColor: isDark ? '#2D2D2E' : '#E5E5E5' }}>
        <div className="text-[13px] font-medium" style={{ color: isDark ? '#A1A1A1' : '#666666' }}>
          🔥 30 day streak — keep it going!
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <motion.aside
        className="hidden md:flex flex-col flex-shrink-0 h-full border-r overflow-hidden"
        style={{ 
          borderColor: isDark ? '#2D2D2E' : '#E5E5E5',
        }}
        animate={{ width: isOpen ? 280 : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="w-[280px]">
          {sidebarContent}
        </div>
      </motion.aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="mobile-overlay md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />
            {/* Drawer */}
            <motion.aside
              className="md:hidden fixed top-0 left-0 bottom-0 w-[280px] z-50 border-r overflow-hidden"
              style={{ borderColor: isDark ? '#2D2D2E' : '#E5E5E5' }}
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
