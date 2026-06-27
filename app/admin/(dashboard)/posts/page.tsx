import Link from 'next/link';
import { getPosts } from '@/lib/data';
import { FadeIn } from '@/components/FadeIn';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminPosts() {
  const posts = await getPosts();

  return (
    <div className="w-full">
      <FadeIn delay={0.1}>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-display font-medium text-primary tracking-tight">Posts</h1>
            <p className="text-secondary text-sm mt-1">Manage your journal entries.</p>
          </div>
          <Link href="/admin/posts/new" className="bg-primary text-black px-5 py-2.5 rounded-full text-sm font-medium hover:scale-105 transition-transform flex items-center gap-2 shadow-lg sm:w-auto w-full justify-center">
            <Plus size={16} /> New Post
          </Link>
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="mb-6 relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search size={16} className="text-secondary/50" />
          </div>
          <input 
            type="text" 
            placeholder="Search posts..." 
            className="w-full bg-surface border border-border rounded-xl py-3 pl-11 pr-4 text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-white/30 transition-colors"
          />
        </div>
      </FadeIn>

      <FadeIn delay={0.3}>
        <div className="glass-panel rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-xs text-secondary uppercase bg-white/5 border-b border-border">
                <tr>
                  <th className="px-6 py-5 font-medium tracking-widest w-1/2">Post Details</th>
                  <th className="px-6 py-5 font-medium tracking-widest">Status</th>
                  <th className="px-6 py-5 font-medium tracking-widest">Date</th>
                  <th className="px-6 py-5 font-medium tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {posts.map((post) => (
                  <tr key={post.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-primary mb-1 truncate max-w-md">{post.title}</span>
                        <span className="text-xs text-secondary truncate max-w-md">{post.excerpt}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-green-500/20 bg-green-500/10 text-green-400 text-xs font-medium">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                        Published
                      </span>
                    </td>
                    <td className="px-6 py-4 text-secondary text-sm">
                      {post.date}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="text-secondary hover:text-primary transition-colors p-1" title="Edit">
                          <Edit2 size={16} />
                        </button>
                        <button className="text-secondary hover:text-red-400 transition-colors p-1" title="Delete">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
