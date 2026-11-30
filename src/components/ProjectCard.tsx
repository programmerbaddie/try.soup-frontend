import React, { useState } from 'react';
import { Project } from '../types';
import { sanitizeText, getStatusBadge, hasValue } from '../utils/security';
import { Copy, Check, ArrowRight, Terminal, Sparkles, Users } from 'lucide-react';

interface ProjectCardProps {
  project: Project;
  onOpenDetail: (id: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onOpenDetail }) => {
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
      className={`relative group rounded-2xl p-5 sm:p-6 transition-all duration-200 border flex flex-col justify-between min-w-0 ${
        project.featured
          ? 'bg-linear-to-b from-amber-500/5 via-white to-white dark:from-amber-500/10 dark:via-stone-900 dark:to-stone-900 border-amber-500/30 shadow-md ring-1 ring-amber-500/20'
          : 'bg-white dark:bg-stone-900 border-stone-200/80 dark:border-stone-800/80 shadow-2xs hover:border-stone-300 dark:hover:border-stone-700 hover:shadow-xs'
      }`}
    >
      <div className="min-w-0">
        {/* Top Meta: Status Badge & Usability indicator */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            {/* Status Badge */}
            <span
              className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${statusInfo.badgeClass}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
              <span>{statusInfo.label}</span>
            </span>

            {/* "Can be used today?" indicator */}
            <span className="text-[11px] font-medium text-stone-500 dark:text-stone-400 bg-stone-100 dark:bg-stone-800/80 px-2 py-0.5 rounded-full">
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
              <span className="text-[11px] font-medium text-stone-600 dark:text-stone-400">
                {category}
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white tracking-tight break-words-safe mb-1.5 min-w-0">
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
        </h2>

        {/* Tagline */}
        {tagline && (
          <p className="text-sm font-medium text-amber-700 dark:text-amber-400/90 break-words-safe mb-3 min-w-0">
            {tagline}
          </p>
        )}

        {/* Status note if present */}
        {statusNote && (
          <div className="text-xs text-stone-500 dark:text-stone-400 italic mb-3 break-words-safe min-w-0">
            Note: {statusNote}
          </div>
        )}

        {/* Summary (Plain text for non-technical readers) */}
        {summary && (
          <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed break-words-safe mb-4 min-w-0">
            {summary}
          </p>
        )}

        {/* Audience */}
        {audience && (
          <div className="flex items-start gap-1.5 text-xs text-stone-600 dark:text-stone-400 mb-4 bg-stone-50 dark:bg-stone-950/50 p-2.5 rounded-xl border border-stone-200/50 dark:border-stone-800/50 min-w-0">
            <Users className="w-3.5 h-3.5 text-stone-400 mt-0.5 shrink-0" />
            <div className="break-words-safe min-w-0">
              <span className="font-semibold text-stone-700 dark:text-stone-300">Target audience: </span>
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
                  className="bg-stone-50 dark:bg-stone-950/60 p-2.5 rounded-xl border border-stone-200/60 dark:border-stone-800/60 min-w-0"
                >
                  <div className="text-sm font-bold text-stone-950 dark:text-stone-100 truncate">
                    {val}
                  </div>
                  <div className="text-[10px] text-stone-500 dark:text-stone-400 line-clamp-1">
                    {lbl}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Tags */}
        {validTags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4 min-w-0">
            {validTags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-0.5 text-[10px] font-medium px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 break-words-safe"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Card Footer: Install command & CTA button */}
      <div className="pt-4 border-t border-stone-100 dark:border-stone-800/80 mt-auto min-w-0">
        {/* Install command copy box */}
        {installCmd && (
          <div className="mb-3 flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-stone-100 dark:bg-stone-950 border border-stone-200/80 dark:border-stone-800 text-xs font-mono text-stone-800 dark:text-stone-200 min-w-0">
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

        <div className="flex items-center justify-between gap-2 min-w-0">
          {license && (
            <span className="text-[11px] text-stone-400 dark:text-stone-500 truncate">
              {license}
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
            <span>Learn more & full details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
};
