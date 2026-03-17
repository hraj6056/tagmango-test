export interface DayItem {
  id: number;
  label: string;
  subtitle: string;
  status: 'completed' | 'active' | 'blurred' | 'locked';
}

export interface Post {
  id: number;
  author: string;
  authorAvatar: string;
  isVerified?: boolean;
  timestamp: string;
  content: string;
  media?: string;
  mediaType?: 'image' | 'video';
  likes: number;
  comments: number;
  isPinned?: boolean;
  bullets?: string[];
}

export const DAYS_DATA: DayItem[] = [
  { id: 1, label: 'Day 1', subtitle: 'Cardio & Core', status: 'completed' },
  { id: 2, label: 'Day 2', subtitle: 'Upper Body', status: 'active' },
  { id: 3, label: 'Day 3', subtitle: 'Lower Body', status: 'blurred' },
  { id: 4, label: 'Day 4', subtitle: 'Rest & Recover', status: 'locked' },
  { id: 5, label: 'Day 5', subtitle: 'HIIT Sprints', status: 'locked' },
  { id: 6, label: 'Day 6', subtitle: 'Full Body', status: 'locked' },
  { id: 7, label: 'Day 7', subtitle: 'Mobility', status: 'locked' },
  { id: 8, label: 'Day 8', subtitle: 'Core Crusher', status: 'locked' },
  { id: 9, label: 'Day 9', subtitle: 'Final Challenge', status: 'locked' },
];

export const MY_SUBMISSION: Post = {
  id: 0,
  author: 'Arjun Sharma',
  authorAvatar: 'https://i.pravatar.cc/150?img=68',
  timestamp: 'Just now',
  content: 'Day 1 complete! Feeling the burn but absolutely pushing through. The cardio routine was intense today. 🔥💪',
  media: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=900',
  mediaType: 'video',
  likes: 0,
  comments: 0,
};

export const FEED_POSTS: Post[] = [
  {
    id: 1,
    author: 'Coach Ryan',
    authorAvatar: 'https://i.pravatar.cc/150?img=47',
    isVerified: true,
    timestamp: '2 hours ago',
    content: 'Welcome to Day 1! Make sure to focus on your form. Here\'s a quick checklist before you start today\'s intense cardio session:',
    likes: 142,
    comments: 38,
    isPinned: true,
    bullets: [
      'Keep your core engaged throughout each rep.',
      'Hydrate between sets (max 30s rest).',
      'Share your sweaty selfie below!',
    ],
  },
  {
    id: 2,
    author: 'Priya Mehta',
    authorAvatar: 'https://i.pravatar.cc/150?img=45',
    timestamp: '1 hour ago',
    content: 'Day 1 done and dusted! My legs are jelly but so worth it. Who else went a little too hard on the burpees? 😅',
    media: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=700',
    mediaType: 'image',
    likes: 34,
    comments: 12,
  },
  {
    id: 3,
    author: 'Sam Wilson',
    authorAvatar: 'https://i.pravatar.cc/150?img=33',
    timestamp: '45 min ago',
    content: 'Morning session complete! Starting the day right with this challenge. Let\'s gooo 🙌',
    media: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=700',
    mediaType: 'image',
    likes: 18,
    comments: 5,
  },
];

export const PARTICIPANT_AVATARS = [
  'https://i.pravatar.cc/150?img=1',
  'https://i.pravatar.cc/150?img=2',
  'https://i.pravatar.cc/150?img=3',
  'https://i.pravatar.cc/150?img=4',
];
