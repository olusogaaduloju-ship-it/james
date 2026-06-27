import { getPosts } from '@/lib/data';
import { FadeIn } from '@/components/FadeIn';
import { Eye, TrendingUp, Users, FileText } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const posts = await getPosts();

  const stats = [
    { label: 'Total Posts', value: posts.length.toString(), icon: FileText, change: '+2 this week' },
    { label: 'Total Views', value: '12,450', icon: Eye, change: '+15% from last month' },
    { label: 'Subscribers', value: '840', icon: Users, change: '+42 this week' },
    { label: 'Readability Score', value: '92/100', icon: TrendingUp, change: 'Optimal' },
  ];

  return (
    <div className="w-full">
      <FadeIn delay={0.1}>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-medium text-primary tracking-tight">Overview</h1>
            <p className="text-secondary text-sm mt-1">Welcome back. Here's what's happening with your journal.</p>
          </div>
        </div>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, i) => (
          <FadeIn key={stat.label} delay={0.2 + (i * 0.1)}>
            <div className="glass-panel p-6 rounded-2xl flex flex-col justify-between h-full bg-surface">
              <div className="flex justify-between items-start mb-4">
                <div className="text-secondary text-sm font-medium">{stat.label}</div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                  <stat.icon size={14} className="text-primary" />
                </div>
              </div>
              <div>
                <div className="text-3xl font-display font-medium text-primary mb-1 tracking-tight">{stat.value}</div>
                <div className="text-xs text-secondary/70 font-medium">{stat.change}</div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.6}>
        <h2 className="text-xl font-display font-medium text-primary mb-6 tracking-tight">Recent Activity</h2>
        <div className="glass-panel rounded-2xl overflow-hidden overflow-x-auto">
          <table className="w-full text-sm text-left whitespace-nowrap">
            <thead className="text-xs text-secondary uppercase bg-white/5 border-b border-border">
              <tr>
                <th className="px-6 py-4 font-medium tracking-widest">Title</th>
                <th className="px-6 py-4 font-medium tracking-widest">Category</th>
                <th className="px-6 py-4 font-medium tracking-widest">Date</th>
                <th className="px-6 py-4 font-medium tracking-widest">Reads</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {posts.slice(0, 4).map((post) => (
                <tr key={post.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-medium text-primary">{post.title}</td>
                  <td className="px-6 py-4 text-secondary">
                    <span className="px-2 py-1 bg-white/5 rounded-md border border-white/10 text-xs">{post.category}</span>
                  </td>
                  <td className="px-6 py-4 text-secondary">{post.date}</td>
                  <td className="px-6 py-4 text-secondary font-mono">{Math.floor(Math.random() * 2000) + 120}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </FadeIn>
    </div>
  );
}
