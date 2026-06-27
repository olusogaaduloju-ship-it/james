import Image from 'next/image';
import Link from 'next/link';
import { getPosts } from '@/lib/data';
import { ArrowRight, Sparkles } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const posts = await getPosts();
  const featuredPosts = posts.slice(0, 3);

  return (
    <>
      <section className="relative px-6 py-32 md:py-48 flex flex-col items-center text-center pt-48">
        <div className="max-w-5xl z-10 flex flex-col items-center">
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface backdrop-blur-md mb-8">
              <Sparkles size={14} className="text-white/60" />
              <span className="text-sm font-medium text-secondary">Spatial Design System</span>
            </div>
          </FadeIn>
          <FadeIn delay={0.2} direction="up">
            <h1 className="text-6xl md:text-8xl lg:text-[7.5rem] font-medium tracking-tighter mb-8 leading-[1.05] text-primary">
              Clarity in the age of <br className="hidden md:block" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-600">spatial computing.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.3} direction="up">
            <p className="text-xl md:text-2xl text-secondary mb-12 max-w-2xl mx-auto font-sans font-light leading-relaxed">
              Experience an interface designed with precision, utilizing translucent materials and structural depth to bring your content to the forefront.
            </p>
          </FadeIn>
          <FadeIn delay={0.4} direction="up" className="flex flex-col sm:flex-row gap-4">
             <Link 
              href="/blog" 
              className="inline-flex justify-center items-center gap-2 bg-primary text-black px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform"
            >
              Explore Journal
            </Link>
             <Link 
              href="/about" 
              className="inline-flex justify-center items-center gap-2 glass-panel px-8 py-4 !rounded-full font-medium text-primary hover:bg-surface-hover transition-colors"
            >
              Learn More
            </Link>
          </FadeIn>
        </div>
      </section>

      <section className="px-6 py-24 relative z-10 w-full max-w-7xl mx-auto">
        <FadeIn delay={0.1} direction="up" className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-medium text-primary tracking-tight mb-4">Latest Insights</h2>
            <p className="text-secondary text-lg">Curated thoughts on design and technology.</p>
          </div>
          <Link href="/blog" className="hidden md:flex items-center gap-2 text-secondary hover:text-primary transition-colors glass-panel px-6 py-3 !rounded-full text-sm font-medium">
            View all <ArrowRight size={16} />
          </Link>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredPosts.map((post, i) => (
            <FadeIn key={post.id} delay={0.2 + (i * 0.1)} className="h-full">
              <Link href={`/blog/${post.slug}`} className="group glass-panel p-4 glass-panel-hover flex flex-col h-full">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] mb-6">
                  <Image 
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60"></div>
                  <div className="absolute bottom-4 left-4 glass-panel px-3 py-1.5 font-sans text-xs font-medium text-primary !rounded-full backdrop-blur-xl border border-white/20">
                    {post.category}
                  </div>
                </div>
                <div className="flex-grow flex flex-col px-2 pb-2">
                  <div className="text-secondary text-sm mb-3 font-medium">
                    {post.date}
                  </div>
                  <h3 className="text-2xl font-display font-medium text-primary mb-3 leading-snug tracking-tight">
                    {post.title}
                  </h3>
                  <p className="text-secondary line-clamp-2 leading-relaxed text-sm mb-6 font-light">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto pt-4 flex items-center text-primary font-medium text-sm">
                    <span>Read Article</span>
                    <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.4} className="mt-12 md:hidden">
          <Link href="/blog" className="flex justify-center items-center gap-2 glass-panel p-4 !rounded-full text-primary hover:bg-surface-hover transition-colors font-medium">
            View all insights <ArrowRight size={16} />
          </Link>
        </FadeIn>
      </section>
    </>
  );
}
