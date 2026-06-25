import type { PostRecord } from '../types';

const KEY = 'zenhub-posts';

// サンプルデータ（初回表示用）
const SAMPLE_RECORDS: PostRecord[] = [
  {
    id: 's1',
    type: 'app',
    title: 'TaskZen — AIカンバンボードを無料公開',
    category: 'アプリ',
    platform: 'x',
    postedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    url: 'https://hermes-kanban-glyy.vercel.app/',
    impressions: 0,
    likes: 0,
    reposts: 0,
  },
  {
    id: 's2',
    type: 'app',
    title: 'TaskZen — AIカンバンボードを無料公開',
    category: 'アプリ',
    platform: 'instagram',
    postedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    url: 'https://hermes-kanban-glyy.vercel.app/',
  },
];

export function loadPosts(): PostRecord[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return SAMPLE_RECORDS;
    return JSON.parse(raw) as PostRecord[];
  } catch {
    return SAMPLE_RECORDS;
  }
}

export function savePosts(posts: PostRecord[]): void {
  localStorage.setItem(KEY, JSON.stringify(posts));
}

export function addPost(posts: PostRecord[], post: PostRecord): PostRecord[] {
  return [post, ...posts];
}

export function updatePost(posts: PostRecord[], updated: PostRecord): PostRecord[] {
  return posts.map(p => p.id === updated.id ? updated : p);
}

export function deletePost(posts: PostRecord[], id: string): PostRecord[] {
  return posts.filter(p => p.id !== id);
}
