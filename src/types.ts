export type PostType = 'news' | 'skill' | 'app' | 'dashboard' | 'affiliate';

export const POST_TYPE_LABELS: Record<PostType, string> = {
  news: 'ニュース',
  skill: 'スキル',
  app: 'アプリ',
  dashboard: 'ダッシュボード',
  affiliate: 'アフィリエイト',
};

export const POST_TYPE_COLORS: Record<PostType, string> = {
  news: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  skill: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  app: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  dashboard: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
  affiliate: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300',
};

export const POST_TYPE_EMOJIS: Record<PostType, string> = {
  news: '📰',
  skill: '🎯',
  app: '📱',
  dashboard: '📊',
  affiliate: '💰',
};

export interface PostRecord {
  id: string;
  type: PostType;
  title: string;
  category?: string;
  platform: 'x' | 'instagram' | 'note' | 'tiktok';
  postedAt: string;
  url?: string;
  impressions?: number;
  likes?: number;
  reposts?: number;
  clicks?: number;
  notes?: string;
}

export interface FilterState {
  type: PostType | 'all';
  platform: 'all' | 'x' | 'instagram' | 'note' | 'tiktok';
  dateFrom: string;
  dateTo: string;
}
