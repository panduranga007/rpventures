'use client';

import { LogOut } from "lucide-react";
import { logoutAction } from "../actions/auth";

export function LogoutButton({ className, iconClassName }: { className?: string, iconClassName?: string }) {
  const handleLogout = async () => {
    try {
      await logoutAction();
    } catch (e) {
      // ignore redirect errors which are thrown by Next.js redirect() function
    }
    window.location.href = '/login';
  };

  return (
    <button 
      onClick={handleLogout}
      className={className} 
      title="Log Out"
    >
      <LogOut className={iconClassName} />
    </button>
  );
}
