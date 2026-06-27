import { getPosts } from '@/lib/data';
import { FadeIn } from '@/components/FadeIn';
import { BlogListClient } from '@/components/BlogListClient';

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="px-6 py-28 max-w-7xl mx-auto w-full relative z-10 pt-40">
      <div className="max-w-3xl mb-16">
        <FadeIn delay={0.1}>
          <h1 className="text-5xl md:text-7xl font-display font-medium text-primary mb-6 tracking-tight">The Journal</h1>
        </FadeIn>
        <FadeIn delay={0.2}>
          <p className="text-xl text-secondary font-light leading-relaxed">
            Explorations in spatial design, engineering, and digital culture.
          </p>
        </FadeIn>
      </div>

      <BlogListClient posts={posts} />
    </div>
  );
}
