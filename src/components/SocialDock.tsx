import React from 'react';
import { CompanyLink } from '../types';
import { isSafeUrl, sanitizeText } from '../utils/security';
import { getSocialBrand, GithubIcon } from './BrandIcons';
import { ExternalLink, Globe } from 'lucide-react';

interface SocialDockProps {
  links: CompanyLink[] | null | undefined;
  variant?: 'navbar' | 'section';
}

export const SocialDock: React.FC<SocialDockProps> = ({ links, variant = 'navbar' }) => {
  if (!links || links.length === 0) return null;

  const validLinks = links.filter((l) => isSafeUrl(l.url));
  if (validLinks.length === 0) return null;

  if (variant === 'navbar') {
    return (
      <div className="flex items-center gap-1">
        {validLinks.map((link, idx) => {
          const label = sanitizeText(link.label) || 'Link';
          const brand = getSocialBrand(label, link.url || '');
          const Icon = brand ? brand.icon : Globe;

          return (
            <a
              key={idx}
              href={link.url!}
              target="_blank"
              rel="noreferrer noopener"
              title={`${label} (${brand?.tag || 'Official Link'})`}
              aria-label={label}
              className={`p-2 rounded-lg text-stone-500 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-stone-800/60 transition-colors ${
                brand?.hoverColor || 'hover:text-stone-900 dark:hover:text-white'
              }`}
            >
              <Icon className="w-4 h-4" />
            </a>
          );
        })}
      </div>
    );
  }

  // Section variant: A sleek, modern developer community dock
  return (
    <section className="py-12 border-t border-stone-200/80 dark:border-stone-800/80 bg-stone-100/40 dark:bg-stone-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
              Connect & Community
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-stone-950 dark:text-white">
              Official Channels & Developer Discussion
            </h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
              Follow releases, discuss training recipes, and collaborate directly with the team.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {validLinks.map((link, idx) => {
            const label = sanitizeText(link.label) || 'Community Link';
            const brand = getSocialBrand(label, link.url || '');
            const Icon = brand ? brand.icon : Globe;

            return (
              <a
                key={idx}
                href={link.url!}
                target="_blank"
                rel="noreferrer noopener"
                className={`group p-4 rounded-2xl bg-white dark:bg-stone-900/90 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs hover:shadow-xs transition-all duration-200 flex flex-col justify-between ${
                  brand?.hoverColor || 'hover:border-stone-300 dark:hover:border-stone-700'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-8 h-8 rounded-xl bg-stone-100 dark:bg-stone-800 flex items-center justify-center text-stone-700 dark:text-stone-300 group-hover:scale-105 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-stone-400 opacity-40 group-hover:opacity-100 transition-opacity" />
                </div>

                <div>
                  <div className="text-sm font-semibold text-stone-950 dark:text-white truncate">
                    {label}
                  </div>
                  <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 truncate">
                    {brand?.tag || 'Official Link'}
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};
