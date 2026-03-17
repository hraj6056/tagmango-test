import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import SubscriberPostCard from './components/feed/SubscriberPostCard';
import FeedPostCard from './components/feed/FeedPostCard';
import { MY_SUBMISSION, FEED_POSTS, PARTICIPANT_AVATARS } from './data/mockData';
import { useTheme } from './context/ThemeContext';
import { Info } from 'lucide-react';

const MainContent: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const secondary = isDark ? '#A1A1A1' : '#666666';
  const borderColor = isDark ? '#2D2D2E' : '#E5E5E5';

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Header 
          isMenuOpen={sidebarOpen} 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)} 
        />

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto pb-8">
          <div className="max-w-[680px] mx-auto px-4 md:px-6 lg:px-8 pt-8">

            {/* Challenge Title */}
            <div className="flex items-center gap-2 mb-8">
              <h1 className="text-[24px] font-bold tracking-tight">9-Day Fitness Challenge</h1>
              <Info size={18} style={{ color: secondary, flexShrink: 0 }} />
            </div>

            {/* Subscriber Post Card */}
            <div className="mb-12">
              <SubscriberPostCard post={MY_SUBMISSION} />
            </div>

            {/* Feed Header */}
            <div className="flex items-center gap-4 mb-5">
              <h2 className="text-[20px] font-bold tracking-tight whitespace-nowrap">See what others shared</h2>
              <div className="h-px flex-1" style={{ background: borderColor }} />
            </div>

            {/* Participant count row */}
            <div className="flex items-center gap-2 mb-6">
              <span className="flex -space-x-2">
                {PARTICIPANT_AVATARS.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="w-6 h-6 rounded-full object-cover border-2"
                    style={{ borderColor: isDark ? '#0A0A0A' : '#F8F9FA', zIndex: PARTICIPANT_AVATARS.length - i }}
                  />
                ))}
              </span>
              <span className="text-[14px] font-medium" style={{ color: secondary }}>
                85+ participants already completed
              </span>
            </div>

            {/* Feed Posts */}
            <div className="flex flex-col gap-6">
              {FEED_POSTS.map(post => (
                <FeedPostCard key={post.id} post={post} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <MainContent />
    </ThemeProvider>
  );
};

export default App;
