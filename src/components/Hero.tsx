import React, { useState } from 'react';
import { Company } from '../types';
import { sanitizeText, splitParagraphs, isSafeUrl } from '../utils/security';
import { Sparkles, ArrowDown, ChevronRight, Info, CheckCircle2, ShieldCheck, Cpu } from 'lucide-react';

interface HeroProps {
  company: Company;
  projectCount: number;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ company, projectCount, onExploreClick }) => {
  const [showFullAbout, setShowFullAbout] = useState(false);
  const companyName = sanitizeText(company.name) || 'Soup';
  const tagline = sanitizeText(company.tagline) || 'Open-source tools to teach, check, run and protect AI models on your own hardware.';
  const aboutParagraphs = splitParagraphs(company.about);

  return (
    <section className="relative pt-8 pb-12 sm:pt-14 sm:pb-16 border-b border-stone-200/80 dark:border-stone-800/80 overflow-hidden">
      {/* Subtle decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-56 bg-linear-to-b from-amber-500/10 via-orange-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Top Pill / Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 text-xs font-semibold tracking-wide mb-5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>Open-Source AI Ecosystem</span>
            <span className="w-1 h-1 rounded-full bg-amber-500" />
            <span>{projectCount} Projects</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-950 dark:text-white tracking-tight leading-[1.15] break-words-safe mb-4">
            {companyName}
          </h1>

          {/* Subtitle / Tagline */}
          <p className="text-lg sm:text-xl text-stone-700 dark:text-stone-300 leading-relaxed font-normal break-words-safe mb-6">
            {tagline}
          </p>

          {/* 3 Quick Value Pillars for Non-Tech Readers */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/60 dark:bg-stone-900/60 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs">
              <Cpu className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-stone-900 dark:text-white">Train & Fine-Tune</div>
                <div className="text-[11px] text-stone-500 dark:text-stone-400">On your laptop or GPU</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/60 dark:bg-stone-900/60 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-stone-900 dark:text-white">Verify Quality</div>
                <div className="text-[11px] text-stone-500 dark:text-stone-400">Check model accuracy</div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white/60 dark:bg-stone-900/60 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-sky-600 dark:text-sky-400 mt-0.5 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-stone-900 dark:text-white">Run & Protect</div>
                <div className="text-[11px] text-stone-500 dark:text-stone-400">Desktop apps & agent safety</div>
              </div>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onExploreClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 text-white dark:bg-white dark:text-stone-950 font-semibold text-sm hover:opacity-90 transition-opacity shadow-sm cursor-pointer"
            >
              <span>Explore All Projects</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            {aboutParagraphs.length > 0 && (
              <button
                onClick={() => setShowFullAbout(!showFullAbout)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white/50 dark:bg-stone-900/50 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 font-medium text-sm transition-colors cursor-pointer"
              >
                <Info className="w-4 h-4 text-stone-500" />
                <span>{showFullAbout ? 'Hide About' : `About ${companyName}`}</span>
              </button>
            )}
          </div>

          {/* Expandable About Company Section */}
          {showFullAbout && aboutParagraphs.length > 0 && (
            <div className="mt-6 p-5 rounded-2xl bg-white/80 dark:bg-stone-900/80 border border-stone-200 dark:border-stone-800 shadow-sm transition-all animate-fadeIn">
              <div className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
                About the Company
              </div>
              <div className="space-y-3 text-sm text-stone-700 dark:text-stone-300 leading-relaxed break-words-safe">
                {aboutParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              {company.contact?.email && (
                <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400">
                  <span className="font-semibold">Contact:</span>
                  <a
                    href={`mailto:${company.contact.email}`}
                    className="text-amber-600 dark:text-amber-400 hover:underline"
                  >
                    {company.contact.email}
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
