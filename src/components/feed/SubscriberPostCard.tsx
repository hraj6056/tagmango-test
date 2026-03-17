import React, { useRef, useCallback } from 'react';
import confetti from 'canvas-confetti';
import { Heart, MessageCircle, Share2, Play } from 'lucide-react';
import type { Post } from '../../data/mockData';
import { useTheme } from '../../context/ThemeContext';

interface SubscriberPostCardProps {
  post: Post;
}

const SubscriberPostCard: React.FC<SubscriberPostCardProps> = ({ post }) => {
  const { theme } = useTheme();
  const headerRef = useRef<HTMLDivElement>(null);
  const isDark = theme === 'dark';

  const fireConfetti = useCallback(() => {
    if (!headerRef.current) return;
    const rect = headerRef.current.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { x, y },
      colors: ['#FF69B4', '#87CEEB', '#FFD700', '#4CAF50', '#FF6432'],
      disableForReducedMotion: true,
    });
  }, []);

  return (
    <article className="premium-card overflow-hidden">

      {/* Confetti Header */}
      <div
        ref={headerRef}
        className="relative w-full h-[60px] flex items-center justify-center overflow-hidden cursor-pointer select-none"
        style={{
          background: isDark
            ? 'linear-gradient(135deg, rgba(219,39,119,0.25) 0%, rgba(59,130,246,0.25) 50%, rgba(234,179,8,0.25) 100%)'
            : 'linear-gradient(135deg, #fce7f3 0%, #dbeafe 50%, #fef9c3 100%)',
        }}
        onClick={fireConfetti}
        title="Click for confetti!"
      >
        {/* Pattern overlay */}
        <div className="confetti-pattern absolute inset-0" />
        <h3 className="relative z-10 text-[14px] font-bold tracking-wide flex items-center gap-2"
          style={{ color: isDark ? '#FFFFFF' : '#111111', textShadow: isDark ? '0 1px 4px rgba(0,0,0,0.4)' : 'none' }}>
          ✨ Your Submission ✨
        </h3>
      </div>

      {/* Card Body */}
      <div className="p-5">
        {/* User Info */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-shrink-0">
            <img
              src={post.authorAvatar}
              alt={post.author}
              className="w-[48px] h-[48px] rounded-full object-cover shadow-sm"
            />
            <div
              className="absolute -bottom-0.5 -right-0.5 w-[14px] h-[14px] rounded-full border-[2.5px]"
              style={{
                background: isDark ? '#5DC461' : '#4CAF50',
                borderColor: isDark ? '#1C1C1E' : '#FFFFFF',
              }}
            />
          </div>
          <div>
            <p className="font-bold text-[16px] tracking-tight leading-tight">{post.author}</p>
            <p className="text-[13px] font-medium leading-tight mt-0.5" style={{ color: isDark ? '#A1A1A1' : '#666666' }}>
              {post.timestamp}
            </p>
          </div>
        </div>

        {/* Media */}
        {post.media && (
          <div className="media-container relative w-full aspect-video rounded-[14px] overflow-hidden mb-4 bg-gray-100 dark:bg-gray-800">
            <img
              src={post.media}
              alt="Submission"
              className="w-full h-full object-cover"
            />
            {post.mediaType === 'video' && (
              <div className="media-overlay absolute inset-0 bg-black/20 flex items-center justify-center">
                <div className="play-btn w-14 h-14 rounded-full flex items-center justify-center shadow-xl"
                  style={{ background: 'rgba(255,255,255,0.92)' }}>
                  <Play size={22} className="text-black fill-black ml-0.5" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Content */}
        <p className="text-[15px] leading-[1.6] mb-4 text-opacity-90">{post.content}</p>

        {/* Footer */}
        <div
          className="flex items-center justify-between pt-4 border-t"
          style={{ borderColor: isDark ? '#2D2D2E' : '#E5E5E5' }}
        >
          <div className="flex items-center gap-1">
            <button className="pill-btn">
              <Heart size={17} style={{ color: isDark ? '#A1A1A1' : '#666' }} />
              <span style={{ color: isDark ? '#A1A1A1' : '#666' }}>{post.likes}</span>
            </button>
            <button className="pill-btn">
              <MessageCircle size={17} style={{ color: isDark ? '#A1A1A1' : '#666' }} />
              <span style={{ color: isDark ? '#A1A1A1' : '#666' }}>{post.comments}</span>
            </button>
          </div>
          <button className="icon-btn" aria-label="Share">
            <Share2 size={17} style={{ color: isDark ? '#A1A1A1' : '#666' }} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default SubscriberPostCard;
