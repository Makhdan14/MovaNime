import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Eye, BookOpen } from 'lucide-react';
import type { ManhwaItem } from '../../types/manhwa.types';

interface ManhwaCardProps {
  item: ManhwaItem;
  rank?: number;
}

export const ManhwaCard: React.FC<ManhwaCardProps> = ({ item, rank }) => {
  return (
    <div className="group relative flex flex-col bg-cinema-850 rounded-2xl overflow-hidden border border-white/5 hover:border-purple-500/50 transition-all duration-300 hover:shadow-neon-violet hover:-translate-y-1">
      <Link to={`/manhwa/${item.slug}`} className="relative aspect-[3/4] w-full overflow-hidden bg-cinema-900 block">
        <img
          src={item.cover_image}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-cinema-950 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
          {rank !== undefined ? (
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 text-white font-black text-xs flex items-center justify-center shadow-lg border border-purple-400/30">
              #{rank}
            </div>
          ) : (
            <span className="text-[10px] font-bold uppercase tracking-wider bg-black/70 backdrop-blur-md text-purple-300 px-2 py-0.5 rounded-md border border-purple-500/30">
              {item.type}
            </span>
          )}

          <div className="flex items-center gap-1 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/10 text-amber-300 text-[11px] font-semibold">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span>{item.rating.toFixed(1)}</span>
          </div>
        </div>

        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between">
          <Link
            to={`/read/${item.slug}/${item.latest_chapter || 1}`}
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-1 text-xs font-semibold bg-purple-950/80 hover:bg-purple-600 text-purple-200 hover:text-white px-2.5 py-1 rounded-lg border border-purple-500/40 backdrop-blur-md transition-colors"
          >
            <BookOpen className="w-3 h-3" />
            <span>Ch. {item.latest_chapter || 1}</span>
          </Link>

          <div className="flex items-center gap-1 text-[11px] text-gray-400 bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-md">
            <Eye className="w-3 h-3" />
            <span>{(item.views_count / 1000).toFixed(0)}k</span>
          </div>
        </div>
      </Link>

      <div className="p-3.5 flex flex-col flex-1 justify-between gap-2">
        <div>
          <Link
            to={`/manhwa/${item.slug}`}
            className="font-semibold text-sm text-gray-100 group-hover:text-purple-300 transition-colors line-clamp-1"
            title={item.title}
          >
            {item.title}
          </Link>

          <div className="flex items-center gap-1.5 mt-1">
            <span className="text-[11px] text-gray-400">
              {item.genres.slice(0, 2).join(' • ')}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px] text-gray-500 pt-2 border-t border-white/5">
          <span className="text-emerald-400 font-medium">{item.status}</span>
          <span>Update Baru</span>
        </div>
      </div>
    </div>
  );
};
