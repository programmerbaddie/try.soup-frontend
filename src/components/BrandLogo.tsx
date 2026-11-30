import React from 'react';
import { sanitizeText } from '../utils/security';

interface BrandLogoProps {
  companyName: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ companyName }) => {
  const name = sanitizeText(companyName) || 'Soup';
  const isSoup = name.toLowerCase() === 'soup';

  if (isSoup) {
    // Official Soup Wall Mark: Terracotta rounded square with diagonal white slash
    return (
      <div className="w-9 h-9 rounded-xl overflow-hidden shadow-xs shrink-0 group-hover:scale-105 transition-transform">
        <svg viewBox="0 0 200 200" className="w-full h-full" role="img" aria-label="Soup Logo">
          <rect x="15" y="15" width="170" height="170" rx="36" ry="36" fill="#C0512D" />
          <line
            x1="55"
            y1="155"
            x2="145"
            y2="45"
            stroke="white"
            strokeWidth="24"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  // Elegant dynamic geometric monogram for hidden datasets (e.g. Acme Labs)
  return (
    <div className="w-9 h-9 rounded-xl bg-linear-to-br from-[#C0512D] via-orange-600 to-amber-600 flex items-center justify-center text-white shadow-xs shrink-0 group-hover:scale-105 transition-transform">
      <span className="font-mono font-extrabold text-base leading-none">
        {name.charAt(0).toUpperCase()}
      </span>
    </div>
  );
};
