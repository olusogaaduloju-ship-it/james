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
import fs from 'fs';
import path from 'path';

function getLocalPosts(): BlogPost[] {
  try {
    const filePath = path.join(process.cwd(), 'data', 'posts.json');
    if (!fs.existsSync(filePath)) {
      return [];
    }
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data) as BlogPost[];
  } catch (e) {
    console.error("Error reading local posts:", e);
    return [];
  }
}

export async function getPosts(): Promise<BlogPost[]> {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || 
        !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
        process.env.NEXT_PUBLIC_SUPABASE_URL === 'YOUR_SUPABASE_URL' ||
        process.env.NEXT_PUBLIC_SUPABASE_URL === 'https://dummy.supabase.co') {
        return getLocalPosts().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }
    try {
        const supabase = await createClient();
        const { data, error } = await supabase.from('posts').select('*').order('date', { ascending: false });
        if (error) {
            // Silently fall back to local storage
            return getLocalPosts().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        }
        return data as BlogPost[] || [];
    } catch (e) {
        console.error("Supabase configuration missing or failing:", e);
        return getLocalPosts().sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || 
        !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 
        process.env.NEXT_PUBLIC_SUPABASE_URL === 'YOUR_SUPABASE_URL' ||
        process.env.NEXT_PUBLIC_SUPABASE_URL === 'https://dummy.supabase.co') {
        const posts = getLocalPosts();
        return posts.find(p => p.slug === slug) || null;
    }
    try {
        const supabase = await createClient();
        const { data, error } = await supabase.from('posts').select('*').eq('slug', slug).single();
        if (error) {
            // Silently fall back to local storage
            const posts = getLocalPosts();
            return posts.find(p => p.slug === slug) || null;
        }
        return data as BlogPost | null;
    } catch (e) {
        console.error("Supabase configuration missing or failing:", e);
        const posts = getLocalPosts();
        return posts.find(p => p.slug === slug) || null;
    }
}
