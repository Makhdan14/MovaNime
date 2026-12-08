-- ==============================================================================
-- MOVANIME: SUPABASE POSTGRESQL DATABASE SCHEMA & POLICIES
-- Theme: Premium Cinematic Dark Mode Manhwa Platform
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. CUSTOM TYPES
DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('admin', 'user');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE manhwa_status AS ENUM ('Ongoing', 'Completed', 'Hiatus');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE manhwa_type AS ENUM ('Manhwa', 'Manhua', 'Manga');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- 3. PROFILES TABLE (Integrated with Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    avatar_url TEXT,
    role user_role DEFAULT 'user'::user_role NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Trigger function to automatically create a profile entry when a user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
BEGIN
    INSERT INTO public.profiles (id, email, full_name, avatar_url, role)
    VALUES (
        NEW.id,
        COALESCE(NEW.email, ''),
        COALESCE(NEW.raw_user_meta_data->>'full_name', NEW.raw_user_meta_data->>'name', split_part(COALESCE(NEW.email, 'user@user.com'), '@', 1)),
        COALESCE(NEW.raw_user_meta_data->>'avatar_url', NEW.raw_user_meta_data->>'picture', 'https://api.dicebear.com/7.x/bottts/svg?seed=' || NEW.id::text),
        CASE 
            WHEN NEW.email = 'admin@gmail.com' THEN 'admin'::public.user_role
            ELSE 'user'::public.user_role
        END
    )
    ON CONFLICT (id) DO UPDATE SET
        email = EXCLUDED.email,
        full_name = COALESCE(EXCLUDED.full_name, public.profiles.full_name),
        avatar_url = COALESCE(EXCLUDED.avatar_url, public.profiles.avatar_url),
        role = CASE WHEN EXCLUDED.email = 'admin@gmail.com' THEN 'admin'::public.user_role ELSE public.profiles.role END,
        updated_at = now();
    RETURN NEW;
EXCEPTION
    WHEN OTHERS THEN
        RETURN NEW;
END;
$$;

-- Drop trigger if exists and recreate ONLY on INSERT
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 4. MANHWA TABLE
CREATE TABLE IF NOT EXISTS public.manhwa (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    synopsis TEXT,
    cover_image TEXT NOT NULL,
    banner_image TEXT,
    type manhwa_type DEFAULT 'Manhwa'::manhwa_type NOT NULL,
    status manhwa_status DEFAULT 'Ongoing'::manhwa_status NOT NULL,
    rating NUMERIC(3, 2) DEFAULT 0.0,
    author TEXT DEFAULT 'Unknown',
    artist TEXT DEFAULT 'Unknown',
    genres TEXT[] DEFAULT ARRAY[]::TEXT[],
    is_featured BOOLEAN DEFAULT false,
    views_count BIGINT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. CHAPTERS TABLE
CREATE TABLE IF NOT EXISTS public.chapters (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    manhwa_id UUID NOT NULL REFERENCES public.manhwa(id) ON DELETE CASCADE,
    chapter_number NUMERIC(6, 1) NOT NULL,
    chapter_title TEXT,
    views_count BIGINT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT unique_manhwa_chapter UNIQUE (manhwa_id, chapter_number)
);

-- 6. CHAPTER PANELS TABLE (Images per chapter)
CREATE TABLE IF NOT EXISTS public.chapter_panels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chapter_id UUID NOT NULL REFERENCES public.chapters(id) ON DELETE CASCADE,
    image_url TEXT NOT NULL,
    panel_order INT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT unique_chapter_panel_order UNIQUE (chapter_id, panel_order)
);

-- 7. CHAPTER COMMENTS TABLE (ISOLATED BY chapter_id)
CREATE TABLE IF NOT EXISTS public.comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    chapter_id UUID NOT NULL REFERENCES public.chapters(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. BOOKMARKS TABLE (User library)
CREATE TABLE IF NOT EXISTS public.bookmarks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    manhwa_id UUID NOT NULL REFERENCES public.manhwa(id) ON DELETE CASCADE,
    last_read_chapter_id UUID REFERENCES public.chapters(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    CONSTRAINT unique_user_bookmark UNIQUE (user_id, manhwa_id)
);

-- 9. OPTIMIZATION INDEXES
CREATE INDEX IF NOT EXISTS idx_chapters_manhwa_id ON public.chapters(manhwa_id);
CREATE INDEX IF NOT EXISTS idx_chapter_panels_chapter_id ON public.chapter_panels(chapter_id, panel_order ASC);
CREATE INDEX IF NOT EXISTS idx_comments_chapter_id ON public.comments(chapter_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_manhwa_slug ON public.manhwa(slug);
CREATE INDEX IF NOT EXISTS idx_manhwa_is_featured ON public.manhwa(is_featured);

-- 10. ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.manhwa ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chapter_panels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;

-- Profiles Policies
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;
CREATE POLICY "Public profiles are viewable by everyone" ON public.profiles FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Manhwa Policies
DROP POLICY IF EXISTS "Public can read manhwa" ON public.manhwa;
CREATE POLICY "Public can read manhwa" ON public.manhwa FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin can insert manhwa" ON public.manhwa;
CREATE POLICY "Admin can insert manhwa" ON public.manhwa FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
    OR (auth.jwt()->>'email' = 'admin@gmail.com')
);

DROP POLICY IF EXISTS "Admin can update manhwa" ON public.manhwa;
CREATE POLICY "Admin can update manhwa" ON public.manhwa FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
    OR (auth.jwt()->>'email' = 'admin@gmail.com')
);

DROP POLICY IF EXISTS "Admin can delete manhwa" ON public.manhwa;
CREATE POLICY "Admin can delete manhwa" ON public.manhwa FOR DELETE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
    OR (auth.jwt()->>'email' = 'admin@gmail.com')
);

