import Image from 'next/image';
import Link from 'next/link';
import { FadeIn } from '@/components/FadeIn';

export default function AboutPage() {
  return (
    <div className="px-6 py-28 max-w-7xl mx-auto w-full relative z-10 pt-40">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24 items-center">
        
        {/* Left Column: Image & Details */}
        <div className="space-y-8 shrink-0">
          <FadeIn direction="right" delay={0.1} className="glass-panel p-2">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-surface">
              <Image 
                src="https://picsum.photos/seed/portrait/800/1000" 
                alt="Portrait" 
                fill 
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent mix-blend-multiply"></div>
            </div>
          </FadeIn>
          
          <FadeIn direction="right" delay={0.2} className="glass-panel p-8">
            <h3 className="font-display text-xl text-primary pb-4 border-b border-border mb-6">Technical Stack</h3>
            <ul className="space-y-4 font-sans text-sm">
              <li className="flex justify-between items-baseline gap-4 text-secondary">
                <span className="text-primary font-medium">Framework</span>
                <span>Next.js 15</span>
              </li>
              <li className="flex justify-between items-baseline gap-4 text-secondary">
                <span className="text-primary font-medium">Styling</span>
                <span>Tailwind CSS</span>
              </li>
              <li className="flex justify-between items-baseline gap-4 text-secondary">
                <span className="text-primary font-medium">Animations</span>
                <span>Motion</span>
              </li>
            </ul>
          </FadeIn>
        </div>

        {/* Right Column: Bio & CTA */}
        <div className="lg:pt-10">
          <FadeIn direction="up" delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface backdrop-blur-md mb-8 text-sm font-medium text-secondary">
              About the Author
            </div>
          </FadeIn>
          <FadeIn direction="up" delay={0.2}>
            <h1 className="text-5xl md:text-7xl lg:text-[5rem] font-display font-medium text-primary mb-8 leading-[1.1] tracking-tight">
              Designing for the <br/><span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-300 to-gray-600">Spatial Era.</span>
            </h1>
          </FadeIn>
          
          <FadeIn direction="up" delay={0.3} className="space-y-6 text-lg text-secondary font-light leading-relaxed mb-16">
            <p>
              I am a digital artisan focused on crafting experiences that transcend flat screens. My work explores the boundaries of glassmorphism, depth, and spatial interaction models.
            </p>
            <p>
              The era of rigid, opaque components is ending. We are moving towards interfaces that feel contextual, translucent, and deeply integrated with their environments. This journal documents that transition.
            </p>
            <p>
              Every pixel, animation, and shadow serves a purpose—guiding the eye and creating a sense of physical presence in a digital space.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.4}>
            <div className="glass-panel p-10 relative overflow-hidden group">
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-[80px] group-hover:bg-white/10 transition-colors"></div>
              <h3 className="text-3xl font-display font-medium mb-4 relative z-10 text-primary tracking-tight">Let&apos;s Collaborate</h3>
              <p className="text-secondary mb-8 max-w-sm text-sm leading-relaxed relative z-10">
                Available for ambitious projects that demand pixel-perfect precision and innovative design systems.
              </p>
              <Link 
                href="/contact"
                className="inline-block bg-primary text-black font-medium px-8 py-3 rounded-full hover:scale-105 transition-transform relative z-10"
              >
                Start a Conversation
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
