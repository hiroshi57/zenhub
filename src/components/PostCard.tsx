import { Pencil, Trash2, ExternalLink, Heart, Repeat2, Eye, MousePointer } from 'lucide-react';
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

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 p-4 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all group">
      <div className="flex items-start gap-3">
        {/* 種別バッジ */}
        <div className="flex-shrink-0 mt-0.5">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium ${POST_TYPE_COLORS[post.type]}`}>
            {POST_TYPE_EMOJIS[post.type]} {POST_TYPE_LABELS[post.type]}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          {/* タイトル */}
          <p className="text-sm font-medium text-gray-900 dark:text-white leading-snug line-clamp-2">
            {post.title}
          </p>

          {/* メタ情報 */}
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="text-xs text-gray-400">{date}</span>
            <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-0.5 rounded-md">
              {PLATFORM_LABELS[post.platform]}
            </span>
            {post.category && (
              <span className="text-xs text-gray-400">{post.category}</span>
            )}
            {post.url && (
              <a href={post.url} target="_blank" rel="noopener noreferrer"
                className="text-xs text-indigo-500 hover:text-indigo-600 flex items-center gap-0.5">
                <ExternalLink className="w-3 h-3" /> 開く
              </a>
            )}
          </div>

          {/* アナリティクス */}
          {hasAnalytics && (
            <div className="flex items-center gap-4 mt-2">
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
        <div className="flex-shrink-0 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button onClick={() => onEdit(post)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors">
            <Pencil className="w-4 h-4" />
          </button>
          <button onClick={() => onDelete(post.id)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors">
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
      <span className="font-medium text-gray-700 dark:text-gray-300">{value.toLocaleString()}</span>
      <span>{label}</span>
    </div>
  );
}
