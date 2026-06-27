export type Category = 'Culture' | 'Technology' | 'Travel' | 'Books' | 'Creativity';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: Category | string;
  imageUrl: string;
  author: string;
  readTime: string;
  created_at?: string;
}

import { createClient } from './supabase/server';

export async function getPosts(): Promise<BlogPost[]> {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || 
        !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
        process.env.NEXT_PUBLIC_SUPABASE_URL === 'YOUR_SUPABASE_URL' ||
        process.env.NEXT_PUBLIC_SUPABASE_URL === 'https://dummy.supabase.co') {
        return [];
    }
    try {
        const supabase = await createClient();
        const { data, error } = await supabase.from('posts').select('*').order('date', { ascending: false });
        if (error) {
            // console.error("Supabase error fetching posts:", error);
            return [];
        }
        return data as BlogPost[] || [];
    } catch (e) {
        console.error("Supabase configuration missing or failing:", e);
        return [];
    }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || 
        !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
        process.env.NEXT_PUBLIC_SUPABASE_URL === 'YOUR_SUPABASE_URL' ||
        process.env.NEXT_PUBLIC_SUPABASE_URL === 'https://dummy.supabase.co') {
        return null;
    }
    try {
        const supabase = await createClient();
        const { data, error } = await supabase.from('posts').select('*').eq('slug', slug).single();
        if (error) {
            // console.error("Supabase error fetching post by slug:", error);
            return null;
        }
        return data as BlogPost | null;
    } catch (e) {
        console.error("Supabase configuration missing or failing:", e);
        return null;
    }
}
