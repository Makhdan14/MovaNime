import { useState, useEffect } from 'react';
import type { ManhwaItem } from '../types/manhwa.types';
import { MOCK_MANHWAS } from '../lib/mockData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export const useManhwaList = () => {
  const [manhwas, setManhwas] = useState<ManhwaItem[]>(MOCK_MANHWAS);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      const customAdded = localStorage.getItem('movanime_custom_manhwa');
      if (customAdded) {
        try {
          const parsed = JSON.parse(customAdded);
          setManhwas([...parsed, ...MOCK_MANHWAS]);
        } catch {
          setManhwas(MOCK_MANHWAS);
        }
      }
      return;
    }

    const fetchManhwa = async () => {
      setIsLoading(true);
      try {
        const { data, error: sbError } = await (supabase.from('manhwa') as any)
          .select(`
            *,
            chapters (
              id,
              chapter_number,
              chapter_title,
              created_at
            )
          `)
          .order('updated_at', { ascending: false });

        if (sbError) throw sbError;

        if (data && data.length > 0) {
          const formatted: ManhwaItem[] = data.map((item: any) => {
            const sortedCh = (item.chapters || []).sort(
              (a: { chapter_number: number }, b: { chapter_number: number }) => b.chapter_number - a.chapter_number
            );
            return {
              ...item,
              latest_chapter: sortedCh[0]?.chapter_number || 1,
              chapters: sortedCh
            };
          });
          setManhwas(formatted);
        }
      } catch (err: unknown) {
        console.warn('Supabase fetch failed, using fallback data:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setIsLoading(false);
      }
    };

    fetchManhwa();
  }, []);

  const featured = manhwas.filter(m => m.is_featured);

  return { manhwas, featured, isLoading, error };
};

export const useManhwaDetail = (slug: string) => {
  const [manhwa, setManhwa] = useState<ManhwaItem | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const loadDetail = async () => {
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

      const foundMock = combined.find(m => m.slug === slug || m.id === slug);

      if (!isSupabaseConfigured() || foundMock) {
        setManhwa(foundMock || null);
        setIsLoading(false);
        return;
      }

      try {
        const { data, error } = await (supabase.from('manhwa') as any)
          .select(`
            *,
            chapters (
              id,
              chapter_number,
              chapter_title,
              views_count,
              created_at
            )
          `)
          .or(`slug.eq.${slug},id.eq.${slug}`)
          .single();

        if (error) throw error;
        if (data) {
          const sortedCh = (data.chapters || []).sort(
            (a: { chapter_number: number }, b: { chapter_number: number }) => b.chapter_number - a.chapter_number
          );
          setManhwa({
            ...data,
            latest_chapter: sortedCh[0]?.chapter_number || 1,
            chapters: sortedCh
          });
        }
      } catch (err) {
        console.warn('Could not load manhwa detail:', err);
        setManhwa(foundMock || null);
      } finally {
        setIsLoading(false);
      }
    };

    if (slug) {
      loadDetail();
    }
  }, [slug]);

  return { manhwa, isLoading };
};
