export type UserRole = 'admin' | 'user';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  avatar_url: string;
  role: UserRole;
  created_at: string;
}

export type ManhwaStatus = 'Ongoing' | 'Completed' | 'Hiatus';
export type ManhwaType = 'Manhwa' | 'Manhua' | 'Manga';

export interface Chapter {
  id: string;
  manhwa_id: string;
  chapter_number: number;
  chapter_title?: string | null;
  views_count: number;
  created_at: string;
  panels?: ChapterPanel[];
}

export interface ChapterPanel {
  id: string;
  chapter_id: string;
  image_url: string;
  panel_order: number;
  created_at?: string;
}

export interface ManhwaItem {
  id: string;
  title: string;
  slug: string;
  synopsis: string;
  cover_image: string;
  banner_image?: string | null;
  type: ManhwaType;
  status: ManhwaStatus;
  rating: number;
  author?: string;
  artist?: string;
  genres: string[];
  is_featured: boolean;
  views_count: number;
  created_at: string;
  updated_at: string;
  latest_chapter?: number;
  chapters?: Chapter[];
}

export interface ChapterComment {
  id: string;
  chapter_id: string;
  user_id: string;
  content: string;
  created_at: string;
  user: {
    full_name: string;
    avatar_url: string;
    role: UserRole;
  };
}
