import React, { useState } from 'react';
import { Company, Project } from '../types';
import { sanitizeText, splitParagraphs } from '../utils/security';
import { Sparkles, ArrowDown, Info, CheckCircle2, Clock, FolderGit2, HelpCircle } from 'lucide-react';

interface HeroProps {
  company: Company;
  projects: Project[];
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ company, projects, onExploreClick }) => {
  const [showFullAbout, setShowFullAbout] = useState(false);
  const [showStatusGuide, setShowStatusGuide] = useState(false);

  const companyName = sanitizeText(company.name) || 'Catalog';
  const tagline = sanitizeText(company.tagline) || 'Explore open-source tools and projects.';
  const aboutParagraphs = splitParagraphs(company.about);

  // Derive dynamic stats from loaded data (100% data-driven)
  const totalCount = projects.length;
  const readyTodayCount = projects.filter((p) => {
    const s = sanitizeText(p.status).toLowerCase();
    return s === 'released';
  }).length;

  const inProgressCount = projects.filter((p) => {
    const s = sanitizeText(p.status).toLowerCase();
    return s === 'beta' || s === 'in_development';
  }).length;

  const uniqueCategories = Array.from(
    new Set(projects.map((p) => sanitizeText(p.category)).filter(Boolean))
  );

  return (
    <section className="relative pt-8 pb-12 sm:pt-14 sm:pb-16 border-b border-stone-200/80 dark:border-stone-800/80 overflow-hidden">
      {/* Decorative gradient aura */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-56 bg-linear-to-b from-amber-500/10 via-orange-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* Top Pill / Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-300 text-xs font-semibold tracking-wide mb-5">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>Open Source Ecosystem</span>
            <span className="w-1 h-1 rounded-full bg-amber-500" />
            <span>{totalCount} {totalCount === 1 ? 'Project' : 'Projects'}</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-950 dark:text-white tracking-tight leading-[1.15] break-words-safe mb-4">
            {companyName}
          </h1>

          {/* Subtitle / Tagline from data */}
          <p className="text-lg sm:text-xl text-stone-700 dark:text-stone-300 leading-relaxed font-normal break-words-safe mb-6">
            {tagline}
          </p>

          {/* 3 Dynamic Data-Driven Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-7">
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/70 dark:bg-stone-900/70 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-stone-950 dark:text-white">
                  {readyTodayCount} Ready Today
                </div>
                <div className="text-xs text-stone-600 dark:text-stone-400">
                  Stable & released tools
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/70 dark:bg-stone-900/70 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs">
              <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-stone-950 dark:text-white">
                  {inProgressCount} In Active Progress
                </div>
                <div className="text-xs text-stone-600 dark:text-stone-400">
                  Beta & upcoming work
                </div>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/70 dark:bg-stone-900/70 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs">
              <FolderGit2 className="w-4 h-4 text-sky-600 dark:text-sky-400 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-stone-950 dark:text-white truncate">
                  {uniqueCategories.length} Categories
                </div>
                <div className="text-xs text-stone-600 dark:text-stone-400 truncate">
                  {uniqueCategories.slice(0, 2).join(', ') || 'All disciplines'}
                </div>
              </div>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onExploreClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-950 text-white dark:bg-white dark:text-stone-950 font-semibold text-sm hover:opacity-90 transition-opacity shadow-sm cursor-pointer"
            >
              <span>Explore All Projects</span>
              <ArrowDown className="w-4 h-4" />
            </button>

            <button
              onClick={() => setShowStatusGuide(!showStatusGuide)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white/50 dark:bg-stone-900/50 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 font-medium text-sm transition-colors cursor-pointer"
              title="Learn which projects are ready to use"
            >
              <HelpCircle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>{showStatusGuide ? 'Hide Usability Guide' : 'Can I use these today?'}</span>
            </button>

            {aboutParagraphs.length > 0 && (
              <button
                onClick={() => setShowFullAbout(!showFullAbout)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white/50 dark:bg-stone-900/50 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 font-medium text-sm transition-colors cursor-pointer"
              >
                <Info className="w-4 h-4 text-stone-600 dark:text-stone-400" />
                <span>{showFullAbout ? 'Hide About' : `About ${companyName}`}</span>
              </button>
            )}
          </div>

          {/* Quick Usability Guide for Non-Technical Evaluators */}
          {showStatusGuide && (
            <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-amber-500/10 border border-amber-500/25 shadow-xs transition-all animate-fadeIn">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-3 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-amber-600" />
                Quick Guide: Understanding Project Statuses
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-white/80 dark:bg-stone-900/80 border border-emerald-500/20">
                  <div className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Released (Ready to use today)
                  </div>
                  <p className="text-stone-600 dark:text-stone-300">
                    Stable, tested software. You can install and use it right now on your machine.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/80 dark:bg-stone-900/80 border border-amber-500/20">
                  <div className="font-bold text-amber-700 dark:text-amber-400 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    Beta (Usable in testing)
                  </div>
                  <p className="text-stone-600 dark:text-stone-300">
                    Functional working software available for early testing and experimental workflows.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/80 dark:bg-stone-900/80 border border-sky-500/20">
                  <div className="font-bold text-sky-700 dark:text-sky-400 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-sky-500" />
                    In Development (Coming soon)
                  </div>
                  <p className="text-stone-600 dark:text-stone-300">
                    Currently under active construction by the engineering team; not yet published for general use.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-white/80 dark:bg-stone-900/80 border border-stone-400/20">
                  <div className="font-bold text-stone-700 dark:text-stone-400 flex items-center gap-1.5 mb-1">
                    <span className="w-2 h-2 rounded-full bg-stone-400" />
                    Archived (Reference only)
                  </div>
                  <p className="text-stone-600 dark:text-stone-300">
                    Historical or completed project preserved for public reference.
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
                  <p key={i}>{para}</p>
                ))}
              </div>
              {company.contact?.email && (
                <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400">
                  <span className="font-semibold text-stone-800 dark:text-stone-200">Contact:</span>
                  <a
                    href={`mailto:${company.contact.email}`}
                    className="text-amber-600 dark:text-amber-400 hover:underline font-mono"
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
