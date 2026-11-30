import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import {
  sanitizeText,
  getStatusBadge,
  splitParagraphs,
  isSafeUrl,
  hasValue,
} from '../utils/security';
import {
  ArrowLeft,
  Copy,
  Check,
  ExternalLink,
  Calendar,
  Shield,
  Layers,
  Sparkles,
  Terminal,
  Download,
  BookOpen,
  Video,
  Users,
  Share2,
  Globe,
  Link as LinkIcon,
  ChevronRight,
  Mail,
} from 'lucide-react';

interface ProjectDetailProps {
  project: Project;
  allProjects: Project[];
  contactEmail?: string | null;
  onBack: () => void;
  onNavigateProject: (id: string) => void;
  onTagClick?: (tag: string) => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({
  project,
  allProjects,
  contactEmail,
  onBack,
  onNavigateProject,
  onTagClick,
}) => {
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedId, setCopiedId] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Reset state when active project changes
  useEffect(() => {
    setImageError(false);
    setCopiedInstall(false);
    setCopiedLink(false);
    setCopiedId(false);
  }, [project.id, project.image]);

  const id = sanitizeText(project.id);
  const name = sanitizeText(project.name);
  const tagline = sanitizeText(project.tagline);
  const summary = sanitizeText(project.summary);
  const audience = sanitizeText(project.audience);
  const category = sanitizeText(project.category);
  const statusNote = sanitizeText(project.status_note);
  const license = sanitizeText(project.license);
  const installCmd = sanitizeText(project.install);
  const rawImage = sanitizeText(project.image);
  const parentId = sanitizeText(project.parent);
  const updated = sanitizeText(project.updated);
  const statusInfo = getStatusBadge(project.status);

  // Normalize image path relative to site.json if needed
  const image = rawImage
    ? rawImage.startsWith('http://') ||
      rawImage.startsWith('https://') ||
      rawImage.startsWith('./') ||
      rawImage.startsWith('/')
      ? rawImage
      : `./${rawImage}`
    : '';

  const descParagraphs = splitParagraphs(project.description);

  // Parent project lookup (case-insensitive)
  const parentProject = parentId
    ? allProjects.find((p) => p.id.toLowerCase() === parentId.toLowerCase())
    : null;

  // Child projects lookup
  const childProjects = allProjects.filter(
    (p) => p.parent && p.parent.toLowerCase() === id.toLowerCase()
  );

  // Filter valid data items to guarantee NO empty boxes
  const validHighlights = (project.highlights || []).filter(
    (h) => hasValue(h.value) || hasValue(h.label)
  );

  const validFeatures = (project.features || []).filter(
    (f) => hasValue(f.title) || hasValue(f.text)
  );

  const validLinks = (project.links || []).filter(
    (l) => hasValue(l.label) || hasValue(l.url)
  );

  const validTags = (project.tags || []).map(sanitizeText).filter(Boolean);

  const copyInstall = () => {
    if (!installCmd) return;
    navigator.clipboard.writeText(installCmd);
    setCopiedInstall(true);
    setTimeout(() => setCopiedInstall(false), 2000);
  };

