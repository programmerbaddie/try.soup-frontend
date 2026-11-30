import React, { useState } from 'react';
import { Project } from '../types';
import { sanitizeText, getStatusBadge, isSafeUrl, hasValue } from '../utils/security';
import { getSocialBrand } from './BrandIcons';
import {
  Terminal,
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  Sparkles,
  BookOpen,
  Globe,
  Shield,
} from 'lucide-react';

interface ProjectSpotlightProps {
  project: Project;
  onOpenDetail: (id: string) => void;
}

export const ProjectSpotlight: React.FC<ProjectSpotlightProps> = ({
  project,
  onOpenDetail,
}) => {
  const [copied, setCopied] = useState(false);

  const id = sanitizeText(project.id);
  const name = sanitizeText(project.name);
  const tagline = sanitizeText(project.tagline);
  const summary = sanitizeText(project.summary);
  const installCmd = sanitizeText(project.install);
  const category = sanitizeText(project.category);
  const statusInfo = getStatusBadge(project.status);
  const license = sanitizeText(project.license);

  const copyInstall = () => {
    if (!installCmd) return;
    navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validHighlights = (project.highlights || []).filter(
    (h) => hasValue(h.value) || hasValue(h.label)
  );

  const validFeatures = (project.features || []).filter(
    (f) => hasValue(f.title) || hasValue(f.text)
  );

  const validLinks = (project.links || []).filter(
    (l) => hasValue(l.label) && isSafeUrl(l.url)
  );

  return (
    <div className="relative mb-10 overflow-hidden rounded-3xl border border-stone-300/80 dark:border-stone-800 bg-white/80 dark:bg-stone-900/90 shadow-sm backdrop-blur-xs">
      {/* Subtle top accent gradient */}
      <div className="h-1.5 w-full bg-linear-to-r from-amber-500 via-orange-500 to-amber-600" />

      <div className="p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Story, Summary, Highlights */}
          <div className="lg:col-span-7 min-w-0">
            {/* Spotlight Badges */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/25">
                <Sparkles className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                Featured Flagship
              </span>

              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${statusInfo.badgeClass}`}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
                </span>
                <span>{statusInfo.label}</span>
              </span>

              <span className="text-xs font-medium text-stone-600 dark:text-stone-300 bg-stone-100 dark:bg-stone-800 px-2.5 py-1 rounded-full">
                {statusInfo.usageToday}
              </span>

              {category && (
                <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                  {category}
                </span>
              )}
            </div>

            {/* Name */}
            <h3 className="text-2xl sm:text-4xl font-extrabold text-stone-950 dark:text-white tracking-tight break-words-safe mb-2">
              <a
                href={`#/projects/${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenDetail(id);
                }}
                className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
              >
                {name}
              </a>
            </h3>

            {/* Tagline */}
            {tagline && (
              <p className="text-base sm:text-lg font-medium text-amber-700 dark:text-amber-400 mb-4 break-words-safe">
                {tagline}
              </p>
            )}

            {/* Summary */}
            {summary && (
              <p className="text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed break-words-safe mb-6">
                {summary}
              </p>
            )}

            {/* Key Features preview */}
            {validFeatures.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                {validFeatures.slice(0, 4).map((f, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 p-2.5 rounded-xl bg-stone-50 dark:bg-stone-950/50 border border-stone-200/60 dark:border-stone-800/60 text-xs"
                  >
                    <span className="text-emerald-500 font-bold">✓</span>
                    <div className="min-w-0">
                      <div className="font-semibold text-stone-900 dark:text-white truncate">
                        {f.title}
                      </div>
                      <div className="text-stone-500 dark:text-stone-400 line-clamp-1">
                        {f.text}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onOpenDetail(id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-950 text-white dark:bg-white dark:text-stone-950 font-semibold text-xs sm:text-sm hover:opacity-90 transition-opacity shadow-sm cursor-pointer"
              >
                <span>Full Project Details & Reference</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {validLinks.slice(0, 3).map((l, i) => {
                const brand = getSocialBrand(l.label || '', l.url || '');
                const Icon = brand ? brand.icon : ExternalLink;
                return (
                  <a
                    key={i}
                    href={l.url!}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 hover:bg-stone-50 dark:hover:bg-stone-700/60 text-stone-700 dark:text-stone-300 text-xs font-medium transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{l.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right 5 Columns: Terminal Box & Metrics */}
          <div className="lg:col-span-5 w-full space-y-4">
            {/* Install terminal widget */}
            {installCmd && (
              <div className="rounded-2xl bg-stone-950 text-white p-5 border border-stone-800 shadow-md">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-800/80">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    <span className="ml-2 text-[11px] font-mono text-stone-400">
                      quick install
                    </span>
                  </div>

                  <button
                    onClick={copyInstall}
                    className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer"
                    title="Copy command"
                    aria-label="Copy command"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                <div className="font-mono text-xs text-amber-300 select-all break-all bg-stone-900/90 p-3 rounded-xl border border-stone-800/60">
                  <span className="text-stone-500 select-none">$ </span>
                  {installCmd}
                </div>
              </div>
            )}

            {/* Metrics Grid */}
            {validHighlights.length > 0 && (
              <div className="grid grid-cols-2 gap-2.5">
                {validHighlights.map((h, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-2xl bg-stone-50 dark:bg-stone-950/70 border border-stone-200/80 dark:border-stone-800/80"
                  >
                    <div className="text-lg sm:text-xl font-mono font-extrabold text-stone-950 dark:text-white break-words-safe">
                      {h.value}
                    </div>
                    <div className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 break-words-safe">
                      {h.label}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Metadata Footer: License & ID */}
            <div className="flex items-center justify-between text-xs text-stone-500 px-1 font-mono">
              <span>id: {id}</span>
              {license && <span>{license}</span>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
