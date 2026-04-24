'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function loginAction(passcode: string) {
  const correctPasscode = (process.env.DIRECTOR_PASSCODE || 'admin123').trim();
  const inputPasscode = passcode.trim();
  
  if (inputPasscode === correctPasscode) {
    const cookieStore = await cookies();
    cookieStore.set('director_auth', 'true', { 
      httpOnly: true, 
      secure: true,
      sameSite: 'none',
      maxAge: 60 * 60 * 24 * 7, // 1 week
      path: '/',
    });
    return { success: true };
  }
  return { success: false, error: 'Incorrect passcode' };
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('director_auth');
  redirect('/login');
}
