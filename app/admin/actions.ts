'use server';

import { cookies } from 'next/headers';

export async function loginAdmin(email: string, password: string) {
  if (email === 'olusoga.aduloju@gmail.com' && password === 'michael@2006') {
    (await cookies()).set('admin_authenticated', 'true', {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      partitioned: true,
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    return { success: true };
  }
  return { success: false, error: 'Invalid credentials' };
}

export async function logoutAdmin() {
  (await cookies()).delete('admin_authenticated');
}
