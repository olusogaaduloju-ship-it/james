'use client';

import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { logoutAdmin } from '@/app/admin/actions';

export function SignOutButton() {
  const router = useRouter();

  const handleSignOut = async () => {
    await logoutAdmin();
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <button 
      onClick={handleSignOut}
      className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors w-full text-left"
    >
      <LogOut size={18} />
      <span className="font-medium text-sm">Sign Out</span>
    </button>
  );
}
