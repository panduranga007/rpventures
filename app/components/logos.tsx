import React from 'react';

export const DelvinoLogo = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Outer boundary footprint (isometric) */}
    <path d="M6 6H24C35.0457 6 44 14.9543 44 26C44 37.0457 35.0457 46 24 46H6V6Z" fill="currentColor" fillOpacity="0.2"/>
    {/* Inner heavy structural core */}
    <path d="M18 18H24C28.4183 18 32 21.5817 32 26C32 30.4183 28.4183 34 24 34H18V18Z" fill="currentColor"/>
    {/* Top-left isometric bevel bridge */}
    <path d="M6 6H18L30 18H18L6 6Z" fill="white" fillOpacity="0.3"/>
    {/* Bottom-left isometric bevel shadow bridge */}
    <path d="M6 46H18L30 34H18L6 46Z" fill="black" fillOpacity="0.15"/>
  </svg>
);

export const SolLogo = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Leading forward chevron (Consulting/Advisory growth) */}
    <path d="M22 8H32L46 24L32 40H22L36 24Z" fill="currentColor" />
    {/* Trailing overlapping support chevron */}
    <path d="M6 8H16L30 24L16 40H6L20 24Z" fill="currentColor" fillOpacity="0.4" />
  </svg>
);
