import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useManhwaDetail } from '../hooks/useManhwa';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import {
  Star,
  BookOpen,
  Bookmark,
  ArrowUpDown,
  Search,
  Eye,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export const ManhwaDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { manhwa, isLoading } = useManhwaDetail(slug || '');

  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [chapterSearch, setChapterSearch] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [isSynopsisExpanded, setIsSynopsisExpanded] = useState<boolean>(false);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-sm text-gray-400">Memuat detail manhwa...</p>
        </div>
      </div>
    );
  }

  if (!manhwa) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-2xl font-bold text-white mb-2">Manhwa Tidak Ditemukan</h2>
        <p className="text-sm text-gray-400 mb-6">Serial komik yang Anda cari mungkin telah dipindahkan atau dihapus.</p>
        <Link to="/">
          <Button variant="primary">Kembali ke Beranda</Button>
        </Link>
      </div>
    );
  }

  const chapters = manhwa.chapters || [];
  const firstChapter = chapters.length > 0 ? chapters[chapters.length - 1] : null;
  const latestChapter = chapters.length > 0 ? chapters[0] : null;

  const filteredChapters = chapters
    .filter(ch => {
      const q = chapterSearch.toLowerCase();
      return (
        ch.chapter_number.toString().includes(q) ||
        (ch.chapter_title && ch.chapter_title.toLowerCase().includes(q))
      );
    })
    .sort((a, b) => {
      return sortOrder === 'desc'
        ? b.chapter_number - a.chapter_number
        : a.chapter_number - b.chapter_number;
    });

  return (
    <div className="min-h-screen pb-20">
      <div className="relative w-full h-[280px] sm:h-[380px] lg:h-[450px] overflow-hidden">
        <img
          src={manhwa.banner_image || manhwa.cover_image}
          alt={manhwa.title}
          className="w-full h-full object-cover object-center filter brightness-[0.35] blur-[2px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/60 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-36 sm:-mt-52 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          <div className="md:col-span-4 lg:col-span-3 flex flex-col items-center md:items-start">
            <div className="w-52 sm:w-64 md:w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-2 border-purple-500/30 glow-violet-md bg-cinema-900">
              <img
                src={manhwa.cover_image}
                alt={manhwa.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="w-full mt-4 space-y-2">
              {latestChapter && (
                <Link to={`/read/${manhwa.slug}/${latestChapter.chapter_number}`} className="w-full block">
                  <Button variant="primary" size="md" className="w-full shadow-neon-violet">
                    <BookOpen className="w-4 h-4" />
                    Baca Ch. {latestChapter.chapter_number}
                  </Button>
                </Link>
              )}

              {firstChapter && firstChapter.chapter_number !== latestChapter?.chapter_number && (
                <Link to={`/read/${manhwa.slug}/${firstChapter.chapter_number}`} className="w-full block">
                  <Button variant="secondary" size="md" className="w-full">
                    Mulai dari Ch. {firstChapter.chapter_number}
                  </Button>
                </Link>
              )}

              <Button
                variant="outline"
                size="md"
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`w-full ${isBookmarked ? 'bg-purple-900/60 border-purple-400 text-purple-200' : ''}`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-purple-400 text-purple-400' : ''}`} />
                {isBookmarked ? 'Tersimpan di Bookmark' : 'Simpan Bookmark'}
              </Button>
            </div>
          </div>

          <div className="md:col-span-8 lg:col-span-9 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="violet" size="md">{manhwa.type}</Badge>
                <Badge variant="green" size="md">{manhwa.status}</Badge>
                <div className="flex items-center gap-1 bg-cinema-850 px-2.5 py-1 rounded-full border border-amber-500/30 text-amber-300 text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{manhwa.rating.toFixed(2)} / 10</span>
                </div>
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {manhwa.title}
              </h1>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 px-4 rounded-xl bg-cinema-850/80 border border-white/5 text-xs">
                <div className="space-y-0.5">
                  <span className="text-gray-500 text-[10px] uppercase">Author</span>
                  <p className="font-semibold text-gray-200 truncate">{manhwa.author || 'Unknown'}</p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-gray-500 text-[10px] uppercase">Artist</span>
                  <p className="font-semibold text-gray-200 truncate">{manhwa.artist || 'Unknown'}</p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-gray-500 text-[10px] uppercase">Total Chapters</span>
                  <p className="font-semibold text-purple-400">{chapters.length} Rilis</p>
                </div>
                <div className="space-y-0.5">
                  <span className="text-gray-500 text-[10px] uppercase">Total Pembaca</span>
                  <p className="font-semibold text-gray-200">{(manhwa.views_count / 1000).toFixed(0)}k Views</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {manhwa.genres.map(g => (
                  <span
                    key={g}
                    className="text-xs font-medium text-purple-300 bg-purple-950/40 border border-purple-500/30 px-3 py-1 rounded-lg"
                  >
                    {g}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-cinema-850/60 border border-white/5 space-y-2">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Sinopsis Cerita</h3>
              <p className={`text-xs sm:text-sm text-gray-300 leading-relaxed ${isSynopsisExpanded ? '' : 'line-clamp-3 sm:line-clamp-4'}`}>
                {manhwa.synopsis}
              </p>
              {manhwa.synopsis.length > 200 && (
                <button
                  onClick={() => setIsSynopsisExpanded(!isSynopsisExpanded)}
                  className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300 font-semibold pt-1"
                >
                  {isSynopsisExpanded ? (
                    <>Sembunyikan <ChevronUp className="w-3.5 h-3.5" /></>
                  ) : (
                    <>Baca Selengkapnya <ChevronDown className="w-3.5 h-3.5" /></>
                  )}
                </button>
              )}
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-5 bg-purple-500 rounded-full" />
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    Daftar Chapter ({filteredChapters.length})
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Cari no. chapter..."
                      value={chapterSearch}
                      onChange={(e) => setChapterSearch(e.target.value)}
                      className="w-36 sm:w-44 bg-cinema-850 text-xs text-gray-200 placeholder-gray-500 pl-8 pr-3 py-1.5 rounded-lg border border-white/10 focus:outline-none focus:border-purple-500"
                    />
                    <Search className="w-3.5 h-3.5 text-gray-500 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  </div>

                  <button
                    onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
                    className="flex items-center gap-1 text-xs text-gray-300 bg-cinema-850 hover:bg-cinema-800 px-3 py-1.5 rounded-lg border border-white/10 transition-colors"
                  >
                    <ArrowUpDown className="w-3.5 h-3.5 text-purple-400" />
                    <span>{sortOrder === 'desc' ? 'Terbaru' : 'Awal'}</span>
                  </button>
                </div>
              </div>

              <div className="divide-y divide-white/5 max-h-[500px] overflow-y-auto pr-1">
                {filteredChapters.length === 0 ? (
                  <div className="py-8 text-center text-xs text-gray-500">
                    Tidak ada chapter yang cocok dengan pencarian Anda.
                  </div>
                ) : (
                  filteredChapters.map((ch) => (
                    <Link
                      key={ch.id}
                      to={`/read/${manhwa.slug}/${ch.chapter_number}`}
                      className="group flex items-center justify-between py-3.5 px-3 rounded-xl hover:bg-cinema-850/80 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-cinema-800 group-hover:bg-purple-600/30 group-hover:border-purple-500/50 border border-white/5 flex items-center justify-center text-xs font-mono font-bold text-gray-300 group-hover:text-purple-300 transition-colors">
                          {ch.chapter_number}
                        </div>
                        <div>
                          <p className="text-xs sm:text-sm font-semibold text-gray-200 group-hover:text-purple-400 transition-colors">
                            Chapter {ch.chapter_number} {ch.chapter_title ? `— ${ch.chapter_title}` : ''}
                          </p>
                          <span className="text-[10px] text-gray-500">
                            {new Date(ch.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-gray-500">
                          <Eye className="w-3 h-3" />
                          {ch.views_count.toLocaleString()}
                        </span>
                        <span className="text-xs font-semibold text-purple-400 group-hover:translate-x-1 transition-transform">
                          Baca →
                        </span>
                      </div>
                    </Link>
                  ))
                )}
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
