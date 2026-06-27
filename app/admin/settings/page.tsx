'use client';

import { FadeIn } from '@/components/FadeIn';

export default function AdminSettings() {
  return (
    <div className="w-full">
      <FadeIn delay={0.1}>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-display font-medium text-primary tracking-tight">Settings</h1>
            <p className="text-secondary text-sm mt-1">Configure your journal preferences.</p>
          </div>
          <button className="bg-primary text-black px-5 py-2.5 rounded-full text-sm font-medium hover:scale-105 transition-transform flex items-center gap-2 shadow-lg">
            Save Changes
          </button>
        </div>
      </FadeIn>

      <div className="space-y-8">
        <FadeIn delay={0.2}>
          <div className="glass-panel p-8 rounded-2xl">
            <h2 className="text-lg font-medium text-primary mb-6 border-b border-border pb-4">General Profile</h2>
            <div className="space-y-6 max-w-xl">
              <div>
                <label className="block text-sm font-medium text-secondary mb-2">Author Name</label>
                <input 
                  type="text" 
                  defaultValue="Olusoga Aduloju"
                  className="w-full bg-black/30 border border-border rounded-xl py-3 px-4 text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-white/30 transition-colors shadow-inner"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary mb-2">Bio Summary</label>
                <textarea 
                  rows={4}
                  defaultValue="Digital artisan focused on crafting experiences that transcend flat screens. My work explores the boundaries of glassmorphism, depth, and spatial interaction models."
                  className="w-full bg-black/30 border border-border rounded-xl py-3 px-4 text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-white/30 transition-colors shadow-inner resize-none"
                />
              </div>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div className="glass-panel p-8 rounded-2xl">
            <h2 className="text-lg font-medium text-primary mb-6 border-b border-border pb-4">Data Persistence</h2>
            <div className="max-w-xl">
              <p className="text-sm text-secondary leading-relaxed mb-6">
                Your journal entries are dynamically synchronized with your Supabase backend.
              </p>
              <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl border border-white/10 bg-white/5">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-sm text-primary font-medium">Supabase Connected</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
