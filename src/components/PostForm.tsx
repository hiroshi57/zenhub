import { useState } from 'react';
import { X } from 'lucide-react';
import type { PostRecord, PostType } from '../types';
import { POST_TYPE_LABELS, POST_TYPE_EMOJIS } from '../types';

interface Props {
  onSave: (post: PostRecord) => void;
  onClose: () => void;
  initial?: PostRecord;
}

const PLATFORMS = [
  { value: 'x', label: 'X (Twitter)' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'note', label: 'note' },
  { value: 'tiktok', label: 'TikTok' },
] as const;

export default function PostForm({ onSave, onClose, initial }: Props) {
  const [type, setType] = useState<PostType>(initial?.type ?? 'news');
  const [title, setTitle] = useState(initial?.title ?? '');
  const [category, setCategory] = useState(initial?.category ?? '');
  const [platform, setPlatform] = useState<PostRecord['platform']>(initial?.platform ?? 'x');
  const [postedAt, setPostedAt] = useState(
    initial?.postedAt ? initial.postedAt.slice(0, 16) : new Date().toISOString().slice(0, 16)
  );
  const [url, setUrl] = useState(initial?.url ?? '');
  const [impressions, setImpressions] = useState(initial?.impressions?.toString() ?? '');
  const [likes, setLikes] = useState(initial?.likes?.toString() ?? '');
  const [reposts, setReposts] = useState(initial?.reposts?.toString() ?? '');
  const [clicks, setClicks] = useState(initial?.clicks?.toString() ?? '');
  const [notes, setNotes] = useState(initial?.notes ?? '');

  const handleSave = () => {
    if (!title.trim()) return;
    const post: PostRecord = {
      id: initial?.id ?? `p-${Date.now()}`,
      type,
      title: title.trim(),
      category: category.trim() || undefined,
      platform,
      postedAt: new Date(postedAt).toISOString(),
      url: url.trim() || undefined,
      impressions: impressions ? Number(impressions) : undefined,
      likes: likes ? Number(likes) : undefined,
      reposts: reposts ? Number(reposts) : undefined,
      clicks: clicks ? Number(clicks) : undefined,
      notes: notes.trim() || undefined,
    };
    onSave(post);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-lg bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">
        {/* ヘッダー */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 dark:border-gray-800">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            {initial ? '配信記録を編集' : '配信記録を追加'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-4 space-y-4 max-h-[70vh] overflow-y-auto">
          {/* 種別 */}
          <div>
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 block">配信種別</label>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(POST_TYPE_LABELS) as PostType[]).map(t => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-all ${
                    type === t
                      ? 'bg-indigo-500 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200'
                  }`}
                >
                  {POST_TYPE_EMOJIS[t]} {POST_TYPE_LABELS[t]}
                </button>
              ))}
            </div>
          </div>

          {/* タイトル */}
          <div>
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">タイトル / 投稿内容</label>
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="例: TaskZen — AIカンバンボードを公開"
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* カテゴリ */}
          <div>
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">カテゴリ（任意）</label>
            <input
              value={category}
              onChange={e => setCategory(e.target.value)}
              placeholder="例: マーケティング・副業・効率化"
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* プラットフォーム・日時 */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">プラットフォーム</label>
              <select
                value={platform}
                onChange={e => setPlatform(e.target.value as PostRecord['platform'])}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                {PLATFORMS.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">配信日時</label>
              <input
                type="datetime-local"
                value={postedAt}
                onChange={e => setPostedAt(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>

          {/* URL */}
          <div>
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">URL（任意）</label>
            <input
              value={url}
              onChange={e => setUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* アナリティクス */}
          <div>
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 block">アナリティクス（任意）</label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: 'インプレッション', value: impressions, set: setImpressions },
                { label: 'いいね', value: likes, set: setLikes },
                { label: 'RT/シェア', value: reposts, set: setReposts },
                { label: 'クリック', value: clicks, set: setClicks },
              ].map(({ label, value, set }) => (
                <div key={label}>
                  <label className="text-[10px] text-gray-400 mb-1 block">{label}</label>
                  <input
                    type="number"
                    value={value}
                    onChange={e => set(e.target.value)}
                    placeholder="0"
                    className="w-full px-2 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* メモ */}
          <div>
            <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 block">メモ（任意）</label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="反応・改善点など..."
              rows={2}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
            />
          </div>
        </div>

        {/* フッター */}
        <div className="px-6 py-4 border-t border-gray-100 dark:border-gray-800 flex gap-3 justify-end">
          <button onClick={onClose} className="px-4 py-2 rounded-xl text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
            キャンセル
          </button>
          <button
            onClick={handleSave}
            disabled={!title.trim()}
            className="px-4 py-2 rounded-xl text-sm font-medium bg-indigo-500 hover:bg-indigo-600 text-white transition-colors disabled:opacity-40"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
}
