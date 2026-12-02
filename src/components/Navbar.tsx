import React from 'react';
import { Company } from '../types';
import { sanitizeText } from '../utils/security';
import { ThemeToggle } from './ThemeToggle';
import { SocialDock } from './SocialDock';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  company: Company;
  onNavigateHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ company, onNavigateHome }) => {
  const companyName = sanitizeText(company.name) || 'Soup';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/80 dark:border-stone-800/80 bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 min-w-0">
        {/* Brand / Logo */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="flex items-center gap-2.5 sm:gap-3 text-left group focus:outline-hidden cursor-pointer min-w-0"
          aria-label={`${companyName} Home`}
        >
          <BrandLogo companyName={companyName} />
          <div className="min-w-0">
            <div className="font-bold text-stone-950 dark:text-white tracking-tight flex items-center gap-2 text-sm sm:text-base min-w-0">
              <span dir="auto" className="truncate max-w-[120px] sm:max-w-[220px]">
                {companyName}
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-stone-200/70 dark:bg-stone-800 text-stone-600 dark:text-stone-400 shrink-0">
                Open Source
              </span>
            </div>
          </div>
        </button>

        {/* Right Nav actions */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          {/* Social Links Dock in Navbar */}
          <div className="hidden md:flex items-center">
            <SocialDock links={company.links} variant="navbar" />
          </div>

          <div className="h-4 w-px bg-stone-200 dark:bg-stone-800 hidden md:block" />

          {/* Theme / Appearance switcher */}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};
