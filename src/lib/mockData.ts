import type { ManhwaItem, ChapterComment } from '../types/manhwa.types';

export const MOCK_MANHWAS: ManhwaItem[] = [
  {
    id: 'm-001',
    title: 'Solo Leveling: Ragnarok',
    slug: 'solo-leveling-ragnarok',
    synopsis: 'Bumi kembali menghadapi kehancuran setelah gerbang dimensional tingkat dewa terbuka di berbagai penjuru dunia. Sung Suho, putra tunggal Sung Jinwoo sang Shadow Monarch, menjalani kehidupan manusia biasa sampai sistem misterius terbangun di dalam jiwanya. Kini dia harus membangkitkan prajurit bayangan baru untuk melindungi dunia.',
    cover_image: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=700&auto=format&fit=crop&q=80',
    banner_image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1600&auto=format&fit=crop&q=80',
    type: 'Manhwa',
    status: 'Ongoing',
    rating: 9.88,
    author: 'Daul',
    artist: 'Redice Studio',
    genres: ['Action', 'Fantasy', 'System', 'Supernatural'],
    is_featured: true,
    views_count: 1450200,
    created_at: '2025-01-10T10:00:00Z',
    updated_at: '2025-03-01T15:30:00Z',
    latest_chapter: 18,
    chapters: [
      {
        id: 'c-001-18',
        manhwa_id: 'm-001',
        chapter_number: 18,
        chapter_title: 'Awakening in the Abyss',
        views_count: 12450,
        created_at: '2025-03-01T15:30:00Z',
        panels: [
          { id: 'p-1', chapter_id: 'c-001-18', panel_order: 1, image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&auto=format&fit=crop&q=85' },
          { id: 'p-2', chapter_id: 'c-001-18', panel_order: 2, image_url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=900&auto=format&fit=crop&q=85' },
          { id: 'p-3', chapter_id: 'c-001-18', panel_order: 3, image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900&auto=format&fit=crop&q=85' },
          { id: 'p-4', chapter_id: 'c-001-18', panel_order: 4, image_url: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=900&auto=format&fit=crop&q=85' }
        ]
      },
      {
        id: 'c-001-17',
        manhwa_id: 'm-001',
        chapter_number: 17,
        chapter_title: 'The Monarch Instinct',
        views_count: 24890,
        created_at: '2025-02-23T14:20:00Z',
        panels: [
          { id: 'p-5', chapter_id: 'c-001-17', panel_order: 1, image_url: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=900&auto=format&fit=crop&q=85' },
          { id: 'p-6', chapter_id: 'c-001-17', panel_order: 2, image_url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=900&auto=format&fit=crop&q=85' },
          { id: 'p-7', chapter_id: 'c-001-17', panel_order: 3, image_url: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=900&auto=format&fit=crop&q=85' }
        ]
      },
      {
        id: 'c-001-16',
        manhwa_id: 'm-001',
        chapter_number: 16,
        chapter_title: 'Shadow Gate Resonance',
        views_count: 31200,
        created_at: '2025-02-16T12:10:00Z',
        panels: [
          { id: 'p-8', chapter_id: 'c-001-16', panel_order: 1, image_url: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=900&auto=format&fit=crop&q=85' },
          { id: 'p-9', chapter_id: 'c-001-16', panel_order: 2, image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900&auto=format&fit=crop&q=85' }
        ]
      },
      {
        id: 'c-001-1',
        manhwa_id: 'm-001',
        chapter_number: 1,
        chapter_title: 'Prologue: The Shadow Bloodline',
        views_count: 98500,
        created_at: '2025-01-10T10:00:00Z',
        panels: [
          { id: 'p-10', chapter_id: 'c-001-1', panel_order: 1, image_url: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=900&auto=format&fit=crop&q=85' },
          { id: 'p-11', chapter_id: 'c-001-1', panel_order: 2, image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&auto=format&fit=crop&q=85' }
        ]
      }
    ]
  },
  {
    id: 'm-002',
    title: 'Omniscient Reader\'s Viewpoint',
    slug: 'omniscient-readers-viewpoint',
    synopsis: 'Hanya Kim Dokja yang tahu bagaimana kisah dunia ini akan berakhir. Ketika dunia nyata tiba-tiba bertransformasi persis seperti web novel apokaliptik yang dia baca selama lebih dari 10 tahun, pengetahuannya menjadi kunci untuk bertahan hidup dan mengubah takdir semua orang.',
    cover_image: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=700&auto=format&fit=crop&q=80',
    banner_image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1600&auto=format&fit=crop&q=80',
    type: 'Manhwa',
    status: 'Ongoing',
    rating: 9.94,
    author: 'Sing Shong',
    artist: 'Sleepy-C',
    genres: ['Action', 'Apocalypse', 'Psychological', 'Fantasy'],
    is_featured: true,
    views_count: 2150000,
    created_at: '2024-05-15T08:00:00Z',
    updated_at: '2025-03-02T18:00:00Z',
    latest_chapter: 214,
    chapters: [
      {
        id: 'c-002-214',
        manhwa_id: 'm-002',
        chapter_number: 214,
        chapter_title: 'Epilogue of the Constellations',
        views_count: 45000,
        created_at: '2025-03-02T18:00:00Z',
        panels: [
          { id: 'p-12', chapter_id: 'c-002-214', panel_order: 1, image_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=900&auto=format&fit=crop&q=85' },
          { id: 'p-13', chapter_id: 'c-002-214', panel_order: 2, image_url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=900&auto=format&fit=crop&q=85' }
        ]
      }
    ]
  },
  {
    id: 'm-003',
    title: 'The Beginning After The End',
    slug: 'the-beginning-after-the-end',
    synopsis: 'Raja Grey memiliki kekuatan, kekayaan, dan prestise tak tertandingi di dunia bela diri modern, namun ia mati kesepian tanpa tujuan sejati. Terlahir kembali di dunia baru penuh sihir dan makhluk purba bernama Dicathen, ia bersumpah untuk melindungi orang-orang yang ia cintai.',
    cover_image: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=700&auto=format&fit=crop&q=80',
    banner_image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=1600&auto=format&fit=crop&q=80',
    type: 'Manhwa',
    status: 'Ongoing',
    rating: 9.75,
    author: 'TurtleMe',
    artist: 'Fuyuki23',
    genres: ['Action', 'Isekai', 'Magic', 'Adventure'],
    is_featured: true,
    views_count: 980400,
    created_at: '2024-03-12T11:00:00Z',
    updated_at: '2025-02-28T09:15:00Z',
    latest_chapter: 185,
    chapters: [
      {
        id: 'c-003-185',
        manhwa_id: 'm-003',
        chapter_number: 185,
        chapter_title: 'The Relictombs Ascendant',
        views_count: 28000,
        created_at: '2025-02-28T09:15:00Z',
        panels: [
          { id: 'p-14', chapter_id: 'c-003-185', panel_order: 1, image_url: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=900&auto=format&fit=crop&q=85' },
          { id: 'p-15', chapter_id: 'c-003-185', panel_order: 2, image_url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=900&auto=format&fit=crop&q=85' }
        ]
      }
    ]
  },
  {
    id: 'm-004',
    title: 'Return of the Mount Hua Sect',
    slug: 'return-of-the-mount-hua-sect',
    synopsis: 'Chung Myung, Pendekar Pedang Bunga Plum ke-13 yang legendaris, mengorbankan nyawanya untuk memenggal kepala Chun Ma sang Iblis Surgawi. Seratus tahun kemudian, dia bereinkarnasi sebagai anak pengemis jalanan dan menemukan bahwa Sekte Gunung Hua miliknya telah runtuh dan dilupakan dunia.',
    cover_image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=700&auto=format&fit=crop&q=80',
    banner_image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1600&auto=format&fit=crop&q=80',
    type: 'Manhwa',
    status: 'Ongoing',
    rating: 9.82,
    author: 'Biga',
    artist: 'LICO',
    genres: ['Murim', 'Comedy', 'Reincarnation', 'Action'],
    is_featured: false,
    views_count: 870300,
    created_at: '2024-06-01T14:00:00Z',
    updated_at: '2025-02-27T17:40:00Z',
    latest_chapter: 132,
    chapters: [
      {
        id: 'c-004-132',
        manhwa_id: 'm-004',
        chapter_number: 132,
        chapter_title: 'Plum Blossom Sword Bloom',
        views_count: 38000,
        created_at: '2025-02-27T17:40:00Z',
        panels: [
          { id: 'p-16', chapter_id: 'c-004-132', panel_order: 1, image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=900&auto=format&fit=crop&q=85' }
        ]
      }
    ]
  },
  {
    id: 'm-005',
    title: 'Nano Machine',
    slug: 'nano-machine',
    synopsis: 'Cheon Yeo-Woon, anak haram dari Sekte Iblis Agung yang tertindas, diserang hingga di ambang kematian. Tiba-tiba seorang keturunannya dari masa depan datang dan menyuntikkan mesin nanoteknologi berintelegensi tinggi ke dalam aliran darahnya, mengubah nasibnya selamanya.',
    cover_image: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=700&auto=format&fit=crop&q=80',
    banner_image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&auto=format&fit=crop&q=80',
    type: 'Manhwa',
    status: 'Ongoing',
    rating: 9.69,
    author: 'Hanjoongwolya',
    artist: 'Geum Gangbulgoe',
    genres: ['Action', 'Murim', 'Sci-Fi', 'Revenge'],
    is_featured: false,
    views_count: 760100,
    created_at: '2024-04-18T10:00:00Z',
    updated_at: '2025-02-25T11:00:00Z',
    latest_chapter: 198,
    chapters: [
      {
        id: 'c-005-198',
        manhwa_id: 'm-005',
        chapter_number: 198,
        chapter_title: 'Heavenly Demon Cleansing',
        views_count: 22000,
        created_at: '2025-02-25T11:00:00Z',
        panels: [
          { id: 'p-17', chapter_id: 'c-005-198', panel_order: 1, image_url: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=900&auto=format&fit=crop&q=85' }
        ]
      }
    ]
  },
  {
    id: 'm-006',
    title: 'Pick Me Up, Infinite Gacha',
    slug: 'pick-me-up-infinite-gacha',
    synopsis: 'Loki adalah master rank-1 di game gacha mobile tersulit di dunia, "Pick Me Up". Saat menyelesaikan raid misterius, ia kehilangan kesadaran dan terbangun sebagai hero bintang-1 tier terendah di dunia nyata game tersebut.',
    cover_image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=700&auto=format&fit=crop&q=80',
    banner_image: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=1600&auto=format&fit=crop&q=80',
    type: 'Manhwa',
    status: 'Ongoing',
    rating: 9.77,
    author: 'Hermod',
    artist: 'Vasco',
    genres: ['Action', 'Fantasy', 'Game', 'Survival'],
    is_featured: false,
    views_count: 650000,
    created_at: '2024-07-20T12:00:00Z',
    updated_at: '2025-02-26T16:00:00Z',
    latest_chapter: 104,
    chapters: [
      {
        id: 'c-006-104',
        manhwa_id: 'm-006',
        chapter_number: 104,
        chapter_title: 'Floor 50 Floor Boss Cleared',
        views_count: 18900,
        created_at: '2025-02-26T16:00:00Z',
        panels: [
          { id: 'p-18', chapter_id: 'c-006-104', panel_order: 1, image_url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=900&auto=format&fit=crop&q=85' }
        ]
      }
    ]
  }
];

export const INITIAL_CHAPTER_COMMENTS: Record<string, ChapterComment[]> = {
  'c-001-17': [
    {
      id: 'cm-17-1',
      chapter_id: 'c-001-17',
      user_id: 'u-101',
      content: 'Chapter 17 ini gila banget artnya pas Suho panggil bayangan serigala! Beda vibes sama bapaknya tapi tetep kerasa taringnya!',
      created_at: '2025-02-23T15:00:00Z',
      user: {
        full_name: 'Reza ShadowHunter',
        avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        role: 'user'
      }
    },
    {
      id: 'cm-17-2',
      chapter_id: 'c-001-17',
      user_id: 'u-102',
      content: 'Komentar khusus Ch 17: Redice Studio emang gak pernah ngecewain kalau soal efek ungu neon bayangan. Bikin merinding!',
      created_at: '2025-02-23T16:20:00Z',
      user: {
        full_name: 'Anisa ManhwaReader',
        avatar_url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
        role: 'user'
      }
    }
  ],
  'c-001-18': [
    {
      id: 'cm-18-1',
      chapter_id: 'c-001-18',
      user_id: 'u-103',
      content: 'INI DIA CHAPTER 18! Cliffhanger parah di panel terakhir! Siapa sosok bertudung hitam yang dateng itu?!',
      created_at: '2025-03-01T16:10:00Z',
      user: {
        full_name: 'Dimas Kurniawan',
        avatar_url: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&auto=format&fit=crop&q=80',
        role: 'user'
      }
    },
    {
      id: 'cm-18-2',
      chapter_id: 'c-001-18',
      user_id: 'u-admin',
      content: 'Terima kasih sudah membaca di MovaNime! Jangan lupa tinggalkan rating bintang 5 dan bookmark untuk update otomatis minggu depan!',
      created_at: '2025-03-01T16:30:00Z',
      user: {
        full_name: 'MovaNime Admin',
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
        role: 'admin'
      }
    },
    {
      id: 'cm-18-3',
      chapter_id: 'c-001-18',
      user_id: 'u-104',
      content: 'Bagus banget UI web MovaNime ini, enteng banget di-scroll pake Chrome HP gak berat sama sekali!',
      created_at: '2025-03-01T17:45:00Z',
      user: {
        full_name: 'Budi Santoso',
        avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
        role: 'user'
      }
    }
  ],
  'c-001-1': [
    {
      id: 'cm-1-1',
      chapter_id: 'c-001-1',
      user_id: 'u-105',
      content: 'Awal mula perjalanan baru! Sung Jinwoo legend, sekarang giliran anaknya!',
      created_at: '2025-01-10T12:00:00Z',
      user: {
        full_name: 'SoloStan',
        avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        role: 'user'
      }
    }
  ]
};
