'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FadeIn } from '@/components/FadeIn';
import { Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { createPost } from '@/app/admin/actions';

export default function NewPostPage() {
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const router = useRouter();

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      const result = await createPost({
        title,
        slug,
        excerpt,
        content,
        category: 'Culture', // Default category
        imageUrl: '', // Default image will be handled by action
        author: 'Admin',
        readTime: '5 min read',
        date: new Date().toISOString().split('T')[0]
      });

      if (result.success) {
        router.push('/admin/posts');
        router.refresh();
      } else {
        alert('Failed to create post: ' + result.error);
      }
    } catch (err: any) {
      alert('An unexpected error occurred: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="w-full">
      <FadeIn delay={0.1}>
        <div className="mb-6 flex items-center gap-4">
          <Link href="/admin/posts" className="p-2 rounded-full hover:bg-white/5 text-secondary hover:text-primary transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="text-3xl font-display font-medium text-primary tracking-tight">New Post</h1>
            <p className="text-secondary text-sm mt-1">Draft a new entry for your journal.</p>
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <form onSubmit={handleSave} className="space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl space-y-6">
            <div>
              <label className="block text-sm font-medium text-secondary mb-2">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full bg-black/30 border border-border rounded-xl py-3 px-4 text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-white/30 transition-colors"
                placeholder="Post title"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary mb-2">Slug</label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                required
                className="w-full bg-black/30 border border-border rounded-xl py-3 px-4 text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-white/30 transition-colors"
                placeholder="post-url-slug"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary mb-2">Excerpt</label>
              <textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                required
                rows={3}
                className="w-full bg-black/30 border border-border rounded-xl py-3 px-4 text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-white/30 transition-colors resize-none"
                placeholder="A short summary of the post"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-secondary mb-2">Content</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                rows={10}
                className="w-full bg-black/30 border border-border rounded-xl py-3 px-4 text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-white/30 transition-colors resize-y"
                placeholder="Write your post content here (Markdown supported)..."
              />
            </div>
          </div>

          <div className="flex justify-end gap-4">
            <Link 
              href="/admin/posts"
              className="px-6 py-3 rounded-xl text-sm font-medium text-secondary hover:text-primary transition-colors"
            >
              Cancel
            </Link>
            <button 
              type="submit"
              disabled={isSaving}
              className="bg-primary text-black px-8 py-3 rounded-xl text-sm font-medium hover:scale-105 transition-transform flex items-center gap-2 shadow-lg disabled:opacity-50 disabled:hover:scale-100"
            >
              <Save size={16} /> {isSaving ? 'Saving...' : 'Save Post'}
            </button>
          </div>
        </form>
      </FadeIn>
    </div>
  );
}
