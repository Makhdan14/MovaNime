import { useState, useEffect } from 'react';
import type { Chapter, ManhwaItem } from '../types/manhwa.types';
import { MOCK_MANHWAS } from '../lib/mockData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export const useChapter = (manhwaSlug: string, chapterNumOrId: string) => {
  const [chapter, setChapter] = useState<Chapter | null>(null);
  const [manhwa, setManhwa] = useState<ManhwaItem | null>(null);
  const [prevChapter, setPrevChapter] = useState<{ id: string; number: number } | null>(null);
  const [nextChapter, setNextChapter] = useState<{ id: string; number: number } | null>(null);
  const [allChapters, setAllChapters] = useState<Chapter[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadChapterData = async () => {
      setIsLoading(true);

      const customAdded = localStorage.getItem('movanime_custom_manhwa');
      let combined = MOCK_MANHWAS;
      if (customAdded) {
        try {
          combined = [...JSON.parse(customAdded), ...MOCK_MANHWAS];
        } catch {
          // ignore
        }
      }

      const targetManhwa = combined.find(m => m.slug === manhwaSlug || m.id === manhwaSlug);

      if (targetManhwa && targetManhwa.chapters && targetManhwa.chapters.length > 0) {
        setManhwa(targetManhwa);
        const sorted = [...targetManhwa.chapters].sort((a, b) => a.chapter_number - b.chapter_number);
        setAllChapters(sorted);

        const targetChNumber = parseFloat(chapterNumOrId);
        const currentIndex = sorted.findIndex(
          c => c.id === chapterNumOrId || c.chapter_number === targetChNumber
        );

        if (currentIndex !== -1) {
          const current = sorted[currentIndex];
          setChapter(current);

          const prev = currentIndex > 0 ? sorted[currentIndex - 1] : null;
          const next = currentIndex < sorted.length - 1 ? sorted[currentIndex + 1] : null;

          setPrevChapter(prev ? { id: prev.id, number: prev.chapter_number } : null);
          setNextChapter(next ? { id: next.id, number: next.chapter_number } : null);
          setIsLoading(false);
          return;
        }
      }

      if (isSupabaseConfigured()) {
        try {
          const { data: mData } = await (supabase.from('manhwa') as any)
            .select('*')
            .or(`slug.eq.${manhwaSlug},id.eq.${manhwaSlug}`)
            .single();

          if (mData) {
            setManhwa(mData);

            const { data: chList } = await (supabase.from('chapters') as any)
              .select('*')
              .eq('manhwa_id', mData.id)
              .order('chapter_number', { ascending: true });

            if (chList) {
              setAllChapters(chList);
              const targetChNumber = parseFloat(chapterNumOrId);
              const currIdx = chList.findIndex(
                (c: any) => c.id === chapterNumOrId || c.chapter_number === targetChNumber
              );

              if (currIdx !== -1) {
                const targetCh = chList[currIdx];

                const { data: panels } = await (supabase.from('chapter_panels') as any)
                  .select('*')
                  .eq('chapter_id', targetCh.id)
                  .order('panel_order', { ascending: true });

                setChapter({
                  ...targetCh,
                  panels: panels || []
                });

                const prev = currIdx > 0 ? chList[currIdx - 1] : null;
                const next = currIdx < chList.length - 1 ? chList[currIdx + 1] : null;

                setPrevChapter(prev ? { id: prev.id, number: prev.chapter_number } : null);
                setNextChapter(next ? { id: next.id, number: next.chapter_number } : null);
              }
            }
          }
        } catch (err) {
          console.error('Error fetching chapter:', err);
        }
      }

      setIsLoading(false);
    };

    if (manhwaSlug && chapterNumOrId) {
      loadChapterData();
    }
  }, [manhwaSlug, chapterNumOrId]);

  return { chapter, manhwa, allChapters, prevChapter, nextChapter, isLoading };
};
