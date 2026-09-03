export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          role: 'admin' | 'user'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'admin' | 'user'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          role?: 'admin' | 'user'
          created_at?: string
          updated_at?: string
        }
      }
      manhwa: {
        Row: {
          id: string
          title: string
          slug: string
          synopsis: string | null
          cover_image: string
          banner_image: string | null
          type: 'Manhwa' | 'Manhua' | 'Manga'
          status: 'Ongoing' | 'Completed' | 'Hiatus'
          rating: number
          author: string | null
          artist: string | null
          genres: string[]
          is_featured: boolean
          views_count: number
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          slug: string
          synopsis?: string | null
          cover_image: string
          banner_image?: string | null
          type?: 'Manhwa' | 'Manhua' | 'Manga'
          status?: 'Ongoing' | 'Completed' | 'Hiatus'
          rating?: number
          author?: string | null
          artist?: string | null
          genres?: string[]
          is_featured?: boolean
          views_count?: number
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          synopsis?: string | null
          cover_image?: string
          banner_image?: string | null
          type?: 'Manhwa' | 'Manhua' | 'Manga'
          status?: 'Ongoing' | 'Completed' | 'Hiatus'
          rating?: number
          author?: string | null
          artist?: string | null
          genres?: string[]
          is_featured?: boolean
          views_count?: number
          created_at?: string
          updated_at?: string
        }
      }
      chapters: {
        Row: {
          id: string
          manhwa_id: string
          chapter_number: number
          chapter_title: string | null
          views_count: number
          created_at: string
        }
        Insert: {
          id?: string
          manhwa_id: string
          chapter_number: number
          chapter_title?: string | null
          views_count?: number
          created_at?: string
        }
        Update: {
          id?: string
          manhwa_id?: string
          chapter_number?: number
          chapter_title?: string | null
          views_count?: number
          created_at?: string
        }
      }
      chapter_panels: {
        Row: {
          id: string
          chapter_id: string
          image_url: string
          panel_order: number
          created_at: string
        }
        Insert: {
          id?: string
          chapter_id: string
          image_url: string
          panel_order: number
          created_at?: string
        }
        Update: {
          id?: string
          chapter_id?: string
          image_url?: string
          panel_order?: number
          created_at?: string
        }
      }
      comments: {
        Row: {
          id: string
          chapter_id: string
          user_id: string
          content: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          chapter_id: string
          user_id: string
          content: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          chapter_id?: string
          user_id?: string
          content?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}
