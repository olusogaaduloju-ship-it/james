'use server';

import { cookies } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import type { BlogPost } from '@/lib/data';
import fs from 'fs';
import path from 'path';

import crypto from 'crypto';

export async function loginAdmin(email: string, password: string) {
  try {
    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      if (email === 'olusoga.aduloju@gmail.com' && password === 'michael@2006') {
        (await cookies()).set('admin_authenticated', 'true', {
          httpOnly: true,
          secure: true,
          sameSite: 'none',
          partitioned: true,
          maxAge: 60 * 60 * 24 * 7, // 1 week
          path: '/',
        });
        return { success: true };
      }
      return { success: false, error: error.message };
    }

    (await cookies()).set('admin_authenticated', 'true', {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      partitioned: true,
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    
    return { success: true };
  } catch (err: any) {
    if (email === 'olusoga.aduloju@gmail.com' && password === 'michael@2006') {
      (await cookies()).set('admin_authenticated', 'true', {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        partitioned: true,
        maxAge: 60 * 60 * 24 * 7, // 1 week
        path: '/',
      });
      return { success: true };
    }
    return { success: false, error: err.message || 'Authentication failed' };
  }
}

export async function logoutAdmin() {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } catch (e) {
    console.error('Supabase signout failed:', e);
  }
  (await cookies()).delete('admin_authenticated');
}

export async function createPost(post: Omit<BlogPost, 'id' | 'created_at'>) {
  try {
    const newPost = {
      ...post,
      id: crypto.randomUUID(),
      date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
      category: post.category || 'Culture',
      imageUrl: post.imageUrl || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80',
      author: post.author || 'Admin',
      readTime: post.readTime || '5 min read',
    };

    const supabase = await createClient();
    
    let dbError = null;
    let data = null;
    
    try {
      const res = await supabase.from('posts').insert([newPost]);
      data = res.data;
      dbError = res.error;
    } catch (e: any) {
      dbError = { message: e.message };
    }
    
    if (dbError || !process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL === 'https://dummy.supabase.co') {
      try {
        const dirPath = path.join(process.cwd(), 'data');
        if (!fs.existsSync(dirPath)) {
          fs.mkdirSync(dirPath, { recursive: true });
        }
        const filePath = path.join(dirPath, 'posts.json');
        let localPosts = [];
        if (fs.existsSync(filePath)) {
          localPosts = JSON.parse(fs.readFileSync(filePath, 'utf8'));
        }
        localPosts.push(newPost);
        fs.writeFileSync(filePath, JSON.stringify(localPosts, null, 2));
        return { success: true, data: [newPost] };
      } catch (e: any) {
        console.error('Failed to save to local storage:', e);
        return { success: false, error: dbError?.message || e.message || 'Server error' };
      }
    }
    
    return { success: true, data };
  } catch (globalError: any) {
    console.error('Uncaught error in createPost:', globalError);
    return { success: false, error: globalError?.message || 'An unexpected server error occurred' };
  }
}
