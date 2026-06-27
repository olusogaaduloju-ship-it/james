import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-border mt-auto relative z-10 bg-canvas overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="max-w-7xl mx-auto py-16 px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="font-display text-2xl font-medium tracking-tight text-primary mb-4 block">
              visionary.
            </Link>
            <p className="max-w-sm text-secondary text-sm leading-relaxed">
              Elevating digital experiences through spatial design principles, pristine typography, and intentional aesthetics.
            </p>
          </div>
          
          <div>
            <h4 className="font-medium text-primary mb-6 text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-4 text-sm text-secondary">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
              <li><Link href="/blog" className="hover:text-primary transition-colors">Journal</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-medium text-primary mb-6 text-sm uppercase tracking-wider">Social</h4>
            <ul className="space-y-4 text-sm text-secondary">
              <li><a href="#" className="hover:text-primary transition-colors">Twitter (X)</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center text-xs text-secondary">
          <p>&copy; {new Date().getFullYear()} Visionary. All rights reserved.</p>
          <div className="space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
