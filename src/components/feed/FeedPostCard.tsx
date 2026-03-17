import React, { useState } from 'react';
import { Heart, MessageCircle, Share2, Pin, CheckCircle2, Play, MoreHorizontal } from 'lucide-react';
import type { Post } from '../../data/mockData';
import { useTheme } from '../../context/ThemeContext';

interface FeedPostCardProps {
  post: Post;
}

const FeedPostCard: React.FC<FeedPostCardProps> = ({ post }) => {
  const { theme } = useTheme();
  const [liked, setLiked] = useState(false);
  const isDark = theme === 'dark';

  const likeCount = post.likes + (liked ? 1 : 0);
  const accentColor = isDark ? '#D4AF37' : '#B8860B';
  const secondary = isDark ? '#A1A1A1' : '#666666';
  const borderColor = isDark ? '#2D2D2E' : '#E5E5E5';

  return (
    <article className="premium-card overflow-hidden">

      <div className="p-5">
        {/* Pinned label */}
        {post.isPinned && (
          <div className="flex items-center gap-1.5 mb-3"
            style={{ color: secondary, fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
            <Pin size={12} />
            <span>Pinned post</span>
          </div>
        )}

        {/* Author Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative flex-shrink-0">
              <img
                src={post.authorAvatar}
                alt={post.author}
                className="w-[44px] h-[44px] rounded-full object-cover shadow-sm"
              />
            </div>
            <div>
              <p className="font-bold text-[16px] tracking-tight flex items-center gap-1.5">
                {post.author}
                {post.isVerified && <CheckCircle2 size={16} style={{ color: accentColor }} strokeWidth={2.5} />}
              </p>
              <p className="text-[13px] font-medium" style={{ color: secondary }}>{post.timestamp}</p>
            </div>
          </div>
          <button className="icon-btn" aria-label="More options">
            <MoreHorizontal size={18} style={{ color: secondary }} />
          </button>
        </div>

        {/* Content */}
        <p className="text-[15px] leading-[1.6] mb-4 text-opacity-90">{post.content}</p>

        {/* Bullet Points */}
        {post.bullets && post.bullets.length > 0 && (
          <ul className="flex flex-col gap-2 mb-5">
            {post.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-2.5 text-[14px] leading-relaxed">
                <span
                  className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: accentColor, opacity: 0.75 }}
                />
                {bullet}
              </li>
            ))}
          </ul>
        )}

        {/* Media */}
        {post.media && (
          <div className="media-container relative w-full aspect-video rounded-[14px] overflow-hidden mb-4 bg-gray-100"
            style={{ background: isDark ? '#111' : '#f3f4f6' }}>
            <img src={post.media} alt={post.author} className="w-full h-full object-cover" />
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

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor }}>
          <div className="flex items-center gap-1">
            <button
              className="pill-btn"
              onClick={() => setLiked(l => !l)}
              aria-label="Like"
              style={liked ? { background: 'rgba(239,68,68,0.08)' } : undefined}
            >
              <Heart
                size={17}
                style={{
                  color: liked ? '#ef4444' : secondary,
                  fill: liked ? '#ef4444' : 'none',
                  transition: 'all 0.2s cubic-bezier(0.34,1.56,0.64,1)',
                  transform: liked ? 'scale(1.15)' : 'scale(1)',
                }}
              />
              <span style={{ color: liked ? '#ef4444' : secondary }}>{likeCount}</span>
            </button>
            <button className="pill-btn">
              <MessageCircle size={17} style={{ color: secondary }} />
              <span style={{ color: secondary }}>
                {post.comments} {post.comments === 1 ? 'Comment' : 'Comments'}
              </span>
            </button>
          </div>
          <button className="icon-btn" aria-label="Share">
            <Share2 size={17} style={{ color: secondary }} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default FeedPostCard;
