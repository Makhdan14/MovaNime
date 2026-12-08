import { useState, useEffect, useCallback } from 'react';
import type { ChapterComment } from '../types/manhwa.types';
import { INITIAL_CHAPTER_COMMENTS } from '../lib/mockData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';

const isUuid = (val: string): boolean =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(val);

export const useComments = (chapterId: string) => {
  const [comments, setComments] = useState<ChapterComment[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const { user } = useAuth();

  const fetchComments = useCallback(async () => {
    if (!chapterId) {
      setComments([]);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    if (isSupabaseConfigured() && isUuid(chapterId)) {
      try {
        const { data, error } = await (supabase.from('comments') as any)
          .select(`
            id,
            chapter_id,
            user_id,
            content,
            created_at,
            profiles (
              full_name,
              avatar_url,
              role
            )
          `)
          .eq('chapter_id', chapterId)
          .order('created_at', { ascending: false });

        if (error) throw error;

        if (data) {
          const mapped: ChapterComment[] = data.map((item: any) => ({
            id: item.id,
            chapter_id: item.chapter_id,
            user_id: item.user_id,
            content: item.content,
            created_at: item.created_at,
            user: {
              full_name: item.profiles?.full_name || 'Pembaca',
              avatar_url: item.profiles?.avatar_url || `https://api.dicebear.com/7.x/bottts/svg?seed=${item.user_id}`,
              role: item.profiles?.role || 'user'
            }
          }));
          setComments(mapped);
          setIsLoading(false);
          return;
        }
      } catch (err) {
        console.warn('Supabase comment fetch error, falling back to local isolated store:', err);
      }
    }

    const localStoreKey = `movanime_comments_${chapterId}`;
    const savedLocal = localStorage.getItem(localStoreKey);
    
    if (savedLocal) {
      try {
        setComments(JSON.parse(savedLocal));
      } catch {
        setComments(INITIAL_CHAPTER_COMMENTS[chapterId] || []);
      }
    } else {
      setComments(INITIAL_CHAPTER_COMMENTS[chapterId] || []);
    }

    setIsLoading(false);
  }, [chapterId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const addComment = async (content: string): Promise<boolean> => {
    if (!content.trim() || !chapterId) return false;
    if (!user) return false;

    setIsSubmitting(true);

    try {
      if (isSupabaseConfigured() && isUuid(user.id) && isUuid(chapterId)) {
        const { data, error } = await (supabase.from('comments') as any)
          .insert({
            chapter_id: chapterId,
            user_id: user.id,
            content: content.trim()
          })
          .select()
          .single();

        if (error) throw error;

        if (data) {
          const newComment: ChapterComment = {
            id: data.id,
            chapter_id: data.chapter_id,
            user_id: data.user_id,
            content: data.content,
            created_at: data.created_at,
            user: {
              full_name: user.full_name,
              avatar_url: user.avatar_url,
              role: user.role
            }
          };
          setComments(prev => [newComment, ...prev]);
          return true;
        }
      } else {
        const newComment: ChapterComment = {
          id: 'cm-local-' + Date.now(),
          chapter_id: chapterId,
          user_id: user.id,
          content: content.trim(),
          created_at: new Date().toISOString(),
          user: {
            full_name: user.full_name,
            avatar_url: user.avatar_url,
            role: user.role
          }
        };

        const updated = [newComment, ...comments];
        setComments(updated);
        localStorage.setItem(`movanime_comments_${chapterId}`, JSON.stringify(updated));
        return true;
      }
    } catch (err) {
      console.error('Failed to post comment:', err);
      return false;
    } finally {
      setIsSubmitting(false);
    }

    return false;
  };

  const deleteComment = async (commentId: string): Promise<boolean> => {
    if (!user) return false;

    try {
      if (isSupabaseConfigured() && isUuid(user.id) && isUuid(commentId)) {
        const { error } = await (supabase.from('comments') as any)
          .delete()
          .eq('id', commentId);

        if (error) throw error;
      }

      const filtered = comments.filter(c => c.id !== commentId);
      setComments(filtered);
      localStorage.setItem(`movanime_comments_${chapterId}`, JSON.stringify(filtered));
      return true;
    } catch (err) {
      console.error('Delete comment error:', err);
      return false;
    }
  };

  return {
    comments,
    isLoading,
    isSubmitting,
    addComment,
    deleteComment,
    refetch: fetchComments
  };
};
