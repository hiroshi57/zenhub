import { Pencil, Trash2, ExternalLink, Heart, Repeat2, Eye, MousePointer, TrendingUp } from 'lucide-react';
import type { PostRecord } from '../types';
import { POST_TYPE_LABELS, POST_TYPE_COLORS, POST_TYPE_EMOJIS } from '../types';

const PLATFORM_LABELS: Record<PostRecord['platform'], string> = {
  x: 'X',
  instagram: 'Instagram',
  note: 'note',
  tiktok: 'TikTok',
};

interface Props {
  post: PostRecord;
  onEdit: (post: PostRecord) => void;
  onDelete: (id: string) => void;
}

export default function PostCard({ post, onEdit, onDelete }: Props) {
  const date = new Date(post.postedAt).toLocaleDateString('ja-JP', {
    month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit',
  });

  const hasAnalytics = post.impressions !== undefined || post.likes !== undefined
    || post.reposts !== undefined || post.clicks !== undefined;

  // エンゲージメント率（いいね/インプレッション）から配信結果の目安を算出
  const engagementRate = post.impressions && post.impressions > 0 && post.likes !== undefined
    ? post.likes / post.impressions
    : undefined;
  const performance = engagementRate === undefined ? undefined
    : engagementRate >= 0.03 ? 'good' as const
    : engagementRate >= 0.01 ? 'normal' as const
    : 'low' as const;

  const performanceStyles = {
    good: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
    normal: 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800',
    low: 'bg-gray-50 text-gray-500 dark:bg-gray-800 dark:text-gray-400 border-gray-200 dark:border-gray-700',
  };
  const performanceLabels = { good: '好調', normal: '標準', low: '要改善' };

  const edgeColors: Record<PostRecord['type'], string> = {
    news: 'before:bg-blue-400',
    skill: 'before:bg-purple-400',
    app: 'before:bg-green-400',
    dashboard: 'before:bg-orange-400',
    affiliate: 'before:bg-pink-400',
  };

  return (
    <div className={`relative bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4 pl-5 hover:border-indigo-200 dark:hover:border-indigo-800 hover:shadow-sm transition-all group before:absolute before:left-0 before:top-3 before:bottom-3 before:w-1 before:rounded-full ${edgeColors[post.type]}`}>
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          {/* 種別バッジ + 配信結果バッジ */}
          <div className="flex items-center gap-1.5 flex-wrap mb-1.5">
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium ${POST_TYPE_COLORS[post.type]}`}>
              {POST_TYPE_EMOJIS[post.type]} {POST_TYPE_LABELS[post.type]}
            </span>
            {performance && (
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium border ${performanceStyles[performance]}`}>
                <TrendingUp className="w-3 h-3" aria-hidden="true" /> {performanceLabels[performance]}
              </span>
            )}
          </div>

          {/* タイトル */}
          <p className="text-sm font-semibold text-gray-900 dark:text-white leading-snug line-clamp-2">
            {post.title}
          </p>

          {/* メタ情報 */}
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className="text-xs text-gray-400 dark:text-gray-500">{date}</span>
            <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-md font-medium">
              {PLATFORM_LABELS[post.platform]}
            </span>
            {post.category && (
              <span className="text-xs text-gray-400 dark:text-gray-500">{post.category}</span>
            )}
            {post.url && (
              <a href={post.url} target="_blank" rel="noopener noreferrer"
                className="text-xs text-indigo-500 hover:text-indigo-600 dark:text-indigo-400 dark:hover:text-indigo-300 flex items-center gap-0.5 font-medium rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
                <ExternalLink className="w-3 h-3" /> 開く
              </a>
            )}
          </div>

          {/* アナリティクス */}
          {hasAnalytics && (
            <div className="flex items-center gap-4 mt-2.5 flex-wrap">
              {post.impressions !== undefined && (
                <Metric icon={<Eye className="w-3.5 h-3.5" />} value={post.impressions} label="imp" />
              )}
              {post.likes !== undefined && (
                <Metric icon={<Heart className="w-3.5 h-3.5" />} value={post.likes} label="いいね" />
              )}
              {post.reposts !== undefined && (
                <Metric icon={<Repeat2 className="w-3.5 h-3.5" />} value={post.reposts} label="RT" />
              )}
              {post.clicks !== undefined && (
                <Metric icon={<MousePointer className="w-3.5 h-3.5" />} value={post.clicks} label="クリック" />
              )}
            </div>
          )}

          {/* メモ */}
          {post.notes && (
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 line-clamp-1">💬 {post.notes}</p>
          )}
        </div>

        {/* アクション */}
        <div className="flex-shrink-0 flex gap-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(post)}
            aria-label="この記録を編集"
            className="p-2.5 rounded-lg text-gray-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(post.id)}
            aria-label="この記録を削除"
            className="p-2.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 active:scale-95 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-red-400">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

function Metric({ icon, value, label }: { icon: React.ReactNode; value: number; label: string }) {
  return (
    <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
      {icon}
      <span className="font-semibold text-gray-700 dark:text-gray-300 tabular-nums">{value.toLocaleString()}</span>
      <span>{label}</span>
    </div>
  );
}
