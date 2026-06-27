import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPostBySlug } from '@/lib/data';
import { ArrowLeft } from 'lucide-react';
import { FadeIn } from '@/components/FadeIn';

export const dynamic = 'force-dynamic';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-4xl mx-auto px-6 py-24 md:py-32 w-full relative z-10 pt-32">
      <FadeIn delay={0.1}>
        <Link href="/blog" className="inline-flex items-center gap-2 text-secondary hover:text-primary transition-colors mb-12 glass-panel px-5 py-2.5 !rounded-full text-sm font-medium w-fit">
          <ArrowLeft size={16} /> Back to Journal
        </Link>
      </FadeIn>

      <header className="mb-16 text-left">
        <FadeIn delay={0.2} direction="up">
          <div className="flex flex-wrap items-center gap-4 text-sm mb-6 text-secondary font-medium tracking-wide">
            <span className="text-primary glass-panel px-4 py-1.5 !rounded-full">{post.category}</span>
            <span>&middot;</span>
            <span>{post.date}</span>
            <span>&middot;</span>
            <span>{post.readTime}</span>
          </div>
        </FadeIn>
        <FadeIn delay={0.3} direction="up">
          <h1 className="text-5xl md:text-7xl font-display font-medium text-primary mb-8 leading-tight tracking-tight">
            {post.title}
          </h1>
        </FadeIn>
        <FadeIn delay={0.4} direction="up">
          <p className="text-2xl text-secondary font-light max-w-3xl leading-relaxed">
            {post.excerpt}
          </p>
        </FadeIn>
      </header>

      <FadeIn delay={0.5} direction="up">
        <div className="relative aspect-[21/9] w-full overflow-hidden glass-panel p-2 mb-20">
          <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden">
            <Image 
              src={post.imageUrl}
              alt={post.title}
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </FadeIn>

      <div className="prose prose-lg prose-invert max-w-3xl mx-auto prose-p:text-secondary prose-p:leading-relaxed prose-headings:font-display prose-headings:text-primary prose-headings:font-medium prose-a:text-primary hover:prose-a:text-white/70 prose-p:font-light">
        <FadeIn delay={0.1} direction="up">
          <p className="text-xl text-primary font-medium leading-relaxed mb-8">{post.content.charAt(0)}{post.content.substring(1).split('.')[0]}.</p>
          <p>{post.content.substring(post.content.indexOf('.') + 1)}</p>
        </FadeIn>
        <FadeIn delay={0.2} direction="up">
          <p>
            As we navigate the complexities of this topic, it&apos;s essential to remember that true understanding often comes not from immediate answers, but from sitting with the right questions. The pursuit of clarity is a journey—one that requires patience, observation, and an openness to unexpected perspectives.
          </p>
        </FadeIn>
        <FadeIn delay={0.3} direction="up">
          <h2 className="text-3xl mt-16 mb-8 tracking-tight">The Turning Point</h2>
          <p>
            Often, a shift in perspective occurs precisely when we stop trying to force an outcome. When we allow ourselves the space to simply observe, without the immediate pressure to define or control, we create room for genuine insight to emerge.
          </p>
        </FadeIn>
      </div>

      <FadeIn delay={0.4} direction="up">
        <footer className="max-w-3xl mx-auto mt-24 pt-12 border-t border-border flex items-center justify-between">
          <div className="flex items-center gap-6 glass-panel p-4 !rounded-full pr-8">
            <div className="w-14 h-14 rounded-full overflow-hidden relative border border-border bg-surface">
              <Image 
                src="https://picsum.photos/seed/portrait/100/100" 
                fill 
                alt={post.author}
                className="object-cover" 
              />
            </div>
            <div>
              <div className="text-xs font-medium text-secondary mb-1 uppercase tracking-widest">Written by</div>
              <div className="font-display font-medium text-primary text-lg">{post.author}</div>
            </div>
          </div>
        </footer>
      </FadeIn>
    </article>
  );
}
