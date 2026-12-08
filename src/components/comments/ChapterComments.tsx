import React, { useState } from 'react';
import { MessageSquare, Send, Trash2, ShieldCheck, User } from 'lucide-react';
import { useComments } from '../../hooks/useComments';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/Button';

interface ChapterCommentsProps {
  chapterId: string;
  chapterNumber: number;
  onOpenAuth?: () => void;
}

export const ChapterComments: React.FC<ChapterCommentsProps> = ({
  chapterId,
  chapterNumber,
  onOpenAuth
}) => {
  const { comments, isLoading, isSubmitting, addComment, deleteComment } = useComments(chapterId);
  const { user, isAdmin, signInWithGoogle, loginDemoUser } = useAuth();
  const [inputText, setInputText] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setErrorMsg(null);
    const success = await addComment(inputText.trim());
    if (success) {
      setInputText('');
    } else {
      setErrorMsg('Gagal mengirim komentar. Pastikan Anda telah masuk.');
    }
  };

  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return 'Baru saja';
    }
  };

  return (
    <section id="chapter-comments-section" className="w-full max-w-2xl mx-auto px-4 py-10">
      <div className="bg-cinema-900 border border-white/10 rounded-2xl p-4 sm:p-6 shadow-2xl">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-400">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                Diskusi Chapter {chapterNumber}
              </h3>
              <p className="text-[11px] text-gray-400">
                Komentar khusus terisolasi untuk Chapter {chapterNumber}
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-semibold text-purple-300 bg-purple-950/60 px-2.5 py-1 rounded-full border border-purple-500/30">
            {comments.length} Komentar
          </span>
        </div>

        {/* Form Input Komentar */}
        {user ? (
          <form onSubmit={handleSubmit} className="mb-8 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={user.avatar_url}
                alt={user.full_name}
                className="w-8 h-8 rounded-full ring-2 ring-purple-500/40 object-cover"
              />
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-gray-200">{user.full_name}</span>
                {user.role === 'admin' && (
                  <span className="text-[9px] uppercase font-bold bg-purple-600 text-white px-1.5 py-0.5 rounded">
                    Admin
                  </span>
                )}
              </div>
            </div>

            <div className="relative">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Tulis tanggapan Anda tentang kejadian di Chapter ${chapterNumber}... (Tanpa spoiler kasar ya!)`}
                rows={3}
                className="w-full bg-cinema-850 text-sm text-gray-100 placeholder-gray-500 p-3 rounded-xl border border-white/10 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-400">{errorMsg}</p>
            )}

            <div className="flex justify-end">
              <Button
                type="submit"
                variant="primary"
                size="sm"
                isLoading={isSubmitting}
                disabled={!inputText.trim()}
              >
                <Send className="w-3.5 h-3.5" />
                Kirim Komentar
              </Button>
            </div>
          </form>
        ) : (
          /* Login Prompt for commenting */
          <div className="mb-8 p-4 rounded-xl bg-cinema-850/90 border border-purple-500/20 text-center space-y-3">
            <p className="text-xs text-gray-300">
              Ingin ikut berdiskusi tentang Chapter {chapterNumber}? Masuk untuk memberikan komentar.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button
                variant="primary"
                size="sm"
                onClick={onOpenAuth ? onOpenAuth : signInWithGoogle}
              >
                <User className="w-3.5 h-3.5" />
                {onOpenAuth ? 'Masuk / Daftar Member' : 'Masuk dengan Google'}
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => loginDemoUser('user')}
              >
                Login Instan Demo (Tamu)
              </Button>
            </div>
          </div>
        )}

        {/* Comment List */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="py-8 text-center text-xs text-gray-500">
              Memuat komentar Chapter {chapterNumber}...
            </div>
          ) : comments.length === 0 ? (
            <div className="py-8 text-center text-gray-500 bg-cinema-850/50 rounded-xl border border-white/5">
              <MessageSquare className="w-8 h-8 mx-auto text-gray-600 mb-2" />
              <p className="text-xs text-gray-400">Belum ada komentar di Chapter {chapterNumber}.</p>
              <p className="text-[11px] text-gray-500 mt-0.5">Jadilah orang pertama yang meninggalkan jejak!</p>
            </div>
          ) : (
            comments.map((comment) => {
              const isOwner = user?.id === comment.user_id;
              const canDelete = isOwner || isAdmin;

              return (
                <div
                  key={comment.id}
                  className="p-3.5 sm:p-4 rounded-xl bg-cinema-850/80 border border-white/5 hover:border-purple-500/20 transition-colors flex gap-3 group"
                >
                  <img
                    src={comment.user.avatar_url}
                    alt={comment.user.full_name}
                    className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover ring-1 ring-white/10 flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs sm:text-sm font-semibold text-gray-200">
                          {comment.user.full_name}
                        </span>

                        {comment.user.role === 'admin' && (
                          <span className="inline-flex items-center gap-0.5 text-[9px] uppercase font-bold bg-purple-950 text-purple-300 border border-purple-500/40 px-1.5 py-0.2 rounded">
                            <ShieldCheck className="w-2.5 h-2.5 text-purple-400" />
                            Admin
                          </span>
                        )}

                        <span className="text-[10px] text-gray-500">
                          • {formatDate(comment.created_at)}
                        </span>
                      </div>

                      {canDelete && (
                        <button
                          onClick={() => deleteComment(comment.id)}
                          title="Hapus komentar"
                          className="text-gray-500 hover:text-rose-400 p-1 rounded transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed whitespace-pre-wrap break-words">
                      {comment.content}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>

      </div>
    </section>
  );
};
