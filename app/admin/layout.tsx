import Link from 'next/link';
import { LayoutDashboard, FileText, Settings, LogOut, ArrowLeft } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-black flex w-full relative z-20">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-black/50 backdrop-blur-xl flex flex-col fixed inset-y-0 left-0 z-30 pt-20">
        <div className="px-6 pb-6 pt-4 border-b border-border">
          <h2 className="font-display font-medium text-xl text-primary tracking-tight">Visionary Admin</h2>
          <p className="text-secondary text-xs uppercase tracking-widest mt-1">Dashboard</p>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-1">
          <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl text-secondary hover:bg-surface-hover hover:text-primary transition-colors">
            <LayoutDashboard size={18} />
            <span className="font-medium text-sm">Overview</span>
          </Link>
          <Link href="/admin/posts" className="flex items-center gap-3 px-4 py-3 rounded-xl text-secondary hover:bg-surface-hover hover:text-primary transition-colors">
            <FileText size={18} />
            <span className="font-medium text-sm">Posts</span>
          </Link>
          <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-secondary hover:bg-surface-hover hover:text-primary transition-colors">
            <Settings size={18} />
            <span className="font-medium text-sm">Settings</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-border">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-secondary hover:bg-surface-hover hover:text-primary transition-colors mb-2">
            <ArrowLeft size={18} />
            <span className="font-medium text-sm">Back to Site</span>
          </Link>
          <button className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors w-full text-left">
            <LogOut size={18} />
            <span className="font-medium text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8 pt-28">
        <div className="max-w-5xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
