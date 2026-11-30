import React, { useState } from 'react';
import { Project } from '../types';
import {
  sanitizeText,
  getStatusBadge,
  splitParagraphs,
  isSafeUrl,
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
  FileText,
  Download,
  BookOpen,
  Video,
  Users,
  Share2,
  Globe,
  Code2,
} from 'lucide-react';

interface ProjectDetailProps {
  project: Project;
  allProjects: Project[];
  onBack: () => void;
  onNavigateProject: (id: string) => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({
  project,
  allProjects,
  onBack,
  onNavigateProject,
}) => {
  const [copied, setCopied] = useState(false);
  const [imageError, setImageError] = useState(false);

  const id = sanitizeText(project.id);
  const name = sanitizeText(project.name);
  const tagline = sanitizeText(project.tagline);
  const summary = sanitizeText(project.summary);
  const audience = sanitizeText(project.audience);
  const category = sanitizeText(project.category);
  const statusNote = sanitizeText(project.status_note);
  const license = sanitizeText(project.license);
  const installCmd = sanitizeText(project.install);
  const image = sanitizeText(project.image);
  const parentId = sanitizeText(project.parent);
  const updated = sanitizeText(project.updated);
  const statusInfo = getStatusBadge(project.status);

  const descParagraphs = splitParagraphs(project.description);

  // Find parent project if exists
  const parentProject = parentId
    ? allProjects.find((p) => p.id === parentId)
    : null;

  // Find child projects
  const childProjects = allProjects.filter((p) => p.parent === id);

  const copyInstall = () => {
    if (!installCmd) return;
    navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getLinkIcon = (kind: string | null | undefined) => {
    const k = sanitizeText(kind).toLowerCase();
    switch (k) {
      case 'github':
        return (
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
          </svg>
        );
      case 'docs':
      case 'paper':
        return <BookOpen className="w-4 h-4" />;
      case 'download':
        return <Download className="w-4 h-4" />;
      case 'video':
        return <Video className="w-4 h-4" />;
      case 'community':
        return <Users className="w-4 h-4" />;
      case 'social':
        return <Share2 className="w-4 h-4" />;
      case 'site':
      default:
        return <Globe className="w-4 h-4" />;
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fadeIn">
      {/* Top Navigation */}
      <div className="flex items-center justify-between gap-4 mb-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-stone-700 dark:text-stone-300 hover:text-amber-600 dark:hover:text-amber-400 p-2 -ml-2 rounded-lg hover:bg-stone-200/50 dark:hover:bg-stone-800/50 transition-colors cursor-pointer"
          aria-label="Back to all projects"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Projects</span>
        </button>

        <div className="text-xs font-mono text-stone-400 dark:text-stone-500">
          id: {id}
        </div>
      </div>

      {/* Main Header */}
      <header className="mb-8">
        {/* Status / Category / License Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${statusInfo.badgeClass}`}
          >
            <span className="w-2 h-2 rounded-full bg-current opacity-80" />
            <span>{statusInfo.label}</span>
          </span>

          <span className="text-xs font-medium text-stone-600 dark:text-stone-400 bg-stone-100 dark:bg-stone-800 px-3 py-1 rounded-full">
            {statusInfo.usageToday}
          </span>

          {project.featured && (
            <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300">
              <Sparkles className="w-3 h-3" />
              Featured
            </span>
          )}

          {category && (
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-stone-200/70 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
              {category}
            </span>
          )}

          {license && (
            <span className="inline-flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400 px-2.5 py-1 rounded-full border border-stone-200 dark:border-stone-800">
              <Shield className="w-3 h-3" />
              <span>{license}</span>
            </span>
          )}

          {updated && (
            <span className="inline-flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400 px-2.5 py-1 rounded-full border border-stone-200 dark:border-stone-800">
              <Calendar className="w-3 h-3" />
              <span>Updated: {updated}</span>
            </span>
          )}
        </div>

        {/* Project Name */}
        <h1 className="text-3xl sm:text-5xl font-extrabold text-stone-950 dark:text-white tracking-tight break-words-safe mb-3">
          {name}
        </h1>

        {/* Tagline */}
        {tagline && (
          <p className="text-lg sm:text-xl font-medium text-amber-700 dark:text-amber-400 break-words-safe mb-4">
            {tagline}
          </p>
        )}

        {/* Status note */}
        {statusNote && (
          <div className="p-3 rounded-xl bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-sm text-stone-600 dark:text-stone-300 italic break-words-safe mb-6">
            <span className="font-semibold not-italic">Status Note: </span>
            {statusNote}
          </div>
        )}
      </header>

      {/* Optional Project Image with graceful fallback */}
      {image && !imageError && (
        <div className="mb-8 rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-100 dark:bg-stone-900 max-h-96 flex items-center justify-center">
          <img
            src={image}
            alt={name}
            onError={() => setImageError(true)}
            className="max-h-96 w-full object-contain p-4"
          />
        </div>
      )}

      {/* Grid: Main Content & Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (2 Cols): Summary, Description, Features, Highlights */}
        <div className="lg:col-span-2 space-y-8">
          {/* Summary Card */}
          {summary && (
            <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
                Overview & Summary
              </h2>
              <p className="text-base text-stone-800 dark:text-stone-200 leading-relaxed break-words-safe">
                {summary}
              </p>
            </section>
          )}

          {/* Description */}
          {descParagraphs.length > 0 && (
            <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-4">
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
          {project.highlights && project.highlights.length > 0 && (
            <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-4">
                Key Metrics & Highlights
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {project.highlights.map((h, i) => {
                  const val = sanitizeText(h.value);
                  const lbl = sanitizeText(h.label);
                  if (!val && !lbl) return null;
                  return (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200/60 dark:border-stone-800/60"
                    >
                      <div className="text-xl sm:text-2xl font-extrabold text-stone-950 dark:text-white break-words-safe">
                        {val}
                      </div>
                      <div className="text-xs text-stone-500 dark:text-stone-400 mt-1 break-words-safe">
                        {lbl}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Features */}
          {project.features && project.features.length > 0 && (
            <section className="p-5 sm:p-6 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-4">
                Key Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.features.map((feat, i) => {
                  const title = sanitizeText(feat.title);
                  const text = sanitizeText(feat.text);
                  if (!title && !text) return null;
                  return (
                    <div
                      key={i}
                      className="p-4 rounded-xl bg-stone-50 dark:bg-stone-950/60 border border-stone-200/60 dark:border-stone-800/60"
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
        <div className="space-y-6">
          {/* Install Command */}
          {installCmd && (
            <div className="p-5 rounded-2xl bg-linear-to-b from-stone-900 to-stone-950 text-white shadow-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-amber-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" />
                  Quick Install
                </span>
                <button
                  onClick={copyInstall}
                  className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white transition-colors"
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
              <div className="bg-stone-950/80 p-3 rounded-xl border border-stone-800 font-mono text-xs select-all break-all text-amber-200">
                {installCmd}
              </div>
            </div>
          )}

          {/* Target Audience */}
          {audience && (
            <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" />
                Who It's For
              </h2>
              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed break-words-safe">
                {audience}
              </p>
            </div>
          )}

          {/* Links (strictly validated with isSafeUrl) */}
          {project.links && project.links.length > 0 && (
            <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3">
                Resources & Documentation
              </h2>
              <div className="space-y-2">
                {project.links.map((link, idx) => {
                  const label = sanitizeText(link.label) || 'Link';
                  const url = link.url;
                  const safe = isSafeUrl(url);

                  if (!safe) {
                    // Malicious or unsupported scheme: render as unclickable plain text
                    return (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-stone-100 dark:bg-stone-800/50 text-xs text-stone-500 dark:text-stone-400"
                      >
                        <span className="font-medium">{label}</span>
                        <span className="text-[10px] text-stone-400">Plain text</span>
                      </div>
                    );
                  }

                  return (
                    <a
                      key={idx}
                      href={url!}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center justify-between p-2.5 rounded-xl border border-stone-200 dark:border-stone-800 hover:border-amber-500/50 hover:bg-amber-500/5 text-stone-800 dark:text-stone-200 text-xs font-medium transition-colors group"
                    >
                      <div className="flex items-center gap-2">
                        {getLinkIcon(link.kind)}
                        <span>{label}</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:text-amber-600 transition-opacity" />
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* Project Hierarchy / Relations */}
          {(parentProject || parentId || childProjects.length > 0) && (
            <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" />
                Related Projects
              </h2>

              {/* Parent Project */}
              {parentId && (
                <div className="mb-4">
                  <div className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 mb-1">
                    Part of / Parent Project:
                  </div>
                  {parentProject ? (
                    <button
                      onClick={() => onNavigateProject(parentProject.id)}
                      className="w-full text-left p-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-900 dark:text-amber-300 text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>{parentProject.name}</span>
                      <span>→</span>
                    </button>
                  ) : (
                    <div className="p-2.5 rounded-xl bg-stone-100 dark:bg-stone-800/60 text-xs text-stone-500">
                      Parent ID: {parentId} (Not in catalog)
                    </div>
                  )}
                </div>
              )}

              {/* Child Projects */}
              {childProjects.length > 0 && (
                <div>
                  <div className="text-[11px] font-semibold text-stone-500 dark:text-stone-400 mb-1.5">
                    Sub-projects & Extensions:
                  </div>
                  <div className="space-y-1.5">
                    {childProjects.map((child) => (
                      <button
                        key={child.id}
                        onClick={() => onNavigateProject(child.id)}
                        className="w-full text-left p-2 rounded-lg border border-stone-200 dark:border-stone-800 hover:bg-stone-100 dark:hover:bg-stone-800 text-xs text-stone-800 dark:text-stone-200 flex items-center justify-between transition-colors cursor-pointer"
                      >
                        <span className="font-medium truncate">{child.name}</span>
                        <span className="text-stone-400 text-[10px]">View →</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tags */}
          {project.tags && project.tags.length > 0 && (
            <div className="p-5 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800/80 shadow-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
                Tags
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag, idx) => {
                  const safeTag = sanitizeText(tag);
                  if (!safeTag) return null;
                  return (
                    <span
                      key={idx}
                      className="text-xs font-medium px-2.5 py-1 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300"
                    >
                      #{safeTag}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
