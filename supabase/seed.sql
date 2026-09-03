-- ==============================================================================
-- MOVANIME: SEED MOCK DATA SCRIPT
-- ==============================================================================

-- 1. Insert Sample Manhwas
INSERT INTO public.manhwa (id, title, slug, synopsis, cover_image, banner_image, type, status, rating, author, artist, genres, is_featured, views_count)
VALUES 
(
    'a0000000-0000-0000-0000-000000000001',
    'Solo Leveling: Ragnarok',
    'solo-leveling-ragnarok',
    'Bumi kembali menghadapi kepunahan ketika makhluk antar-dimensi dari celah langit mulai berjatuhan. Sung Suho, putra dari Sung Jinwoo sang Shadow Monarch, harus membangkitkan kekuatan bayangan yang tertidur di dalam darahnya untuk memimpin legiun bayangan baru.',
    'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
    'Manhwa',
    'Ongoing',
    9.88,
    'Daul',
    'Redice Studio',
    ARRAY['Action', 'Fantasy', 'System', 'Supernatural'],
    true,
    1450200
),
(
    'a0000000-0000-0000-0000-000000000002',
    'Omniscient Reader''s Viewpoint',
    'omniscient-readers-viewpoint',
    'Hanya Kim Dokja yang tahu bagaimana kisah dunia ini akan berakhir. Ketika dunia nyata tiba-tiba bertransformasi persis seperti web novel apokaliptik yang dia baca selama lebih dari 10 tahun, pengetahuannya menjadi kunci bertahan hidup.',
    'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop&q=80',
    'Manhwa',
    'Ongoing',
    9.94,
    'Sing Shong',
    'Sleepy-C',
    ARRAY['Action', 'Apocalypse', 'Psychological', 'Fantasy'],
    true,
    2150000
),
(
    'a0000000-0000-0000-0000-000000000003',
    'The Beginning After The End',
    'the-beginning-after-the-end',
    'Raja Grey memiliki kekuatan dan kemakmuran tak tertandingi di dunia bela diri, namun kesepian yang mendalam. Terlahir kembali di dunia baru yang penuh sihir dan monster berbahaya, dia bersumpah untuk memperbaiki kesalahan masa lalunya.',
    'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1600&auto=format&fit=crop&q=80',
    'Manhwa',
    'Ongoing',
    9.75,
    'TurtleMe',
    'Fuyuki23',
    ARRAY['Action', 'Isekai', 'Magic', 'Adventure'],
    true,
    980400
),
(
    'a0000000-0000-0000-0000-000000000004',
    'Return of the Mount Hua Sect',
    'return-of-the-mount-hua-sect',
    'Chung Myung, Pendekar Pedang Bunga Plum ke-13 yang legendaris, mengorbankan nyawanya mengalahkan Iblis Surgawi Chun Ma. Seratus tahun kemudian, dia terbangun di tubuh seorang anak pengemis dan menemukan sektenya yang agung telah hancur.',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80',
    'Manhwa',
    'Ongoing',
    9.82,
    'Biga',
    'LICO',
    ARRAY['Murim', 'Comedy', 'Reincarnation', 'Action'],
    false,
    870300
)
ON CONFLICT (slug) DO NOTHING;

-- 2. Insert Sample Chapters
INSERT INTO public.chapters (id, manhwa_id, chapter_number, chapter_title, views_count)
VALUES
('c0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 1, 'Prologue - The Shadow Monarch Legacy', 24100),
('c0000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000001', 2, 'Awakening of Suho', 19800),
('c0000000-0000-0000-0000-000000000003', 'a0000000-0000-0000-0000-000000000001', 3, 'First Dungeon Raid', 15400)
ON CONFLICT (manhwa_id, chapter_number) DO NOTHING;

-- 3. Insert Sample Panels for Chapter 1
INSERT INTO public.chapter_panels (chapter_id, image_url, panel_order)
VALUES
('c0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1000&auto=format&fit=crop&q=85', 1),
('c0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1000&auto=format&fit=crop&q=85', 2),
('c0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1563089145-599997674d42?w=1000&auto=format&fit=crop&q=85', 3)
ON CONFLICT (chapter_id, panel_order) DO NOTHING;
