'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BlogPost, Category } from '@/lib/data';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';

export function BlogListClient({ posts }: { posts: BlogPost[] }) {
  const [filter, setFilter] = useState<Category | 'All'>('All');
  
  const categories: (Category | 'All')[] = ['All', 'Culture', 'Technology', 'Travel', 'Books', 'Creativity'];

  const filteredPosts = filter === 'All' 
    ? posts 
    : posts.filter(post => post.category === filter);

  return (
    <>
      <FadeIn delay={0.3}>
        <div className="flex flex-wrap gap-2 mb-16 p-2 glass-panel w-fit !rounded-full">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all ${
                filter === category 
                  ? 'bg-primary text-black shadow-md' 
                  : 'text-secondary hover:text-primary hover:bg-surface-hover'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </FadeIn>

      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence>
          {filteredPosts.map((post) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              key={post.id}
            >
              <Link href={`/blog/${post.slug}`} className="group glass-panel p-4 glass-panel-hover flex flex-col h-full">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-surface mb-6">
                  <Image 
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                  <div className="absolute top-4 left-4 glass-panel px-3 py-1.5 font-sans text-xs font-medium text-primary !rounded-full backdrop-blur-xl border border-white/20">
                    {post.category as string}
                  </div>
                </div>
                
                <div className="flex-grow flex flex-col px-2 pb-2">
                  <div className="text-secondary text-sm mb-3 font-medium">
                    {post.date} &middot; {post.readTime}
                  </div>
                  <h3 className="text-2xl font-display font-medium text-primary mb-4 group-hover:text-white transition-colors leading-snug tracking-tight">
                    {post.title}
                  </h3>
                  <p className="text-secondary line-clamp-3 leading-relaxed mb-6 font-light text-sm">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto flex items-center text-primary font-medium text-sm pt-4 border-t border-border/50">
                    <span>Read Article</span>
                    <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
