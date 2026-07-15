import { Radio, Eye, Heart, FolderOpen } from 'lucide-react';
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

  const maxCount = Math.max(1, ...byType.map(x => x.count));

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <StatCard label="総配信数" value={total} unit="件" icon={<Radio className="w-4 h-4" />} color="indigo" />
      <StatCard label="インプレッション" value={totalImpressions} unit="" icon={<Eye className="w-4 h-4" />} color="blue" />
      <StatCard label="総いいね" value={totalLikes} unit="" icon={<Heart className="w-4 h-4" />} color="pink" />
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-3.5 border border-gray-100 dark:border-gray-700">
        <p className="text-xs font-medium text-gray-400 dark:text-gray-500 mb-2.5 flex items-center gap-1.5">
          <FolderOpen className="w-3.5 h-3.5" aria-hidden="true" /> 種別内訳
        </p>
        <div className="flex flex-col gap-1.5">
          {byType.map(({ type, count }) => (
            <div key={type} className="flex items-center gap-2 text-xs">
              <span className="text-gray-500 dark:text-gray-400 shrink-0 w-[5.5rem] truncate">
                {POST_TYPE_EMOJIS[type]} {POST_TYPE_LABELS[type]}
              </span>
              <div className="flex-1 h-1.5 rounded-full bg-gray-100 dark:bg-gray-700 overflow-hidden min-w-[1.5rem]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-purple-500"
                  style={{ width: `${Math.max(8, (count / maxCount) * 100)}%` }}
                />
              </div>
              <span className="font-semibold text-gray-700 dark:text-gray-300 shrink-0 tabular-nums">{count}件</span>
            </div>
          ))}
          {byType.length === 0 && <p className="text-xs text-gray-400 dark:text-gray-500">まだ記録がありません</p>}
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, unit, icon, color }: {
  label: string; value: number; unit: string; icon: React.ReactNode; color: string;
}) {
  const styles: Record<string, { bg: string; text: string; iconBg: string }> = {
    indigo: {
      bg: 'bg-indigo-50 dark:bg-indigo-900/20',
      text: 'text-indigo-700 dark:text-indigo-300',
      iconBg: 'bg-indigo-100 dark:bg-indigo-800/40 text-indigo-600 dark:text-indigo-300',
    },
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      text: 'text-blue-700 dark:text-blue-300',
      iconBg: 'bg-blue-100 dark:bg-blue-800/40 text-blue-600 dark:text-blue-300',
    },
    pink: {
      bg: 'bg-pink-50 dark:bg-pink-900/20',
      text: 'text-pink-700 dark:text-pink-300',
      iconBg: 'bg-pink-100 dark:bg-pink-800/40 text-pink-600 dark:text-pink-300',
    },
  };
  const s = styles[color];
  return (
    <div className={`rounded-2xl p-3.5 ${s.bg} ${s.text}`}>
      <div className="flex items-center gap-1.5 mb-2">
        <span className={`inline-flex items-center justify-center w-6 h-6 rounded-lg ${s.iconBg}`} aria-hidden="true">
          {icon}
        </span>
        <p className="text-xs font-medium opacity-80 truncate">{label}</p>
      </div>
      <p className="text-2xl font-bold tabular-nums">
        {value.toLocaleString()}
        {unit && <span className="text-sm font-normal opacity-70 ml-1">{unit}</span>}
      </p>
    </div>
  );
}
