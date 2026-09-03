import React, { useState } from 'react';
import type { ManhwaItem } from '../../types/manhwa.types';
import { ManhwaCard } from './ManhwaCard';
import { Sparkles, Filter } from 'lucide-react';

interface LatestUpdatesGridProps {
  items: ManhwaItem[];
}

export const LatestUpdatesGrid: React.FC<LatestUpdatesGridProps> = ({ items }) => {
  const [selectedGenre, setSelectedGenre] = useState<string>('Semua');

  const genres = ['Semua', 'Action', 'Fantasy', 'Murim', 'Isekai', 'System', 'Revenge'];

  const filteredItems = selectedGenre === 'Semua'
    ? items
    : items.filter(item => item.genres.includes(selectedGenre));

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-white/5">
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-6 bg-purple-500 rounded-full shadow-neon-violet" />
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-wide flex items-center gap-2">
            Update Chapter Terbaru
            <Sparkles className="w-4 h-4 text-purple-400" />
          </h2>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <Filter className="w-3.5 h-3.5 text-gray-500 mr-1 flex-shrink-0" />
          {genres.map(genre => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                selectedGenre === genre
                  ? 'bg-purple-600 text-white shadow-neon-violet font-semibold'
                  : 'bg-cinema-850 text-gray-400 hover:text-white hover:bg-cinema-800'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="py-16 text-center text-gray-500">
          Tidak ada manhwa ditemukan untuk genre "{selectedGenre}".
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {filteredItems.map(item => (
            <ManhwaCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
};
