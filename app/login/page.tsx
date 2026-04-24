'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { loginAction } from '@/app/actions/auth';
import { Lock, ArrowRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [passcode, setPasscode] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await loginAction(passcode);
      if (result.success) {
        // Force a hard navigation to ensure the cookie is present and middleware is evaluated fresh
        window.location.href = '/';
      } else {
        setError(result.error || 'Authentication failed');
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-sans relative">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-slate-900 overflow-hidden z-0">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-500 via-slate-900 to-black"></div>
      </div>

      <div className="relative z-10 w-full max-w-sm">
        <div className="bg-white rounded-3xl shadow-2xl p-8 border border-white/20">
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-slate-900/50">
            <Lock className="w-8 h-8 text-white" />
          </div>
          
          <div className="text-center mb-8">
            <h1 className="text-2xl font-black text-slate-900 mb-2">Director Access</h1>
            <p className="text-sm text-slate-500">Enter your passcode to access the Master Hub and internal tools.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter Passcode..."
                className="w-full px-5 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:outline-none focus:border-slate-900 focus:ring-0 text-center font-bold text-lg transition-colors placeholder:font-medium placeholder:text-sm"
                autoFocus
                suppressHydrationWarning
              />
              {error && (
                <p className="text-red-500 text-xs font-bold mt-3 text-center bg-red-50 p-2 rounded-lg">{error}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading || !passcode}
              className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl shadow-lg hover:bg-slate-800 hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:hover:translate-y-0 flex justify-center items-center gap-2"
            >
              {isLoading ? 'Verifying...' : 'Access Hub'}
              {!isLoading && <ArrowRight className="w-5 h-5" />}
            </button>
          </form>
        </div>

        <div className="mt-8 flex justify-center gap-6 text-sm">
           <Link href="/delvino" className="text-slate-400 hover:text-white font-medium flex items-center gap-1 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Go to Delvino
           </Link>
           <Link href="/sol" className="text-slate-400 hover:text-white font-medium flex items-center gap-1 transition-colors">
              Go to SOL <ArrowRight className="w-4 h-4" />
           </Link>
        </div>
      </div>
    </div>
  );
}
