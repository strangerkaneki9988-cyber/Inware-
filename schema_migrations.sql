-- =====================================================================
-- INWARE DATABASE SCHEMA MIGRATIONS & SETUP
-- Safe, non-destructive SQL script for Supabase / PostgreSQL
-- =====================================================================

-- 1. GROUP NICKNAMES (For Issue 6: Group Nicknames Persistence)
-- Allows members of a group to have custom nicknames within that specific group.
CREATE TABLE IF NOT EXISTS public.group_nicknames (
    group_id UUID NOT NULL REFERENCES public.groups(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    nickname VARCHAR(40) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (group_id, user_id)
);

-- RLS policies for group_nicknames:
ALTER TABLE public.group_nicknames ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow members of group to view nicknames"
ON public.group_nicknames FOR SELECT
USING (
    EXISTS (
        SELECT 1 FROM public.group_members
        WHERE group_members.group_id = group_nicknames.group_id
          AND group_members.user_id = auth.uid()
    )
);

CREATE POLICY "Allow members of group to set nicknames"
ON public.group_nicknames FOR INSERT
WITH CHECK (
    EXISTS (
        SELECT 1 FROM public.group_members
        WHERE group_members.group_id = group_nicknames.group_id
          AND group_members.user_id = auth.uid()
    )
);

CREATE POLICY "Allow members of group to update nicknames"
ON public.group_nicknames FOR UPDATE
USING (
    EXISTS (
        SELECT 1 FROM public.group_members
        WHERE group_members.group_id = group_nicknames.group_id
          AND group_members.user_id = auth.uid()
    )
);

CREATE POLICY "Allow members of group to delete nicknames"
ON public.group_nicknames FOR DELETE
USING (
    EXISTS (
        SELECT 1 FROM public.group_members
        WHERE group_members.group_id = group_nicknames.group_id
          AND group_members.user_id = auth.uid()
    )
);


-- 2. DIRECT CHAT PREFERENCES (For cross-device direct chat customization sync)
-- Stores per-conversation themes, wallpaper settings, bubble styles, fonts, text size, quick reaction, and partner nickname.
CREATE TABLE IF NOT EXISTS public.user_chat_preferences (
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    peer_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    theme VARCHAR(20) DEFAULT 'default',
    font VARCHAR(20) DEFAULT 'default',
    wallpaper_url TEXT,
    wallpaper_blur SMALLINT DEFAULT 0,
    wallpaper_dim SMALLINT DEFAULT 25,
    bubble_gradient VARCHAR(24) DEFAULT 'default',
    bubble_color_out VARCHAR(7),
    bubble_color_in VARCHAR(7),
    bubble_shape VARCHAR(16) DEFAULT 'rounded',
    text_size VARCHAR(16) DEFAULT 'normal',
    quick_reaction VARCHAR(16) DEFAULT '❤️',
    partner_nickname VARCHAR(40),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    PRIMARY KEY (user_id, peer_id)
);

-- Non-destructive column additions if table already exists:
ALTER TABLE public.user_chat_preferences ADD COLUMN IF NOT EXISTS wallpaper_url TEXT;
ALTER TABLE public.user_chat_preferences ADD COLUMN IF NOT EXISTS wallpaper_blur SMALLINT DEFAULT 0;
ALTER TABLE public.user_chat_preferences ADD COLUMN IF NOT EXISTS wallpaper_dim SMALLINT DEFAULT 25;
ALTER TABLE public.user_chat_preferences ADD COLUMN IF NOT EXISTS bubble_gradient VARCHAR(24) DEFAULT 'default';
ALTER TABLE public.user_chat_preferences ADD COLUMN IF NOT EXISTS bubble_color_out VARCHAR(7);
ALTER TABLE public.user_chat_preferences ADD COLUMN IF NOT EXISTS bubble_color_in VARCHAR(7);
ALTER TABLE public.user_chat_preferences ADD COLUMN IF NOT EXISTS bubble_shape VARCHAR(16) DEFAULT 'rounded';
ALTER TABLE public.user_chat_preferences ADD COLUMN IF NOT EXISTS text_size VARCHAR(16) DEFAULT 'normal';
ALTER TABLE public.user_chat_preferences ADD COLUMN IF NOT EXISTS quick_reaction VARCHAR(16) DEFAULT '❤️';
ALTER TABLE public.user_chat_preferences ADD COLUMN IF NOT EXISTS partner_nickname VARCHAR(40);

ALTER TABLE public.user_chat_preferences ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow users to manage own chat preferences" ON public.user_chat_preferences;
CREATE POLICY "Allow users to manage own chat preferences"
ON public.user_chat_preferences FOR ALL
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);


-- 3. NOTIFICATIONS STORY MENTION CONSISTENCY
-- Ensure story_id column exists on notifications table (if not already present).
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns
        WHERE table_schema = 'public'
          AND table_name = 'notifications'
          AND column_name = 'story_id'
    ) THEN
        ALTER TABLE public.notifications ADD COLUMN story_id UUID;
    END IF;
END $$;


-- 4. PROFILES AUTO-CREATION TRIGGER (For Issue 2)
-- Recommended Postgres trigger on auth.users to automatically bootstrap profiles upon registration.
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
DECLARE
    clean_username text;
BEGIN
    clean_username := lower(regexp_replace(coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)), '[^a-zA-Z0-9_.]', '', 'g'));
    IF length(clean_username) < 3 THEN
        clean_username := 'user_' || substr(md5(random()::text), 1, 6);
    END IF;

    -- Avoid duplicate username conflict
    IF EXISTS (SELECT 1 FROM public.profiles WHERE username = clean_username) THEN
        clean_username := substr(clean_username, 1, 15) || '_' || floor(1000 + random() * 9000)::text;
    END IF;

    INSERT INTO public.profiles (id, username, name, bio, avatar_idx, is_admin, is_blocked, is_online)
    VALUES (
        new.id,
        clean_username,
        coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
        '',
        '',
        false,
        false,
        false
    )
    ON CONFLICT (id) DO NOTHING;

    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger definition:
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
