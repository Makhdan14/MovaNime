import React from 'react';
import { Flame } from 'lucide-react';
import type { ManhwaItem } from '../../types/manhwa.types';
import { ManhwaCard } from './ManhwaCard';

interface TrendingRowProps {
  items: ManhwaItem[];
}

export const TrendingRow: React.FC<TrendingRowProps> = ({ items }) => {
  const topTrending = [...items]
    .sort((a, b) => b.views_count - a.views_count)
    .slice(0, 6);

  return (
    <section className="space-y-4 mb-12">
      <div className="flex items-center gap-2.5 pb-2 border-b border-white/5">
        <div className="w-2.5 h-6 bg-gradient-to-b from-amber-500 to-purple-600 rounded-full" />
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide flex items-center gap-2">
          Top Trending Minggu Ini
          <Flame className="w-5 h-5 text-amber-400 fill-amber-400 animate-bounce" />
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
        {topTrending.map((item, idx) => (
          <ManhwaCard key={item.id} item={item} rank={idx + 1} />
        ))}
      </div>
    </section>
  );
};
