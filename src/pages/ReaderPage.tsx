import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useChapter } from '../hooks/useChapter';
import { ReaderHeader } from '../components/reader/ReaderHeader';
import { ReaderControls } from '../components/reader/ReaderControls';
import { ReaderView } from '../components/reader/ReaderView';
import { ChapterComments } from '../components/comments/ChapterComments';
import { AuthModal } from '../components/auth/AuthModal';
import { Button } from '../components/ui/Button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReader } from '../context/ReaderContext';

export const ReaderPage: React.FC = () => {
  const { slug, chapterNum } = useParams<{ slug: string; chapterNum: string }>();
  const { chapter, manhwa, allChapters, prevChapter, nextChapter, isLoading } = useChapter(
    slug || '',
    chapterNum || '1'
  );
  const { lightsOff } = useReader();

  const [isUIBarsVisible, setIsUIBarsVisible] = useState<boolean>(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIsUIBarsVisible(true);
  }, [chapterNum, slug]);

  const toggleUI = () => {
    setIsUIBarsVisible(prev => !prev);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cinema-950 flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto shadow-neon-violet" />
          <p className="text-sm font-semibold text-gray-300">
            Menyiapkan Panel Chapter {chapterNum}...
          </p>
          <p className="text-xs text-gray-500">Mengoptimalkan gambar untuk layar HP Anda</p>
        </div>
      </div>
    );
  }

  if (!chapter || !manhwa) {
    return (
      <div className="min-h-screen bg-cinema-950 flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-xl font-bold text-white mb-2">Chapter Tidak Ditemukan</h2>
        <p className="text-xs text-gray-400 mb-6">Chapter yang Anda minta belum dirilis atau link tidak sesuai.</p>
        <Link to={`/manhwa/${slug}`}>
          <Button variant="primary" size="sm">Kembali ke Info Manhwa</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${lightsOff ? 'bg-black' : 'bg-cinema-950'} transition-colors duration-300`}>
      <ReaderHeader
        manhwaTitle={manhwa.title}
        manhwaSlug={manhwa.slug}
        chapterNumber={chapter.chapter_number}
        chapterTitle={chapter.chapter_title}
        isVisible={isUIBarsVisible}
      />

      <ReaderView
        panels={chapter.panels || []}
        onToggleUI={toggleUI}
      />

      <div className="w-full max-w-2xl mx-auto px-4 py-8">
        <div className="p-4 sm:p-6 rounded-2xl bg-cinema-900 border border-white/10 text-center space-y-4 shadow-xl">
          <h4 className="text-sm sm:text-base font-bold text-white">
            Anda telah selesai membaca Chapter {chapter.chapter_number}!
          </h4>
          <p className="text-xs text-gray-400">
            Lanjut ke petualangan berikutnya atau bagikan pendapat Anda di kolom diskusi di bawah.
          </p>

          <div className="flex items-center justify-center gap-3">
            {prevChapter && (
              <Link to={`/read/${manhwa.slug}/${prevChapter.number}`}>
                <Button variant="secondary" size="sm">
                  <ChevronLeft className="w-4 h-4" />
                  Ch. {prevChapter.number}
                </Button>
              </Link>
            )}

            {nextChapter ? (
              <Link to={`/read/${manhwa.slug}/${nextChapter.number}`}>
                <Button variant="primary" size="md" className="shadow-neon-violet">
                  Lanjut ke Chapter {nextChapter.number}
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
            ) : (
              <Button variant="outline" size="sm" disabled>
                Ini adalah chapter paling baru
              </Button>
            )}
          </div>
        </div>
      </div>

      <ChapterComments
        key={chapter.id}
        chapterId={chapter.id}
        chapterNumber={chapter.chapter_number}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />

      <ReaderControls
        manhwaSlug={manhwa.slug}
        currentChapterNumber={chapter.chapter_number}
        allChapters={allChapters}
        prevChapter={prevChapter}
        nextChapter={nextChapter}
        commentCount={0}
        isVisible={isUIBarsVisible}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </div>
  );
};
