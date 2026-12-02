import React, { useState } from 'react';
import { Project } from '../types';
import { sanitizeText, getStatusBadge, copyToClipboard } from '../utils/security';
import { Terminal, Copy, Check, ArrowRight } from 'lucide-react';

interface ProjectTableViewProps {
  projects: Project[];
  onOpenDetail: (id: string) => void;
}

export const ProjectTableView: React.FC<ProjectTableViewProps> = ({
  projects,
  onOpenDetail,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyInstall = async (id: string, cmd: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const ok = await copyToClipboard(cmd);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <div className="overflow-x-auto rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 shadow-2xs">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/60 text-stone-600 dark:text-stone-400 font-mono uppercase text-[10px] tracking-wider">
            <th className="py-3.5 px-4 font-semibold">Status & Usability</th>
            <th className="py-3.5 px-4 font-semibold">Project Name & Summary</th>
            <th className="py-3.5 px-4 font-semibold">Category</th>
            <th className="py-3.5 px-4 font-semibold hidden md:table-cell">Install Command</th>
            <th className="py-3.5 px-4 font-semibold hidden lg:table-cell">License</th>
            <th className="py-3.5 px-4 font-semibold text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100 dark:divide-stone-800/80">
          {projects.map((p) => {
            const id = sanitizeText(p.id);
            const name = sanitizeText(p.name);
            const tagline = sanitizeText(p.tagline);
            const summary = sanitizeText(p.summary);
            const category = sanitizeText(p.category);
            const installCmd = sanitizeText(p.install);
            const license = sanitizeText(p.license);
            const statusInfo = getStatusBadge(p.status);

            return (
              <tr
                key={id}
                onClick={() => onOpenDetail(id)}
                className="hover:bg-amber-500/5 transition-colors cursor-pointer group"
              >
                {/* Status Column */}
                <td className="py-3 px-4 whitespace-nowrap">
                  <div className="flex flex-col gap-1">
                    <span
                      className={`inline-flex items-center gap-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full border w-fit ${statusInfo.badgeClass}`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current" />
                      <span dir="auto">{statusInfo.label}</span>
                    </span>
                    <span className="text-[10px] text-stone-600 dark:text-stone-400">
                      {statusInfo.usageToday}
                    </span>
                  </div>
                </td>

                {/* Project Name & Tagline/Summary */}
                <td className="py-3 px-4 min-w-[180px] max-w-xs sm:max-w-md">
                  <a
                    href={`#/projects/${encodeURIComponent(id)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onOpenDetail(id);
                    }}
                    dir="auto"
                    className="font-bold text-sm text-stone-950 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors break-words-safe block focus:outline-hidden"
                  >
                    {name}
                  </a>
                  {(tagline || summary) && (
                    <div
                      dir="auto"
                      className="text-[11px] text-stone-600 dark:text-stone-400 line-clamp-1 break-words-safe mt-0.5"
                    >
                      {tagline || summary}
                    </div>
                  )}
                  <div className="text-[10px] font-mono text-stone-500 mt-0.5">
                    id: {id}
                  </div>
                </td>

                {/* Category */}
                <td className="py-3 px-4 whitespace-nowrap">
                  {category ? (
                    <span dir="auto" className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                      {category}
                    </span>
                  ) : (
                    <span className="text-stone-400">—</span>
                  )}
                </td>

                {/* Install Command */}
                <td className="py-3 px-4 hidden md:table-cell max-w-xs">
                  {installCmd ? (
                    <div className="flex items-center gap-1.5 bg-stone-100 dark:bg-stone-950 p-1.5 rounded-lg border border-stone-200/60 dark:border-stone-800 font-mono text-[11px]">
                      <Terminal className="w-3 h-3 text-stone-400 shrink-0" aria-hidden="true" />
                      <span className="truncate select-all text-stone-700 dark:text-stone-300">
                        {installCmd}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleCopyInstall(id, installCmd, e)}
                        className="p-1 hover:bg-stone-200 dark:hover:bg-stone-800 rounded text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 shrink-0 cursor-pointer ml-auto"
                        title="Copy command"
                        aria-label={`Copy install command for ${name}`}
                      >
                        {copiedId === id ? (
                          <Check className="w-3 h-3 text-emerald-500" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3 h-3" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  ) : (
                    <span className="text-stone-400">—</span>
                  )}
                </td>

                {/* License */}
                <td className="py-3 px-4 hidden lg:table-cell whitespace-nowrap font-mono text-[11px] text-stone-500">
                  {license || '—'}
                </td>

                {/* Action */}
                <td className="py-3 px-4 text-right whitespace-nowrap">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-stone-800 dark:text-stone-200 group-hover:text-amber-600 dark:group-hover:text-amber-400">
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
