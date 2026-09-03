import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useManhwaList } from '../hooks/useManhwa';
import { HeroSlider } from '../components/home/HeroSlider';
import { TrendingRow } from '../components/home/TrendingRow';
import { LatestUpdatesGrid } from '../components/home/LatestUpdatesGrid';
import { ManhwaCard } from '../components/home/ManhwaCard';
import { Search } from 'lucide-react';

export const HomePage: React.FC = () => {
  const { manhwas, featured } = useManhwaList();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  const filterParam = searchParams.get('filter') || '';

  const displayedManhwas = React.useMemo(() => {
    let list = manhwas;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(m =>
        m.title.toLowerCase().includes(q) ||
        m.genres.some(g => g.toLowerCase().includes(q)) ||
        (m.author && m.author.toLowerCase().includes(q))
      );
    } else if (filterParam === 'popular') {
      list = [...list].sort((a, b) => b.views_count - a.views_count);
    } else if (filterParam === 'ongoing') {
      list = list.filter(m => m.status === 'Ongoing');
    } else if (filterParam === 'completed') {
      list = list.filter(m => m.status === 'Completed');
    }
    return list;
  }, [manhwas, searchQuery, filterParam]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {searchQuery ? (
        <div className="space-y-6">
          <div className="flex items-center gap-2.5 pb-2 border-b border-white/10">
            <Search className="w-5 h-5 text-purple-400" />
            <h1 className="text-xl font-bold text-white">
              Hasil Pencarian: <span className="text-purple-400">"{searchQuery}"</span>
            </h1>
            <span className="text-xs text-gray-500 font-mono ml-auto">
              {displayedManhwas.length} judul ditemukan
            </span>
          </div>

          {displayedManhwas.length === 0 ? (
            <div className="py-20 text-center text-gray-500 bg-cinema-900 rounded-2xl border border-white/5">
              <p className="text-base text-gray-400">Tidak ada manhwa yang cocok dengan pencarian Anda.</p>
              <p className="text-xs text-gray-600 mt-1">Coba gunakan kata kunci lain seperti judul atau nama karakter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
              {displayedManhwas.map(m => (
                <ManhwaCard key={m.id} item={m} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <>
          <HeroSlider items={featured.length > 0 ? featured : manhwas.slice(0, 3)} />
          <TrendingRow items={manhwas} />
          <LatestUpdatesGrid items={displayedManhwas} />
        </>
      )}
    </div>
  );
};
