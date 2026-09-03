import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MessageSquare, ArrowUp } from 'lucide-react';
import type { Chapter } from '../../types/manhwa.types';
import { useReader } from '../../context/ReaderContext';

interface ReaderControlsProps {
  manhwaSlug: string;
  currentChapterNumber: number;
  allChapters: Chapter[];
  prevChapter: { id: string; number: number } | null;
  nextChapter: { id: string; number: number } | null;
  commentCount: number;
  isVisible: boolean;
}

export const ReaderControls: React.FC<ReaderControlsProps> = ({
  manhwaSlug,
  currentChapterNumber,
  allChapters,
  prevChapter,
  nextChapter,
  commentCount,
  isVisible
}) => {
  const navigate = useNavigate();
  const { lightsOff } = useReader();

  const handleSelectChapter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedNum = e.target.value;
    if (selectedNum) {
      navigate(`/read/${manhwaSlug}/${selectedNum}`);
    }
  };

  const scrollToComments = () => {
    const commentsEl = document.getElementById('chapter-comments-section');
    if (commentsEl) {
      commentsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      } ${
        lightsOff ? 'bg-black/95 border-t border-white/5' : 'bg-cinema-900/90 backdrop-blur-md border-t border-white/10'
      } py-2.5 px-3 sm:px-6`}
    >
      <div className="max-w-3xl mx-auto flex items-center justify-between gap-2">
        <button
          onClick={() => prevChapter && navigate(`/read/${manhwaSlug}/${prevChapter.number}`)}
          disabled={!prevChapter}
          className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-cinema-800 text-gray-200 hover:bg-purple-950/50 hover:text-white disabled:opacity-30 disabled:pointer-events-none border border-white/5 transition-all"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden xs:inline">Prev</span>
        </button>

        <div className="flex-1 max-w-[200px] sm:max-w-xs relative">
          <select
            value={currentChapterNumber}
            onChange={handleSelectChapter}
            aria-label="Pilih Chapter"
            className="w-full bg-cinema-800 text-white text-xs sm:text-sm font-medium py-2 px-3 pr-8 rounded-xl border border-white/10 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 appearance-none cursor-pointer text-center"
          >
            {allChapters.map(ch => (
              <option key={ch.id} value={ch.chapter_number} className="bg-cinema-900 text-gray-200">
                Chapter {ch.chapter_number} {ch.chapter_title ? `- ${ch.chapter_title}` : ''}
              </option>
            ))}
          </select>
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 text-[10px]">
            ▼
          </div>
        </div>

        <button
          onClick={() => nextChapter && navigate(`/read/${manhwaSlug}/${nextChapter.number}`)}
          disabled={!nextChapter}
          className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold bg-purple-600 text-white hover:bg-purple-500 disabled:opacity-30 disabled:pointer-events-none shadow-neon-violet transition-all"
        >
          <span className="hidden xs:inline">Next</span>
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1.5 pl-2 border-l border-white/10">
          <button
            onClick={scrollToComments}
            title="Komentar Chapter Ini"
            className="flex items-center gap-1 p-2 rounded-xl bg-cinema-800 hover:bg-purple-950/40 text-gray-300 hover:text-purple-300 border border-white/5 transition-colors relative"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="text-[10px] font-mono font-bold bg-purple-600/80 text-white px-1.5 py-0.2 rounded-full">
              {commentCount}
            </span>
          </button>

          <button
            onClick={scrollToTop}
            title="Kembali ke atas"
            className="p-2 rounded-xl bg-cinema-800 hover:bg-cinema-750 text-gray-300 hover:text-white border border-white/5 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
