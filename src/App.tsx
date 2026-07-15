import { useState, useCallback } from 'react';
import { Moon, Sun, Plus, Filter } from 'lucide-react';
import PostCard from './components/PostCard';
import PostForm from './components/PostForm';
import StatsBar from './components/StatsBar';
import { loadPosts, savePosts, addPost, updatePost, deletePost } from './lib/storage';
import type { PostRecord, PostType, FilterState } from './types';
import { POST_TYPE_LABELS, POST_TYPE_EMOJIS } from './types';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches);
  const [posts, setPosts] = useState<PostRecord[]>(() => loadPosts());
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<PostRecord | undefined>();
  const [filter, setFilter] = useState<FilterState>({
    type: 'all', platform: 'all', dateFrom: '', dateTo: '',
  });

  const update = useCallback((next: PostRecord[]) => {
    setPosts(next);
    savePosts(next);
  }, []);

  const handleSave = (post: PostRecord) => {
    update(editTarget ? updatePost(posts, post) : addPost(posts, post));
    setShowForm(false);
    setEditTarget(undefined);
  };

  const handleEdit = (post: PostRecord) => {
    setEditTarget(post);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('この記録を削除しますか？')) update(deletePost(posts, id));
  };

  const filtered = posts.filter(p => {
    if (filter.type !== 'all' && p.type !== filter.type) return false;
    if (filter.platform !== 'all' && p.platform !== filter.platform) return false;
    if (filter.dateFrom && p.postedAt < filter.dateFrom) return false;
    if (filter.dateTo && p.postedAt > filter.dateTo + 'T23:59:59') return false;
    return true;
  }).sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime());

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
        {/* ヘッダー */}
        <header className="sticky top-0 z-10 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800">
          <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-2xl shrink-0" aria-hidden="true">📡</span>
              <div className="min-w-0">
                <span className="text-lg font-bold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
                  ZenHub
                </span>
                <span className="hidden sm:inline text-xs text-gray-400 dark:text-gray-500 ml-2">配信履歴ダッシュボード</span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setDarkMode(d => !d)}
                aria-label={darkMode ? 'ライトモードに切り替え' : 'ダークモードに切り替え'}
                className="p-2.5 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900">
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <button
                onClick={() => { setEditTarget(undefined); setShowForm(true); }}
                className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-sm font-semibold shadow-md shadow-indigo-500/30 hover:shadow-lg hover:shadow-indigo-500/40 active:scale-[0.97] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900">
                <Plus className="w-4 h-4" strokeWidth={2.5} />
                記録追加
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-3xl mx-auto px-4 py-6 space-y-5">
          {/* KPIサマリー */}
          <StatsBar posts={posts} />

          {/* フィルター */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4">
            <div className="flex items-center gap-2 mb-3">
              <Filter className="w-4 h-4 text-gray-400" aria-hidden="true" />
              <span className="text-xs font-medium text-gray-500 dark:text-gray-400">フィルター</span>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="配信種別で絞り込み">
              {/* 種別 */}
              <button
                onClick={() => setFilter(f => ({ ...f, type: 'all' }))}
                aria-pressed={filter.type === 'all'}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  filter.type === 'all'
                    ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-500/30'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}>
                すべて
              </button>
              {(Object.keys(POST_TYPE_LABELS) as PostType[]).map(t => (
                <button
                  key={t}
                  onClick={() => setFilter(f => ({ ...f, type: f.type === t ? 'all' : t }))}
                  aria-pressed={filter.type === t}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                    filter.type === t
                      ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-500/30'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}>
                  {POST_TYPE_EMOJIS[t]} {POST_TYPE_LABELS[t]}
                </button>
              ))}
            </div>
          </div>

          {/* 配信一覧 */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                配信履歴
                <span className="text-gray-400 dark:text-gray-500 ml-2 font-normal">{filtered.length}件</span>
              </h2>
            </div>
            <div className="flex flex-col gap-2.5">
              {filtered.length === 0 ? (
                <div role="status" className="text-center py-14 px-4 text-gray-400 dark:text-gray-500 bg-white dark:bg-gray-800 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
                  <p className="text-4xl mb-3" aria-hidden="true">📭</p>
                  <p className="text-sm font-medium text-gray-500 dark:text-gray-400">配信記録がありません</p>
                  <p className="text-xs mt-1">「記録追加」ボタンから追加してください</p>
                  <button
                    onClick={() => { setEditTarget(undefined); setShowForm(true); }}
                    className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white text-sm font-semibold shadow-md shadow-indigo-500/30 active:scale-[0.97] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-gray-900">
                    <Plus className="w-4 h-4" strokeWidth={2.5} /> 記録を追加する
                  </button>
                </div>
              ) : (
                filtered.map(post => (
                  <PostCard key={post.id} post={post} onEdit={handleEdit} onDelete={handleDelete} />
                ))
              )}
            </div>
          </div>
        </main>

        {showForm && (
          <PostForm
            onSave={handleSave}
            onClose={() => { setShowForm(false); setEditTarget(undefined); }}
            initial={editTarget}
          />
        )}
      </div>
    </div>
  );
}
