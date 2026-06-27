'use server';

import { cookies } from 'next/headers';
import { createClient } from '@/lib/supabase/server';
import { BlogPost } from '@/lib/data';

export async function loginAdmin(email: string, password: string) {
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
  return { success: false, error: 'Invalid credentials' };
}

export async function logoutAdmin() {
  (await cookies()).delete('admin_authenticated');
}

export async function createPost(post: Omit<BlogPost, 'id' | 'created_at'>) {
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
  const { data, error } = await supabase
    .from('posts')
    .insert([newPost]);
  
  if (error) {
    try {
      const fs = await import('fs');
      const path = await import('path');
      const filePath = path.join(process.cwd(), 'data', 'posts.json');
      let localPosts = [];
      if (fs.existsSync(filePath)) {
        localPosts = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      }
      localPosts.push(newPost);
      fs.writeFileSync(filePath, JSON.stringify(localPosts, null, 2));
      return { success: true, data: [newPost] };
    } catch (e) {
      console.error('Failed to save to local storage:', e);
      return { success: false, error: error.message };
    }
  }
  
  return { success: true, data };
}
