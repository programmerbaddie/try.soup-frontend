import React, { useState } from 'react';
import { Company } from '../types';
import { sanitizeText, splitParagraphs, isSafeEmail } from '../utils/security';
import { ArrowDown, Info, HelpCircle } from 'lucide-react';

interface HeroProps {
  company: Company;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ company, onExploreClick }) => {
  const [activePanel, setActivePanel] = useState<'none' | 'guide' | 'about'>('none');
  const showStatusGuide = activePanel === 'guide';
  const showFullAbout = activePanel === 'about';

  const companyName = sanitizeText(company.name) || 'Catalog';
  const tagline = sanitizeText(company.tagline);
  const aboutParagraphs = splitParagraphs(company.about);
  const contactEmail = sanitizeText(company.contact?.email);
  const safeEmail = isSafeEmail(contactEmail);

  return (
    <section className="relative pt-10 pb-12 sm:pt-16 sm:pb-16 border-b border-stone-200/80 dark:border-stone-800/80 overflow-hidden">
      {/* Decorative terracotta/amber aura */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-56 bg-linear-to-b from-[#C0512D]/10 via-amber-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl min-w-0">
          {/* Headline */}
          <h1
            dir="auto"
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-950 dark:text-white tracking-tight leading-[1.1] break-words-safe mb-5"
          >
            {companyName}
          </h1>

          {/* Subtitle / Tagline from data */}
          {tagline && (
            <p
              dir="auto"
              className="text-lg sm:text-xl text-stone-700 dark:text-stone-300 leading-relaxed font-normal break-words-safe mb-8"
            >
              {tagline}
            </p>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-950 text-white dark:bg-white dark:text-stone-950 font-semibold text-sm hover:opacity-90 transition-opacity shadow-sm cursor-pointer"
            >
              <span>Explore Projects</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setActivePanel(showStatusGuide ? 'none' : 'guide')}
              aria-expanded={showStatusGuide}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border font-medium text-sm transition-colors cursor-pointer ${
                showStatusGuide
                  ? 'border-amber-500/50 bg-amber-500/10 text-amber-900 dark:text-amber-200'
                  : 'border-stone-300 dark:border-stone-700 bg-white/60 dark:bg-stone-900/60 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200'
              }`}
            >
              <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>{showStatusGuide ? 'Hide Status Guide' : 'Can I use these today?'}</span>
            </button>

            {aboutParagraphs.length > 0 && (
              <button
                type="button"
                onClick={() => setActivePanel(showFullAbout ? 'none' : 'about')}
                aria-expanded={showFullAbout}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border font-medium text-sm transition-colors cursor-pointer ${
                  showFullAbout
                    ? 'border-stone-400 dark:border-stone-500 bg-stone-200/70 dark:bg-stone-800 text-stone-950 dark:text-white'
                    : 'border-stone-300 dark:border-stone-700 bg-white/60 dark:bg-stone-900/60 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200'
                }`}
              >
                <Info className="w-4 h-4 text-stone-600 dark:text-stone-400" />
                <span dir="auto">{showFullAbout ? 'Hide About' : `About ${companyName}`}</span>
              </button>
            )}
          </div>

          {/* Status Guide for Non-Technical Visitors */}
          {showStatusGuide && (
            <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/25 shadow-xs transition-all animate-fadeIn">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300 mb-3 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-amber-600" />
                Plain-English Project Status Guide
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white/90 dark:bg-stone-900/90 border border-emerald-500/20">
                  <div className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Released (Ready to use today)
                  </div>
                  <p className="text-stone-600 dark:text-stone-300">
                    Stable, tested software. Ready to install and use on your computer.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/90 dark:bg-stone-900/90 border border-amber-500/20">
                  <div className="font-bold text-amber-800 dark:text-amber-400 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    Beta (Usable in testing)
                  </div>
                  <p className="text-stone-600 dark:text-stone-300">
                    Functional working software available for early testing and research.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/90 dark:bg-stone-900/90 border border-sky-500/20">
                  <div className="font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-sky-500" />
                    In Development (Coming soon)
                  </div>
                  <p className="text-stone-600 dark:text-stone-300">
                    Currently under active construction; not yet available for general use.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/90 dark:bg-stone-900/90 border border-stone-400/20">
                  <div className="font-bold text-stone-700 dark:text-stone-400 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-stone-400" />
                    Archived (Reference only)
                  </div>
                  <p className="text-stone-600 dark:text-stone-300">
                    Historical project preserved for documentation and reference.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Expandable About Company Section */}
          {showFullAbout && aboutParagraphs.length > 0 && (
            <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-white/90 dark:bg-stone-900/90 border border-stone-200 dark:border-stone-800 shadow-sm transition-all animate-fadeIn">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2">
                About the Organization
              </div>
              <div className="space-y-3 text-sm text-stone-700 dark:text-stone-300 leading-relaxed break-words-safe">
                {aboutParagraphs.map((para, i) => (
                  <p key={i} dir="auto">
                    {para}
                  </p>
                ))}
              </div>
              {contactEmail && (
                <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex flex-wrap items-center gap-2 text-xs text-stone-600 dark:text-stone-400">
                  <span className="font-semibold text-stone-800 dark:text-stone-200">Contact:</span>
                  {safeEmail ? (
                    <a
                      href={`mailto:${contactEmail}`}
                      className="text-amber-700 dark:text-amber-400 hover:underline font-mono break-all"
                    >
                      {contactEmail}
                    </a>
                  ) : (
                    <span className="font-mono break-all">{contactEmail}</span>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