  const copyShareLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const copyId = () => {
    navigator.clipboard.writeText(id);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  const getLinkIcon = (kind: string | null | undefined) => {
    const k = sanitizeText(kind).toLowerCase();
    switch (k) {
      case 'github':
        return (
          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
            />
          </svg>
        );
      case 'docs':
      case 'paper':
        return <BookOpen className="w-4 h-4 shrink-0" />;
      case 'download':
        return <Download className="w-4 h-4 shrink-0" />;
      case 'video':
        return <Video className="w-4 h-4 shrink-0" />;
      case 'community':
        return <Users className="w-4 h-4 shrink-0" />;
      case 'social':
        return <Share2 className="w-4 h-4 shrink-0" />;
      case 'site':
      default:
        return <Globe className="w-4 h-4 shrink-0" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn min-w-0">
      {/* Top Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-4 mb-8 min-w-0">
        <div className="flex items-center gap-1.5 text-xs text-stone-600 dark:text-stone-400 font-medium min-w-0">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1 text-stone-800 dark:text-stone-200 hover:text-amber-600 dark:hover:text-amber-400 font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Catalog</span>
          </button>

          {parentProject && (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
              <button
                onClick={() => onNavigateProject(parentProject.id)}
                className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors cursor-pointer truncate max-w-[140px] sm:max-w-[200px]"
                title={`Parent: ${parentProject.name}`}
              >
                {parentProject.name}
              </button>
            </>
          )}

          <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
          <span className="text-stone-950 dark:text-white font-bold truncate max-w-[160px] sm:max-w-[240px]">
            {name}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Share / Copy link button */}
          <button
            onClick={copyShareLink}
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 text-xs font-medium text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer"
            title="Copy link to project"
            aria-label="Copy project share link"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span>Link Copied!</span>
              </>
            ) : (
              <>
                <LinkIcon className="w-3.5 h-3.5 text-stone-400" />
                <span>Share Link</span>
              </>
            )}
          </button>

          {/* Copy ID button */}
          <button
            onClick={copyId}
            type="button"
            className="inline-flex items-center gap-1 text-xs font-mono text-stone-600 dark:text-stone-400 bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 px-2 py-1 rounded transition-colors cursor-pointer"
            title="Click to copy project ID"
            aria-label={`Copy project ID ${id}`}
          >
            <span>id: {id}</span>
            {copiedId ? (
              <Check className="w-3 h-3 text-emerald-500" />
            ) : (
              <Copy className="w-3 h-3 opacity-60" />
            )}
          </button>
        </div>
      </nav>

      {/* Main Header */}
      <header className="mb-8 min-w-0">
        {/* Status / Category / License Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-4 min-w-0">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${statusInfo.badgeClass}`}
          >
            <span className="w-2 h-2 rounded-full bg-current opacity-80" />
            <span>{statusInfo.label}</span>
          </span>

          <span className="text-xs font-medium text-stone-700 dark:text-stone-300 bg-stone-100 dark:bg-stone-800 px-3 py-1 rounded-full">
            {statusInfo.usageToday}
          </span>

          {project.featured && (
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300">
              <Sparkles className="w-3 h-3" />
              Featured Flagship
            </span>
          )}

          {category && (
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-stone-200/70 dark:bg-stone-800 text-stone-800 dark:text-stone-200">
              {category}
            </span>
          )}

          {license && (
            <span className="inline-flex items-center gap-1 text-xs text-stone-600 dark:text-stone-400 px-2.5 py-1 rounded-full border border-stone-200 dark:border-stone-800">
              <Shield className="w-3 h-3" />
              <span>License: {license}</span>
            </span>
          )}

          {updated && (
            <span className="inline-flex items-center gap-1 text-xs text-stone-600 dark:text-stone-400 px-2.5 py-1 rounded-full border border-stone-200 dark:border-stone-800">
              <Calendar className="w-3 h-3" />
              <span>Updated: {updated}</span>
            </span>
          )}
        </div>

        {/* Project Name */}
        <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-950 dark:text-white tracking-tight break-words-safe mb-3 min-w-0">
          {name}
        </h1>

        {/* Tagline */}
        {tagline && (
          <p className="text-lg sm:text-xl font-medium text-amber-700 dark:text-amber-400 break-words-safe mb-4 min-w-0">
            {tagline}
          </p>
        )}

        {/* Status note */}
        {statusNote && (
          <div className="p-3.5 rounded-xl bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-sm text-stone-700 dark:text-stone-300 italic break-words-safe mb-6 min-w-0">
            <span className="font-semibold not-italic text-stone-900 dark:text-white">Status Note: </span>
            {statusNote}
          </div>
        )}
      </header>

      {/* Optional Project Image with graceful fallback (no empty box if broken) */}
      {image && !imageError && (
        <div className="mb-8 rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 max-h-96 flex items-center justify-center min-w-0">
          <img
            src={image}
            alt={name}
            onError={() => setImageError(true)}
            className="max-h-96 w-full object-contain p-4"
          />
        </div>
      )}

      {/* Grid: Main Content & Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 min-w-0">
        {/* Left Column (2 Cols): Summary, Description, Highlights, Features */}
        <div className="lg:col-span-2 space-y-8 min-w-0">
          {/* Summary Card */}
          {summary && (
            <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs min-w-0">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2">
                Overview & Summary
              </h2>
              <p className="text-base text-stone-800 dark:text-stone-200 leading-relaxed break-words-safe">
                {summary}
              </p>
            </section>
          )}

          {/* Description */}
          {descParagraphs.length > 0 && (
            <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs min-w-0">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-4">
                Detailed Description
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-stone-700 dark:text-stone-300 leading-relaxed break-words-safe">
                {descParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>
          )}

          {/* Highlights */}
          {validHighlights.length > 0 && (
            <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs min-w-0">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-4">
                Key Metrics & Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 min-w-0">
                {validHighlights.map((h, i) => {
                  const val = sanitizeText(h.value);
                  const lbl = sanitizeText(h.label);
                  return (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200/60 dark:border-stone-800/60 min-w-0"
                    >
                      <div className="text-xl sm:text-2xl font-mono font-extrabold text-stone-950 dark:text-white break-words-safe">
                        {val}
                      </div>
                      <div className="text-xs text-stone-600 dark:text-stone-400 mt-1 break-words-safe">
                        {lbl}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Features */}
          {validFeatures.length > 0 && (
            <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs min-w-0">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-4">
                Key Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 min-w-0">
                {validFeatures.map((feat, i) => {
                  const title = sanitizeText(feat.title);
                  const text = sanitizeText(feat.text);
                  return (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200/60 dark:border-stone-800/60 min-w-0"
                    >
                      {title && (
                        <h3 className="font-semibold text-stone-950 dark:text-white text-sm break-words-safe mb-1">
                          {title}
                        </h3>
                      )}
                      {text && (
                        <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed break-words-safe">
                          {text}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Right Column (1 Col): Sidebar, Install, Links, Relationships */}
        <div className="space-y-6 min-w-0">
          {/* Install Command */}
          {installCmd && (
            <div className="p-5 rounded-2xl bg-linear-to-b from-stone-900 to-stone-950 text-white shadow-md min-w-0">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  Quick Install Command
                </span>
                <button
                  onClick={copyInstall}
                  className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors cursor-pointer"
                  title="Copy command"
                  aria-label="Copy install command"
                >
                  {copiedInstall ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
              <div className="bg-stone-950/90 p-3 rounded-xl border border-stone-800 font-mono text-xs select-all break-all text-amber-200">
                {installCmd}
              </div>
            </div>
          )}

          {/* Target Audience */}
          {audience && (
            <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs min-w-0">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Target Audience
              </h2>
              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed break-words-safe">
                {audience}
              </p>
            </div>
          )}

          {/* Links (strictly validated with isSafeUrl) */}
          {validLinks.length > 0 && (
            <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs min-w-0">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-3">
                Resources & Documentation
              </h2>
              <div className="space-y-2 min-w-0">
                {validLinks.map((link, idx) => {
                  const label = sanitizeText(link.label) || 'Link';
                  const url = link.url;
                  const safe = isSafeUrl(url);

                  if (!safe) {
                    // Malicious or unsupported scheme: render as unclickable plain text
                    return (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-stone-100 dark:bg-stone-800/50 text-xs text-stone-600 dark:text-stone-400 min-w-0"
                      >
                        <span className="font-medium break-words-safe">{label}</span>
                        <span className="text-[10px] text-stone-400 ml-2 shrink-0">Plain text</span>
                      </div>
                    );
                  }

                  return (
                    <a
                      key={idx}
                      href={url!}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center justify-between p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 hover:border-amber-500/50 hover:bg-amber-500/5 text-stone-800 dark:text-stone-200 text-xs font-medium transition-colors group min-w-0"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        {getLinkIcon(link.kind)}
                        <span className="truncate">{label}</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:text-amber-600 transition-opacity ml-2 shrink-0" />
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* Project Hierarchy / Relations */}
          {(parentProject || parentId || childProjects.length > 0) && (
            <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs min-w-0">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-3 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Related Projects
              </h2>

              {/* Parent Project */}
              {parentId && (
                <div className="mb-4 min-w-0">
                  <div className="text-[11px] font-semibold text-stone-600 dark:text-stone-400 mb-1">
                    Part of / Parent Project:
                  </div>
                  {parentProject ? (
                    <button
                      onClick={() => onNavigateProject(parentProject.id)}
                      className="w-full text-left p-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 dark:text-amber-300 text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer min-w-0"
                    >
                      <span className="truncate">{parentProject.name}</span>
                      <span className="ml-2 shrink-0">→</span>
                    </button>
                  ) : (
                    <div className="p-2.5 rounded-xl bg-stone-100 dark:bg-stone-800/60 text-xs text-stone-600 dark:text-stone-300 break-words-safe min-w-0">
                      Parent ID: <span className="font-mono">{parentId}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Child Projects */}
              {childProjects.length > 0 && (
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-stone-600 dark:text-stone-400 mb-1.5">
                    Sub-projects & Extensions:
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    {childProjects.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => onNavigateProject(child.id)}
                        className="w-full text-left p-2.5 rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 text-xs text-stone-800 dark:text-stone-200 flex items-center justify-between transition-colors cursor-pointer min-w-0"
                      >
                        <span className="font-medium truncate">{child.name}</span>
                        <span className="text-stone-400 text-[10px] ml-2 shrink-0">View →</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Clickable Project Tags */}
          {validTags.length > 0 && (
            <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-2xs min-w-0">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-stone-400 mb-2">
                Project Tags
              </h2>
              <div className="flex flex-wrap gap-1.5 min-w-0">
                {validTags.map((tag, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onTagClick?.(tag)}
                    className="text-xs font-mono font-medium px-2.5 py-1 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-amber-500/15 hover:text-amber-800 dark:hover:text-amber-300 transition-colors cursor-pointer break-words-safe"
                    title={`View all projects with tag #${tag}`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Contact help card if email is present */}
          {contactEmail && (
            <div className="p-4 rounded-2xl bg-stone-100/70 dark:bg-stone-900/60 border border-stone-200/60 dark:border-stone-800/60 text-xs text-stone-600 dark:text-stone-400">
              <div className="flex items-center gap-1.5 font-semibold text-stone-800 dark:text-stone-200 mb-1">
                <Mail className="w-3.5 h-3.5 text-amber-600" />
                <span>Questions about this project?</span>
              </div>
              <p className="mb-2">Reach out to the maintainers directly:</p>
              <a
                href={`mailto:${contactEmail}`}
                className="font-mono text-amber-700 dark:text-amber-400 hover:underline"
              >
                {contactEmail}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
