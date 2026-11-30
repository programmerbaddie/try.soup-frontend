import React, { useState } from 'react';
import { Project } from '../types';
import { sanitizeText, getStatusBadge, hasValue, isSafeUrl } from '../utils/security';
import { getSocialBrand } from './BrandIcons';
import { Copy, Check, ArrowRight, Terminal, Sparkles, Users, ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onOpenDetail: (id: string) => void;
  onTagClick?: (tag: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onOpenDetail,
  onTagClick,
}) => {
  const [copied, setCopied] = useState(false);

  const id = sanitizeText(project.id);
  const name = sanitizeText(project.name);
  const tagline = sanitizeText(project.tagline);
  const summary = sanitizeText(project.summary);
  const audience = sanitizeText(project.audience);
  const category = sanitizeText(project.category);
  const statusNote = sanitizeText(project.status_note);
  const installCmd = sanitizeText(project.install);
  const license = sanitizeText(project.license);
  const statusInfo = getStatusBadge(project.status);

  // Filter valid highlights
  const validHighlights = (project.highlights || []).filter(
    (h) => hasValue(h.value) || hasValue(h.label)
  );

  // Filter valid tags
  const validTags = (project.tags || []).map(sanitizeText).filter(Boolean);

  // Filter valid direct quick-links (Docs, GitHub, PyPI, Paper)
  const quickLinks = (project.links || []).filter(
    (l) => hasValue(l.label) && isSafeUrl(l.url)
  );

  const copyInstall = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!installCmd) return;
    navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article
      id={`project-${id}`}
      className="group relative rounded-2xl p-5 sm:p-6 transition-all duration-200 border border-stone-200/90 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-2xs hover:shadow-md hover:border-amber-500/40 dark:hover:border-amber-500/40 flex flex-col justify-between min-w-0"
    >
      <div className="min-w-0">
        {/* Top Meta: Live Status Beacon & Category */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            {/* Status Pill with Pulsing Beacon */}
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${statusInfo.badgeClass}`}
            >
              <span className="relative flex h-1.5 w-1.5">
                {statusInfo.category === 'released' && (
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
                )}
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-current" />
              </span>
              <span>{statusInfo.label}</span>
            </span>

            {/* "Can be used today?" indicator */}
            <span className="text-[11px] font-medium text-stone-600 dark:text-stone-300 bg-stone-100 dark:bg-stone-800/80 px-2.5 py-0.5 rounded-full">
              {statusInfo.usageToday}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {project.featured && (
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-500/15 text-amber-800 dark:text-amber-300">
                <Sparkles className="w-2.5 h-2.5" />
                Featured
              </span>
            )}
            {category && (
              <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
                {category}
              </span>
            )}
          </div>
        </div>

        {/* Project Title */}
        <h3 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white tracking-tight break-words-safe mb-1.5 min-w-0">
          <a
            href={`#/projects/${id}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenDetail(id);
            }}
            className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors focus:outline-hidden"
          >
            {name}
          </a>
        </h3>

        {/* Tagline */}
        {tagline && (
          <p className="text-xs sm:text-sm font-medium text-amber-700 dark:text-amber-400/95 break-words-safe mb-3 min-w-0">
            {tagline}
          </p>
        )}

        {/* Status note if present */}
        {statusNote && (
          <div className="text-[11px] font-mono text-stone-600 dark:text-stone-400 bg-stone-50 dark:bg-stone-950/60 px-2.5 py-1 rounded-md border border-stone-200/50 dark:border-stone-800/50 mb-3 break-words-safe min-w-0">
            <span className="font-semibold text-stone-800 dark:text-stone-200">Note: </span>
            {statusNote}
          </div>
        )}

        {/* Summary (Plain text for non-technical readers) */}
        {summary && (
          <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed break-words-safe mb-4 min-w-0">
            {summary}
          </p>
        )}

        {/* Audience */}
        {audience && (
          <div className="flex items-start gap-1.5 text-xs text-stone-600 dark:text-stone-400 mb-4 bg-stone-50 dark:bg-stone-950/50 p-2.5 rounded-xl border border-stone-200/50 dark:border-stone-800/50 min-w-0">
            <Users className="w-3.5 h-3.5 text-stone-400 mt-0.5 shrink-0" />
            <div className="break-words-safe min-w-0 text-[11px] sm:text-xs">
              <span className="font-semibold text-stone-800 dark:text-stone-200">Target audience: </span>
              {audience}
            </div>
          </div>
        )}

        {/* Highlights Preview */}
        {validHighlights.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-4 min-w-0">
            {validHighlights.slice(0, 3).map((h, i) => {
              const val = sanitizeText(h.value);
              const lbl = sanitizeText(h.label);
              return (
                <div
                  key={i}
                  className="bg-stone-50 dark:bg-stone-950/70 p-2.5 rounded-xl border border-stone-200/60 dark:border-stone-800/60 min-w-0"
                >
                  <div className="text-xs sm:text-sm font-mono font-bold text-stone-950 dark:text-stone-100 truncate">
                    {val}
                  </div>
                  <div className="text-[10px] text-stone-600 dark:text-stone-400 line-clamp-1">
                    {lbl}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Clickable Tags */}
        {validTags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4 min-w-0">
            {validTags.map((tag, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onTagClick?.(tag);
                }}
                className="inline-flex items-center gap-0.5 text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-amber-500/15 hover:text-amber-800 dark:hover:text-amber-300 transition-colors cursor-pointer break-words-safe"
                title={`Filter by #${tag}`}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Card Footer: Install command, Quick Links, CTA button */}
      <div className="pt-3.5 border-t border-stone-100 dark:border-stone-800/80 mt-auto min-w-0 space-y-3">
        {/* Install command copy box */}
        {installCmd && (
          <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-950 border border-stone-200/80 dark:border-stone-800 text-xs font-mono text-stone-800 dark:text-stone-200 min-w-0">
            <div className="flex items-center gap-1.5 min-w-0">
              <Terminal className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <span className="truncate select-all text-[11px] min-w-0">{installCmd}</span>
            </div>
            <button
              onClick={copyInstall}
              type="button"
              title="Copy install command"
              aria-label="Copy install command"
              className="p-1 hover:bg-stone-200 dark:hover:bg-stone-800 rounded transition-colors text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 shrink-0 cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        )}

        {/* Direct Action Chips (GitHub, Docs, PyPI, etc.) */}
        {quickLinks.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            {quickLinks.slice(0, 3).map((link, idx) => {
              const brand = getSocialBrand(link.label || '', link.url || '');
              const Icon = brand ? brand.icon : ExternalLink;
              return (
                <a
                  key={idx}
                  href={link.url!}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-stone-200 dark:border-stone-800 text-[10px] font-medium text-stone-600 dark:text-stone-400 hover:text-amber-600 dark:hover:text-amber-400 hover:border-amber-500/30 transition-colors"
                >
                  <Icon className="w-3 h-3" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        )}

        {/* Bottom Bar: License and View Details Link */}
        <div className="flex items-center justify-between gap-2 min-w-0 pt-1">
          {license ? (
            <span className="text-[10px] font-mono text-stone-500 dark:text-stone-400 truncate">
              {license}
            </span>
          ) : (
            <span className="text-[10px] font-mono text-stone-500 dark:text-stone-400 truncate">
              id: {id}
            </span>
          )}

          <a
            href={`#/projects/${id}`}
            onClick={(e) => {
              e.preventDefault();
              onOpenDetail(id);
            }}
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-stone-900 dark:text-white hover:text-amber-600 dark:hover:text-amber-400 group-hover:translate-x-0.5 transition-all focus:outline-hidden cursor-pointer"
          >
            <span>Project details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
};
