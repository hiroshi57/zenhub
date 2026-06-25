import type { PostRecord, PostType } from '../types';
import { POST_TYPE_LABELS, POST_TYPE_EMOJIS } from '../types';

interface Props {
  posts: PostRecord[];
}

export default function StatsBar({ posts }: Props) {
  const real = posts.filter(p => !('dryRun' in p));
  const total = real.length;
  const totalImpressions = real.reduce((a, p) => a + (p.impressions ?? 0), 0);
  const totalLikes = real.reduce((a, p) => a + (p.likes ?? 0), 0);

  const byType = (Object.keys(POST_TYPE_LABELS) as PostType[]).map(t => ({
    type: t,
    count: real.filter(p => p.type === t).length,
  })).filter(x => x.count > 0);

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <StatCard label="総配信数" value={total} unit="件" emoji="📡" color="indigo" />
      <StatCard label="インプレッション" value={totalImpressions} unit="" emoji="👁" color="blue" />
      <StatCard label="総いいね" value={totalLikes} unit="" emoji="❤️" color="pink" />
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-3 border border-gray-100 dark:border-gray-700">
        <p className="text-xs text-gray-400 mb-2">📂 種別内訳</p>
        <div className="flex flex-col gap-1">
          {byType.map(({ type, count }) => (
            <div key={type} className="flex items-center justify-between text-xs">
              <span className="text-gray-500 dark:text-gray-400">
                {POST_TYPE_EMOJIS[type]} {POST_TYPE_LABELS[type]}
              </span>
              <span className="font-medium text-gray-700 dark:text-gray-300">{count}件</span>
            </div>
          ))}
          {byType.length === 0 && <p className="text-xs text-gray-400">まだ記録がありません</p>}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, unit, emoji, color }: {
  label: string; value: number; unit: string; emoji: string; color: string;
}) {
  const colors: Record<string, string> = {
    indigo: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400',
    blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
    pink: 'bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400',
  };
  return (
    <div className={`rounded-2xl p-3 ${colors[color]}`}>
      <p className="text-xs opacity-70 mb-1">{emoji} {label}</p>
      <p className="text-2xl font-bold">
        {value.toLocaleString()}
        {unit && <span className="text-sm font-normal opacity-70 ml-1">{unit}</span>}
      </p>
    </div>
  );
}
