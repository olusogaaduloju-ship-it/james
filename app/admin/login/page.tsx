'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FadeIn } from '@/components/FadeIn';
import { loginAdmin } from '../actions';
import { Loader2, CheckCircle2 } from 'lucide-react';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const result = await loginAdmin(email, password);

      if (!result.success) {
        setError(result.error || 'Login failed');
        setLoading(false);
      } else {
        setSuccess(true);
        setTimeout(() => {
          router.push('/admin');
          router.refresh();
        }, 800); // Wait for success animation
      }
    } catch (err) {
      setError('An unexpected error occurred during login.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-6">
      <div className="fixed inset-0 z-0 bg-breathing pointer-events-none"></div>
      <FadeIn delay={0.1} className="w-full max-w-md z-10 relative">
        <div className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden">
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-white/5 blur-[120px] pointer-events-none"></div>
          
          <h1 className="text-3xl font-display font-medium text-primary mb-2 tracking-tight">Admin Login</h1>
          <p className="text-secondary text-sm mb-8 font-light">Enter your credentials to access the portal.</p>
          
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}
          
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-secondary mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading || success}
                className="w-full bg-black/30 border border-border rounded-xl py-3 px-4 text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-white/30 transition-colors shadow-inner disabled:opacity-50"
                placeholder="admin@example.com"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-secondary mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading || success}
                className="w-full bg-black/30 border border-border rounded-xl py-3 px-4 text-sm text-primary placeholder:text-secondary/50 focus:outline-none focus:border-white/30 transition-colors shadow-inner disabled:opacity-50"
                placeholder="••••••••"
              />
            </div>
            
            <button
              type="submit"
              disabled={loading || success}
              className={`w-full py-3 rounded-xl transition-all font-medium text-sm flex justify-center items-center gap-2 mt-2 shadow-lg ${
                success 
                  ? 'bg-green-500 text-white scale-[1.02]' 
                  : 'bg-primary text-black hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100'
              }`}
            >
              {success ? (
                <>
                  <CheckCircle2 className="w-5 h-5 animate-in zoom-in duration-300" />
                  Success
                </>
              ) : loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Authenticating...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>
        </div>
      </FadeIn>
    </div>
  );
}