-- Chapters Policies
DROP POLICY IF EXISTS "Public can read chapters" ON public.chapters;
CREATE POLICY "Public can read chapters" ON public.chapters FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin can insert chapters" ON public.chapters;
CREATE POLICY "Admin can insert chapters" ON public.chapters FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
    OR (auth.jwt()->>'email' = 'admin@gmail.com')
);

DROP POLICY IF EXISTS "Admin can update chapters" ON public.chapters;
CREATE POLICY "Admin can update chapters" ON public.chapters FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
    OR (auth.jwt()->>'email' = 'admin@gmail.com')
);

DROP POLICY IF EXISTS "Admin can delete chapters" ON public.chapters;
CREATE POLICY "Admin can delete chapters" ON public.chapters FOR DELETE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
    OR (auth.jwt()->>'email' = 'admin@gmail.com')
);

-- Chapter Panels Policies
DROP POLICY IF EXISTS "Public can read panels" ON public.chapter_panels;
CREATE POLICY "Public can read panels" ON public.chapter_panels FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin can insert panels" ON public.chapter_panels;
CREATE POLICY "Admin can insert panels" ON public.chapter_panels FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
    OR (auth.jwt()->>'email' = 'admin@gmail.com')
);

DROP POLICY IF EXISTS "Admin can update panels" ON public.chapter_panels;
CREATE POLICY "Admin can update panels" ON public.chapter_panels FOR UPDATE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
    OR (auth.jwt()->>'email' = 'admin@gmail.com')
);

DROP POLICY IF EXISTS "Admin can delete panels" ON public.chapter_panels;
CREATE POLICY "Admin can delete panels" ON public.chapter_panels FOR DELETE USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
    OR (auth.jwt()->>'email' = 'admin@gmail.com')
);

-- Comments Policies
DROP POLICY IF EXISTS "Public can read comments" ON public.comments;
CREATE POLICY "Public can read comments" ON public.comments FOR SELECT USING (true);

DROP POLICY IF EXISTS "Authenticated users can post comments" ON public.comments;
CREATE POLICY "Authenticated users can post comments" ON public.comments FOR INSERT WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users and Admin can delete comments" ON public.comments;
CREATE POLICY "Users and Admin can delete comments" ON public.comments FOR DELETE USING (
    auth.uid() = user_id OR EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

-- Bookmarks Policies
DROP POLICY IF EXISTS "Users can view own bookmarks" ON public.bookmarks;
CREATE POLICY "Users can view own bookmarks" ON public.bookmarks FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can manage own bookmarks" ON public.bookmarks;
CREATE POLICY "Users can manage own bookmarks" ON public.bookmarks FOR ALL USING (auth.uid() = user_id);

-- ==============================================================================
-- 11. SUPABASE STORAGE BUCKET CONFIGURATION
-- Run this in SQL Editor or setup in Supabase Storage UI
-- ==============================================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES ('manhwa-media', 'manhwa-media', true)
ON CONFLICT (id) DO NOTHING;

-- Storage Policies for 'manhwa-media'
DROP POLICY IF EXISTS "Public can view manhwa media" ON storage.objects;
CREATE POLICY "Public can view manhwa media" ON storage.objects FOR SELECT USING (bucket_id = 'manhwa-media');

DROP POLICY IF EXISTS "Admin can upload manhwa media" ON storage.objects;
CREATE POLICY "Admin can upload manhwa media" ON storage.objects FOR INSERT WITH CHECK (
    bucket_id = 'manhwa-media' AND
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);

DROP POLICY IF EXISTS "Admin can delete manhwa media" ON storage.objects;
CREATE POLICY "Admin can delete manhwa media" ON storage.objects FOR DELETE USING (
    bucket_id = 'manhwa-media' AND
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
);
