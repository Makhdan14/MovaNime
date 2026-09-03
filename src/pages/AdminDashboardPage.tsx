import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useManhwaList } from '../hooks/useManhwa';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import {
  ShieldCheck,
  PlusCircle,
  Upload,
  BookPlus,
  Layers,
  CheckCircle,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ManhwaItem } from '../types/manhwa.types';

export const AdminDashboardPage: React.FC = () => {
  const { isAdmin, loginDemoUser } = useAuth();
  const { manhwas } = useManhwaList();

  const [activeTab, setActiveTab] = useState<'create-manhwa' | 'upload-chapter' | 'catalog'>('create-manhwa');
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Form State: New Manhwa
  const [newTitle, setNewTitle] = useState('');
  const [newSlug, setNewSlug] = useState('');
  const [newSynopsis, setNewSynopsis] = useState('');
  const [newCover, setNewCover] = useState('');
  const [newBanner, setNewBanner] = useState('');
  const [newType, setNewType] = useState<'Manhwa' | 'Manhua' | 'Manga'>('Manhwa');
  const [newStatus, setNewStatus] = useState<'Ongoing' | 'Completed' | 'Hiatus'>('Ongoing');
  const [newGenres, setNewGenres] = useState('Action, Fantasy, System');
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating] = useState('9.8');

  // Form State: New Chapter & Panels
  const [selectedManhwaId, setSelectedManhwaId] = useState<string>(manhwas[0]?.id || '');
  const [chapterNumber, setChapterNumber] = useState<string>('1');
  const [chapterTitle, setChapterTitle] = useState<string>('');
  const [panelUrlsText, setPanelUrlsText] = useState<string>(
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&auto=format&fit=crop&q=85\nhttps://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=900&auto=format&fit=crop&q=85\nhttps://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900&auto=format&fit=crop&q=85'
  );
  const [selectedFiles, setSelectedFiles] = useState<FileList | null>(null);

  if (!isAdmin) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-16 h-16 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-rose-400 flex items-center justify-center mb-4">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Akses Terbatas: Hanya Administrator</h2>
        <p className="text-sm text-gray-400 max-w-md mb-6">
          Halaman ini khusus untuk administrator MovaNime untuk mengunggah komik dan chapter baru.
        </p>
        <div className="flex gap-3">
          <Button variant="primary" onClick={() => loginDemoUser('admin')}>
            Masuk sebagai Demo Admin
          </Button>
          <Link to="/login">
            <Button variant="secondary">Halaman Login</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setNewTitle(val);
    setNewSlug(
      val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '')
    );
  };

  const handleCreateManhwa = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMsg(null);

    const genresArray = newGenres.split(',').map(g => g.trim()).filter(Boolean);

    const manhwaPayload: ManhwaItem = {
      id: 'm-' + Date.now(),
      title: newTitle,
      slug: newSlug,
      synopsis: newSynopsis,
      cover_image: newCover || 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=700&auto=format&fit=crop&q=80',
      banner_image: newBanner || newCover || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
      type: newType,
      status: newStatus,
      rating: parseFloat(newRating) || 9.5,
      author: newAuthor || 'Unknown',
      artist: 'Studio',
      genres: genresArray,
      is_featured: false,
      views_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      latest_chapter: 0,
      chapters: []
    };

    try {
      if (isSupabaseConfigured()) {
        const { error } = await (supabase.from('manhwa') as any).insert({
          title: manhwaPayload.title,
          slug: manhwaPayload.slug,
          synopsis: manhwaPayload.synopsis,
          cover_image: manhwaPayload.cover_image,
          banner_image: manhwaPayload.banner_image,
          type: manhwaPayload.type,
          status: manhwaPayload.status,
          rating: manhwaPayload.rating,
          author: manhwaPayload.author,
          genres: manhwaPayload.genres
        });
        if (error) throw error;
      } else {
        const existing = localStorage.getItem('movanime_custom_manhwa');
        const list = existing ? JSON.parse(existing) : [];
        list.unshift(manhwaPayload);
        localStorage.setItem('movanime_custom_manhwa', JSON.stringify(list));
      }

      setStatusMsg({ type: 'success', text: `Manhwa "${newTitle}" berhasil ditambahkan!` });
      setNewTitle('');
      setNewSlug('');
      setNewSynopsis('');
      setNewCover('');
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err.message || 'Gagal menambahkan manhwa' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUploadChapter = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatusMsg(null);

    const chapterNum = parseFloat(chapterNumber);
    let finalPanelUrls: string[] = panelUrlsText
      .split('\n')
      .map(u => u.trim())
      .filter(Boolean);

    try {
      if (selectedFiles && selectedFiles.length > 0 && isSupabaseConfigured()) {
        const uploadedUrls: string[] = [];
        for (let i = 0; i < selectedFiles.length; i++) {
          const file = selectedFiles[i];
          const filePath = `panels/${selectedManhwaId}/ch_${chapterNum}_panel_${i + 1}_${Date.now()}.${file.name.split('.').pop()}`;
          
          const { error: uploadErr } = await supabase.storage
            .from('manhwa-media')
            .upload(filePath, file);

          if (uploadErr) throw uploadErr;

          const { data: publicUrlData } = supabase.storage
            .from('manhwa-media')
            .getPublicUrl(filePath);

          if (publicUrlData?.publicUrl) {
            uploadedUrls.push(publicUrlData.publicUrl);
          }
        }

        if (uploadedUrls.length > 0) {
          finalPanelUrls = uploadedUrls;
        }
      }

      if (isSupabaseConfigured()) {
        const { data: chData, error: chErr } = await (supabase.from('chapters') as any)
          .insert({
            manhwa_id: selectedManhwaId,
            chapter_number: chapterNum,
            chapter_title: chapterTitle || `Chapter ${chapterNum}`
          })
          .select()
          .single();

        if (chErr) throw chErr;

        if (chData && finalPanelUrls.length > 0) {
          const panelsPayload = finalPanelUrls.map((url, idx) => ({
            chapter_id: chData.id,
            image_url: url,
            panel_order: idx + 1
          }));

          const { error: panelErr } = await (supabase.from('chapter_panels') as any)
            .insert(panelsPayload);

          if (panelErr) throw panelErr;
        }
      } else {
        const existing = localStorage.getItem('movanime_custom_manhwa');
        const list: ManhwaItem[] = existing ? JSON.parse(existing) : [];
        const target = list.find(m => m.id === selectedManhwaId);
        if (target) {
          const newCh = {
            id: 'c-loc-' + Date.now(),
            manhwa_id: selectedManhwaId,
            chapter_number: chapterNum,
            chapter_title: chapterTitle,
            views_count: 0,
            created_at: new Date().toISOString(),
            panels: finalPanelUrls.map((url, idx) => ({
              id: 'p-loc-' + idx,
              chapter_id: 'c-loc-' + Date.now(),
              panel_order: idx + 1,
              image_url: url
            }))
          };
          target.chapters = [newCh, ...(target.chapters || [])];
          target.latest_chapter = chapterNum;
          localStorage.setItem('movanime_custom_manhwa', JSON.stringify(list));
        }
      }

      setStatusMsg({
        type: 'success',
        text: `Chapter ${chapterNum} dengan ${finalPanelUrls.length} panel gambar berhasil disimpan!`
      });
      setChapterNumber((chapterNum + 1).toString());
      setChapterTitle('');
      setSelectedFiles(null);
    } catch (err: any) {
      setStatusMsg({ type: 'error', text: err.message || 'Gagal menyimpan chapter' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-cinema-900 border border-purple-500/20 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center text-purple-400">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold text-white">MovaNime Admin Dashboard</h1>
              <Badge variant="violet">Admin Access</Badge>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              Kelola serial manhwa, publikasikan chapter baru, dan upload panel ke Supabase Storage.
            </p>
          </div>
        </div>

        <div className="text-xs text-gray-400 bg-cinema-850 px-3 py-2 rounded-xl border border-white/5 font-mono">
          Status Database: <span className={isSupabaseConfigured() ? 'text-emerald-400' : 'text-amber-400'}>
            {isSupabaseConfigured() ? 'Supabase Live' : 'Demo Local Storage'}
          </span>
        </div>
      </div>

      <div className="flex gap-2 border-b border-white/10 pb-2">
        <button
          onClick={() => { setActiveTab('create-manhwa'); setStatusMsg(null); }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'create-manhwa'
              ? 'bg-purple-600 text-white shadow-neon-violet'
              : 'text-gray-400 hover:text-white bg-cinema-900'
          }`}
        >
          <BookPlus className="w-4 h-4" />
          Tambah Manhwa Baru
        </button>

        <button
          onClick={() => { setActiveTab('upload-chapter'); setStatusMsg(null); }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'upload-chapter'
              ? 'bg-purple-600 text-white shadow-neon-violet'
              : 'text-gray-400 hover:text-white bg-cinema-900'
          }`}
        >
          <Upload className="w-4 h-4" />
          Upload Chapter & Panel
        </button>

        <button
          onClick={() => { setActiveTab('catalog'); setStatusMsg(null); }}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'catalog'
              ? 'bg-purple-600 text-white shadow-neon-violet'
              : 'text-gray-400 hover:text-white bg-cinema-900'
          }`}
        >
          <Layers className="w-4 h-4" />
          Katalog Manhwa ({manhwas.length})
        </button>
      </div>

      {statusMsg && (
        <div
          className={`p-4 rounded-xl text-xs flex items-center gap-2.5 border ${
            statusMsg.type === 'success'
              ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/60 border-rose-500/40 text-rose-300'
          }`}
        >
          {statusMsg.type === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          <span>{statusMsg.text}</span>
        </div>
      )}

      {activeTab === 'create-manhwa' && (
        <form onSubmit={handleCreateManhwa} className="bg-cinema-900 border border-white/10 rounded-2xl p-6 space-y-5">
          <h2 className="text-base font-bold text-white border-b border-white/5 pb-3">
            Informasi Manhwa Baru
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Judul Serial</label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={handleTitleChange}
                placeholder="Contoh: The Boxer, Lookism, Solo Leveling"
                className="w-full bg-cinema-850 text-sm text-gray-200 p-2.5 rounded-xl border border-white/10 focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Slug URL (Otomatis)</label>
              <input
                type="text"
                required
                value={newSlug}
                onChange={(e) => setNewSlug(e.target.value)}
                placeholder="the-boxer"
                className="w-full bg-cinema-850 text-sm text-gray-400 p-2.5 rounded-xl border border-white/10 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">URL Cover Image (3:4)</label>
              <input
                type="url"
                required
                value={newCover}
                onChange={(e) => setNewCover(e.target.value)}
                placeholder="https://images.unsplash.com/... atau URL Supabase Storage"
                className="w-full bg-cinema-850 text-sm text-gray-200 p-2.5 rounded-xl border border-white/10"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">URL Banner Header (Opsional)</label>
              <input
                type="url"
                value={newBanner}
                onChange={(e) => setNewBanner(e.target.value)}
                placeholder="https://images.unsplash.com/..."
                className="w-full bg-cinema-850 text-sm text-gray-200 p-2.5 rounded-xl border border-white/10"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Tipe Komik</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as any)}
                className="w-full bg-cinema-850 text-sm text-gray-200 p-2.5 rounded-xl border border-white/10"
              >
                <option value="Manhwa">Manhwa (Korea)</option>
                <option value="Manhua">Manhua (China)</option>
                <option value="Manga">Manga (Jepang)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Status Rilis</label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value as any)}
                className="w-full bg-cinema-850 text-sm text-gray-200 p-2.5 rounded-xl border border-white/10"
              >
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
                <option value="Hiatus">Hiatus</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Genre (Pisahkan Koma)</label>
              <input
                type="text"
                value={newGenres}
                onChange={(e) => setNewGenres(e.target.value)}
                placeholder="Action, Fantasy, Murim, Isekai"
                className="w-full bg-cinema-850 text-sm text-gray-200 p-2.5 rounded-xl border border-white/10"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Author / Penulis</label>
              <input
                type="text"
                value={newAuthor}
                onChange={(e) => setNewAuthor(e.target.value)}
                placeholder="Nama Pengarang"
                className="w-full bg-cinema-850 text-sm text-gray-200 p-2.5 rounded-xl border border-white/10"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">Sinopsis Lengkap</label>
            <textarea
              rows={4}
              required
              value={newSynopsis}
              onChange={(e) => setNewSynopsis(e.target.value)}
              placeholder="Ceritakan latar belakang cerita manhwa..."
              className="w-full bg-cinema-850 text-sm text-gray-200 p-2.5 rounded-xl border border-white/10"
            />
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" variant="primary" size="md" isLoading={isSubmitting}>
              <PlusCircle className="w-4 h-4" />
              Simpan Manhwa
            </Button>
          </div>
        </form>
      )}

      {activeTab === 'upload-chapter' && (
        <form onSubmit={handleUploadChapter} className="bg-cinema-900 border border-white/10 rounded-2xl p-6 space-y-5">
          <h2 className="text-base font-bold text-white border-b border-white/5 pb-3">
            Unggah Chapter & Panel Gambar
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Pilih Serial Manhwa</label>
              <select
                value={selectedManhwaId}
                onChange={(e) => setSelectedManhwaId(e.target.value)}
                className="w-full bg-cinema-850 text-sm text-gray-200 p-2.5 rounded-xl border border-white/10"
              >
                {manhwas.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Nomor Chapter</label>
              <input
                type="number"
                step="0.1"
                required
                value={chapterNumber}
                onChange={(e) => setChapterNumber(e.target.value)}
                className="w-full bg-cinema-850 text-sm text-gray-200 p-2.5 rounded-xl border border-white/10"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Judul Chapter (Opsional)</label>
              <input
                type="text"
                value={chapterTitle}
                onChange={(e) => setChapterTitle(e.target.value)}
                placeholder="Contoh: The First Dungeon Raid"
                className="w-full bg-cinema-850 text-sm text-gray-200 p-2.5 rounded-xl border border-white/10"
              />
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <label className="block text-xs font-semibold text-gray-300">
              Metode 1: Upload File Gambar ke Supabase Storage (Bucket: 'manhwa-media')
            </label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => setSelectedFiles(e.target.files)}
              className="block w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-purple-950 file:text-purple-300 hover:file:bg-purple-900 cursor-pointer bg-cinema-850 p-2 rounded-xl border border-white/10"
            />
            {selectedFiles && (
              <p className="text-xs text-purple-400 font-mono">
                {selectedFiles.length} file gambar siap diunggah berurutan.
              </p>
            )}
          </div>

          <div className="space-y-1 pt-2">
            <label className="block text-xs font-semibold text-gray-300">
              Metode 2: Masukkan URL Panel Langsung (Satu URL per baris)
            </label>
            <p className="text-[11px] text-gray-500">
              Gambar akan disusun secara vertikal (vertical scroll) dari baris teratas ke baris terbawah.
            </p>
            <textarea
              rows={5}
              value={panelUrlsText}
              onChange={(e) => setPanelUrlsText(e.target.value)}
              placeholder="https://example.com/panel_1.jpg&#10;https://example.com/panel_2.jpg"
              className="w-full bg-cinema-850 text-xs font-mono text-gray-200 p-2.5 rounded-xl border border-white/10"
            />
          </div>

          <div className="flex justify-end pt-2">
            <Button type="submit" variant="primary" size="md" isLoading={isSubmitting}>
              <Upload className="w-4 h-4" />
              Simpan & Publikasikan Chapter
            </Button>
          </div>
        </form>
      )}

      {activeTab === 'catalog' && (
        <div className="bg-cinema-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-4 border-b border-white/5 flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Daftar Serial Manhwa</h2>
            <span className="text-xs text-gray-400">{manhwas.length} Serial Aktif</span>
          </div>

          <div className="divide-y divide-white/5">
            {manhwas.map(m => (
              <div key={m.id} className="p-4 flex items-center justify-between gap-4 hover:bg-cinema-850/50">
                <div className="flex items-center gap-3">
                  <img src={m.cover_image} alt={m.title} className="w-12 h-16 rounded-lg object-cover" />
                  <div>
                    <h3 className="text-sm font-bold text-white">{m.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="violet">{m.type}</Badge>
                      <Badge variant="green">{m.status}</Badge>
                      <span className="text-xs text-purple-400 font-mono">
                        Latest: Ch. {m.latest_chapter || 1}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Link to={`/manhwa/${m.slug}`}>
                    <Button variant="secondary" size="sm">
                      <ExternalLink className="w-3.5 h-3.5" />
                      Detail
                    </Button>
                  </Link>
                  <Link to={`/read/${m.slug}/${m.latest_chapter || 1}`}>
                    <Button variant="primary" size="sm">
                      Baca
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
