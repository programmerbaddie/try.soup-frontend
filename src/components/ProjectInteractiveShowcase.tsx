import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import {
  sanitizeText,
  getStatusBadge,
  splitParagraphs,
  isSafeUrl,
  hasValue,
  copyToClipboard,
} from '../utils/security';
import {
  Copy,
  Check,
  ArrowRight,
  ExternalLink,
  Sparkles,
  Calendar,
  Shield,
  Layers,
  Users,
  Share2,
  Globe,
  BookOpen,
  Download,
  Video,
  Link as LinkIcon,
  AlertCircle,
} from 'lucide-react';

interface ProjectInteractiveShowcaseProps {
  projects: Project[];
  activeProjectId: string | null;
  allProjects: Project[];
  onSelectProject: (id: string) => void;
  onResetToCatalog: () => void;
  onTagClick?: (tag: string) => void;
}

export const ProjectInteractiveShowcase: React.FC<ProjectInteractiveShowcaseProps> = ({
  projects,
  activeProjectId,
  allProjects,
  onSelectProject,
  onResetToCatalog,
  onTagClick,
}) => {
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Look up explicit hash route in allProjects first so deep links & parent/child links work even when filtered
  const matchedExplicitProject = activeProjectId
    ? allProjects.find((p) => p.id.toLowerCase() === activeProjectId.toLowerCase()) || null
    : null;

  const isNotFound = Boolean(activeProjectId && !matchedExplicitProject);
  const activeProj = activeProjectId ? matchedExplicitProject : projects[0] || null;

  useEffect(() => {
    setImageError(false);
    setCopiedInstall(false);
    setCopiedLink(false);
  }, [activeProj?.id]);

  if (isNotFound) {
    return (
      <section
        id="project-reader"
        className="rounded-3xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-8 sm:p-12 text-center shadow-sm"
      >
        <AlertCircle className="w-10 h-10 text-amber-600 dark:text-amber-400 mx-auto mb-3" />
        <h2 className="text-xl sm:text-2xl font-bold text-stone-950 dark:text-white mb-2">
          Project Not Found
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400 mb-6 break-words-safe">
          No project with id <span className="font-mono font-semibold">{activeProjectId}</span> was found in the catalog.
        </p>
        <button
          type="button"
          onClick={onResetToCatalog}
          className="px-5 py-2.5 rounded-xl bg-stone-950 text-white dark:bg-white dark:text-stone-950 text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
        >
          Back to Catalog
        </button>
      </section>
    );
  }

  if (!activeProj) return null;

  // Other projects (the small boxes) — show remaining filtered projects (or all remaining if active came from deep link)
  const otherProjects = projects.filter((p) => p.id !== activeProj.id);

  // Active project fields
  const id = sanitizeText(activeProj.id);
  const name = sanitizeText(activeProj.name);
  const tagline = sanitizeText(activeProj.tagline);
  const summary = sanitizeText(activeProj.summary);
  const audience = sanitizeText(activeProj.audience);
  const category = sanitizeText(activeProj.category);
  const statusNote = sanitizeText(activeProj.status_note);
  const license = sanitizeText(activeProj.license);
  const installCmd = sanitizeText(activeProj.install);
  const rawImage = sanitizeText(activeProj.image);
  const parentId = sanitizeText(activeProj.parent);
  const updated = sanitizeText(activeProj.updated);
  const statusInfo = getStatusBadge(activeProj.status);

  const image = rawImage
    ? rawImage.startsWith('http://') ||
      rawImage.startsWith('https://') ||
      rawImage.startsWith('./') ||
      rawImage.startsWith('/')
      ? rawImage
      : `./${rawImage}`
    : '';

  const descParagraphs = splitParagraphs(activeProj.description);

  // Parent lookup
  const parentProject = parentId
    ? allProjects.find((p) => p.id.toLowerCase() === parentId.toLowerCase())
    : null;

  // Children lookup
  const childProjects = allProjects.filter(
    (p) => p.parent && p.parent.toLowerCase() === id.toLowerCase()
  );

  const validHighlights = (activeProj.highlights || []).filter(
    (h) => hasValue(h.value) || hasValue(h.label)
  );

  const validFeatures = (activeProj.features || []).filter(
    (f) => hasValue(f.title) || hasValue(f.text)
  );

  // Keep all link entries that have a label or url; unsafe URLs render as plain text (never clickable)
  const presentLinks = (activeProj.links || []).filter(
    (l) => hasValue(l.label) || hasValue(l.url)
  );

  const validTags = (activeProj.tags || []).map(sanitizeText).filter(Boolean);

  const handleCopyInstall = async () => {
    if (!installCmd) return;
    const ok = await copyToClipboard(installCmd);
    if (ok) {
      setCopiedInstall(true);
      setTimeout(() => setCopiedInstall(false), 2000);
    }
  };

  const handleCopyShareLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}#/projects/${encodeURIComponent(id)}`;
    const ok = await copyToClipboard(url);
    if (ok) {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const getLinkIcon = (kind: string | null | undefined) => {
    const k = sanitizeText(kind).toLowerCase();
    switch (k) {
      case 'github':
        return (
          <svg className="w-3.5 h-3.5 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
          </svg>
        );
      case 'docs':
      case 'paper':
        return <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
      case 'download':
        return <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
      case 'video':
        return <Video className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
      case 'community':
        return <Users className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
      case 'social':
        return <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
      case 'site':
      default:
        return <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />;
    }
  };

  return (
    <div className="space-y-8 min-w-0">
      {/* 1. THE EXPANDED READER BOX (Active Project in Full Detail) */}
      <section
        id="project-reader"
        aria-label={`Expanded reader for ${name}`}
        className="relative rounded-3xl border-2 border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 shadow-md overflow-hidden transition-all duration-300 min-w-0"
      >
        {/* Top Accent Strip */}
        <div className="h-2 w-full bg-linear-to-r from-[#C0512D] via-orange-500 to-amber-500" />

        <div className="p-5 sm:p-8 lg:p-10 space-y-7 min-w-0">
          {/* Header Row: Status, Usability, Tags, Share */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-stone-100 dark:border-stone-800 min-w-0">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              {/* Active Reader Tag */}
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded-md bg-[#C0512D]/15 text-[#C0512D] dark:text-orange-300 border border-[#C0512D]/25">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                {activeProj.featured ? 'Featured' : 'Selected'}
              </span>

              {/* Status Badge with live pulsing beacon */}
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${statusInfo.badgeClass}`}
              >
                <span className="relative flex h-2 w-2">
                  {statusInfo.category === 'released' && (
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
                  )}
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
                </span>
                <span dir="auto">{statusInfo.label}</span>
              </span>

              {/* Plain-English Usability Indicator */}
              <span
                dir="auto"
                className="text-xs font-medium text-stone-700 dark:text-stone-300 bg-stone-100 dark:bg-stone-800 px-3 py-1 rounded-full break-words-safe"
              >
                {statusInfo.usageToday}
              </span>

              {category && (
                <span dir="auto" className="text-xs font-mono text-stone-600 dark:text-stone-400 break-words-safe">
                  {category}
                </span>
              )}

              {license && (
                <span className="inline-flex items-center gap-1 text-xs text-stone-600 dark:text-stone-400 px-2 py-0.5 rounded border border-stone-200 dark:border-stone-800 font-mono">
                  <Shield className="w-3 h-3" aria-hidden="true" />
                  <span dir="auto">{license}</span>
                </span>
              )}

              {updated && (
                <span className="inline-flex items-center gap-1 text-xs text-stone-600 dark:text-stone-400 px-2 py-0.5 rounded border border-stone-200 dark:border-stone-800 font-mono">
                  <Calendar className="w-3 h-3" aria-hidden="true" />
                  <span>{updated}</span>
                </span>
              )}
            </div>

            {/* Share / Copy link button */}
            <button
              onClick={handleCopyShareLink}
              type="button"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 text-xs font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer shrink-0"
              title="Copy direct link to this project"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <LinkIcon className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                  <span>Share URL</span>
                </>
              )}
            </button>
          </div>

          {/* Project Title & Tagline */}
          <div className="min-w-0">
            <h2
              dir="auto"
              className="text-3xl sm:text-5xl font-extrabold text-stone-950 dark:text-white tracking-tight break-words-safe mb-3"
            >
              {name}
            </h2>
            {tagline && (
              <p
                dir="auto"
                className="text-lg sm:text-xl font-medium text-[#C0512D] dark:text-orange-400 break-words-safe"
              >
                {tagline}
              </p>
            )}
            {statusNote && (
              <div
                dir="auto"
                className="mt-3 text-xs font-mono text-stone-600 dark:text-stone-400 italic bg-stone-50 dark:bg-stone-950/60 p-2.5 rounded-lg border border-stone-200/60 dark:border-stone-800/60 break-words-safe"
              >
                <span className="font-semibold text-stone-800 dark:text-stone-200 not-italic">
                  Status Note:{' '}
                </span>
                {statusNote}
              </div>
            )}
          </div>

          {/* Image if present */}
          {image && !imageError && (
            <div className="rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 max-h-80 flex items-center justify-center">
              <img
                src={image}
                alt={name}
                onError={() => setImageError(true)}
                className="max-h-80 w-full object-contain p-4"
              />
            </div>
          )}

          {/* Two-Column Detail Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start min-w-0">
            {/* Left 7 Columns: Summary, Description, Features */}
            <div className="lg:col-span-7 space-y-6 min-w-0">
              {/* Summary */}
              {summary && (
                <div className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200/80 dark:border-stone-800/80 min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2 font-mono">
                    Overview
                  </div>
                  <p
                    dir="auto"
                    className="text-base text-stone-800 dark:text-stone-200 leading-relaxed break-words-safe"
                  >
                    {summary}
                  </p>
                </div>
              )}

              {/* Description paragraphs */}
              {descParagraphs.length > 0 && (
                <div className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200/80 dark:border-stone-800/80 space-y-3 min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 font-mono">
                    Full Description
                  </div>
                  <div className="space-y-3 text-sm text-stone-700 dark:text-stone-300 leading-relaxed break-words-safe">
                    {descParagraphs.map((para, i) => (
                      <p key={i} dir="auto">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Features */}
              {validFeatures.length > 0 && (
                <div className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200/80 dark:border-stone-800/80 min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-3 font-mono">
                    Features
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 min-w-0">
                    {validFeatures.map((feat, i) => {
                      const fTitle = sanitizeText(feat.title);
                      const fText = sanitizeText(feat.text);
                      return (
                        <div
                          key={i}
                          className="p-3 rounded-xl bg-white dark:bg-stone-900 border border-stone-200/60 dark:border-stone-800/60 text-xs min-w-0"
                        >
                          {fTitle && (
                            <div dir="auto" className="font-bold text-stone-900 dark:text-white mb-1 break-words-safe">
                              {fTitle}
                            </div>
                          )}
                          {fText && (
                            <div dir="auto" className="text-stone-600 dark:text-stone-400 leading-relaxed break-words-safe">
                              {fText}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Right 5 Columns: Terminal install, Audience, Metrics, Links, Relations */}
            <div className="lg:col-span-5 space-y-5 min-w-0">
              {/* Install Terminal Widget */}
              {installCmd && (
                <div className="rounded-2xl bg-stone-950 text-white p-5 border border-stone-800 shadow-sm min-w-0">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-stone-800">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      <span className="ml-2 text-[11px] font-mono text-stone-400">
                        terminal install
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyInstall}
                      className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer"
                      title="Copy install command"
                      aria-label="Copy install command"
                    >
                      {copiedInstall ? (
                        <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  <div className="font-mono text-xs text-amber-200 select-all break-all bg-stone-900/90 p-3 rounded-xl border border-stone-800">
                    <span className="text-stone-500 select-none">$ </span>
                    {installCmd}
                  </div>
                </div>
              )}

              {/* Target Audience */}
              {audience && (
                <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200/80 dark:border-stone-800/80 min-w-0">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-1 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                    Who It's For
                  </div>
                  <p dir="auto" className="text-sm text-stone-800 dark:text-stone-200 leading-relaxed break-words-safe">
                    {audience}
                  </p>
                </div>
              )}

              {/* Highlights Metric Badges */}
              {validHighlights.length > 0 && (
                <div className="grid grid-cols-2 gap-2.5 min-w-0">
                  {validHighlights.map((h, i) => {
                    const hVal = sanitizeText(h.value);
                    const hLbl = sanitizeText(h.label);
                    return (
                      <div
                        key={i}
                        className="p-3.5 rounded-2xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200/80 dark:border-stone-800/80 min-w-0"
                      >
                        <div dir="auto" className="text-lg sm:text-xl font-mono font-extrabold text-stone-950 dark:text-white break-words-safe">
                          {hVal}
                        </div>
                        <div dir="auto" className="text-[11px] text-stone-600 dark:text-stone-400 mt-0.5 break-words-safe">
                          {hLbl}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Links & Docs (unsafe schemes rendered as plain text) */}
              {presentLinks.length > 0 && (
                <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200/80 dark:border-stone-800/80 space-y-2 min-w-0">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2">
                    Documentation & Links
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    {presentLinks.map((l, i) => {
                      const lLabel = sanitizeText(l.label) || sanitizeText(l.url) || 'Link';
                      const safe = isSafeUrl(l.url);

                      if (!safe) {
                        return (
                          <div
                            key={i}
                            className="flex items-center justify-between p-2 rounded-xl bg-stone-100 dark:bg-stone-800/60 border border-stone-200/60 dark:border-stone-800 text-xs text-stone-600 dark:text-stone-400 min-w-0"
                          >
                            <span dir="auto" className="font-medium break-words-safe">
                              {lLabel}
                            </span>
                            <span className="text-[10px] font-mono text-stone-500 ml-2 shrink-0">
                              Plain text
                            </span>
                          </div>
                        );
                      }

                      return (
                        <a
                          key={i}
                          href={l.url!.trim()}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="flex items-center justify-between p-2 rounded-xl bg-white dark:bg-stone-900 border border-stone-200/60 dark:border-stone-800 hover:border-amber-500/40 text-xs font-medium text-stone-800 dark:text-stone-200 transition-colors group min-w-0"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            {getLinkIcon(l.kind)}
                            <span dir="auto" className="truncate">
                              {lLabel}
                            </span>
                          </div>
                          <ExternalLink className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:text-amber-600 transition-opacity shrink-0 ml-2" aria-hidden="true" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Parent & Child Relationships */}
              {(parentProject || parentId || childProjects.length > 0) && (
                <div className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200/80 dark:border-stone-800/80 space-y-2 min-w-0">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                    Related Projects
                  </div>

                  {parentId && (
                    <div className="min-w-0">
                      <div className="text-[11px] text-stone-600 dark:text-stone-400 mb-1">
                        Part of / Parent:
                      </div>
                      {parentProject ? (
                        <button
                          type="button"
                          onClick={() => onSelectProject(parentProject.id)}
                          className="w-full text-left p-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-xs font-semibold text-amber-900 dark:text-amber-300 flex items-center justify-between cursor-pointer min-w-0"
                        >
                          <span dir="auto" className="truncate">
                            {sanitizeText(parentProject.name)}
                          </span>
                          <span className="shrink-0 ml-2">Read Parent →</span>
                        </button>
                      ) : (
                        <div className="p-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-xs text-stone-600 dark:text-stone-300 font-mono break-words-safe">
                          Parent ID: {parentId}
                        </div>
                      )}
                    </div>
                  )}

                  {childProjects.length > 0 && (
                    <div className="pt-2 min-w-0">
                      <div className="text-[11px] text-stone-600 dark:text-stone-400 mb-1">
                        Sub-projects & Extensions:
                      </div>
                      <div className="space-y-1 min-w-0">
                        {childProjects.map((child) => (
                          <button
                            key={child.id}
                            type="button"
                            onClick={() => onSelectProject(child.id)}
                            className="w-full text-left p-2 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-amber-500/40 text-xs text-stone-800 dark:text-stone-200 flex items-center justify-between cursor-pointer min-w-0"
                          >
                            <span dir="auto" className="font-medium truncate">
                              {sanitizeText(child.name)}
                            </span>
                            <span className="text-[10px] text-amber-700 dark:text-amber-400 shrink-0 ml-2">
                              Read →
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Tags */}
              {validTags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1 min-w-0">
                  {validTags.map((tag, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => onTagClick?.(tag)}
                      className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-amber-500/15 hover:text-amber-800 dark:hover:text-amber-300 transition-colors cursor-pointer break-words-safe"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE REMAINING SMALL COMPACT BOXES (Semantic Links + Full Clarity Summary) */}
      {otherProjects.length > 0 && (
        <section aria-label="Other projects in catalog" className="space-y-3 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400">
              Other Projects in Catalog ({otherProjects.length}) — Click any to read:
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 min-w-0">
            {otherProjects.map((proj) => {
              const pId = sanitizeText(proj.id);
              const pName = sanitizeText(proj.name);
              const pTagline = sanitizeText(proj.tagline);
              const pSummary = sanitizeText(proj.summary);
              const pAudience = sanitizeText(proj.audience);
              const pCategory = sanitizeText(proj.category);
              const pStatusInfo = getStatusBadge(proj.status);

              return (
                <a
                  key={pId}
                  href={`#/projects/${encodeURIComponent(pId)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectProject(pId);
                  }}
                  className="group p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 hover:border-[#C0512D] dark:hover:border-orange-500 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between min-w-0 focus:outline-hidden"
                >
                  <div className="min-w-0">
                    {/* Top Status, Usability & Category */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${pStatusInfo.badgeClass}`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-current" />
                          <span dir="auto">{pStatusInfo.label}</span>
                        </span>
                        <span className="text-[10px] font-medium text-stone-600 dark:text-stone-400 bg-stone-100 dark:bg-stone-800 px-2 py-0.5 rounded-full">
                          {pStatusInfo.usageToday}
                        </span>
                      </div>

                      {pCategory && (
                        <span dir="auto" className="text-[10px] font-mono text-stone-500 dark:text-stone-400 truncate max-w-[120px]">
                          {pCategory}
                        </span>
                      )}
                    </div>

                    {/* Name */}
                    <h4
                      dir="auto"
                      className="font-bold text-base text-stone-950 dark:text-white group-hover:text-[#C0512D] dark:group-hover:text-orange-400 transition-colors break-words-safe mb-1"
                    >
                      {pName}
                    </h4>

                    {/* Tagline */}
                    {pTagline && (
                      <p
                        dir="auto"
                        className="text-xs font-medium text-[#C0512D] dark:text-orange-400/90 line-clamp-2 break-words-safe mb-1.5"
                      >
                        {pTagline}
                      </p>
                    )}

                    {/* Summary (What it does in plain words — essential for non-IT clarity!) */}
                    {pSummary && (
                      <p
                        dir="auto"
                        className="text-xs text-stone-600 dark:text-stone-400 line-clamp-3 break-words-safe mb-3 leading-relaxed"
                      >
                        {pSummary}
                      </p>
                    )}

                    {/* Audience preview */}
                    {pAudience && (
                      <div dir="auto" className="text-[11px] text-stone-600 dark:text-stone-400 line-clamp-2 mb-3 break-words-safe">
                        <span className="font-semibold text-stone-800 dark:text-stone-200">
                          For:{' '}
                        </span>
                        {pAudience}
                      </div>
                    )}
                  </div>

                  {/* Card bottom: Click to Expand / Read */}
                  <div className="pt-3 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between text-xs font-semibold text-[#C0512D] dark:text-orange-400 group-hover:translate-x-0.5 transition-transform">
                    <span>Click to read details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </a>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
