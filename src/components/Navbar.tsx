import React from 'react';
import { Company } from '../types';
import { sanitizeText } from '../utils/security';
import { ThemeToggle } from './ThemeToggle';
import { SocialDock } from './SocialDock';
import { BrandLogo } from './BrandLogo';
import { Layers } from 'lucide-react';

interface NavbarProps {
  company: Company;
  activeProjectId?: string | null;
  onNavigateHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ company, activeProjectId, onNavigateHome }) => {
  const companyName = sanitizeText(company.name) || 'Soup';

  return (
    <header className="sticky top-0 z-40 w-full border-b border-stone-200/80 dark:border-stone-800/80 bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand / Logo */}
        <button
          onClick={onNavigateHome}
          className="flex items-center gap-3 text-left group focus:outline-hidden cursor-pointer"
          aria-label={`${companyName} Home`}
        >
          <BrandLogo companyName={companyName} />
          <div>
            <div className="font-bold text-stone-950 dark:text-white tracking-tight flex items-center gap-2 text-base">
              <span>{companyName}</span>
              <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-stone-200/70 dark:bg-stone-800 text-stone-600 dark:text-stone-400">
                Open Source
              </span>
            </div>
          </div>
        </button>

        {/* Right Nav actions */}
        <div className="flex items-center gap-2 sm:gap-4">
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
