import React, { useEffect, useState, useMemo } from 'react';
import { SiteData, Project } from './types';
import { sanitizeText } from './utils/security';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FilterBar } from './components/FilterBar';
import { ProjectCard } from './components/ProjectCard';
import { ProjectSpotlight } from './components/ProjectSpotlight';
import { ProjectTableView } from './components/ProjectTableView';
import { ProjectDetail } from './components/ProjectDetail';
import { SocialDock } from './components/SocialDock';
import { AlertTriangle, Loader2 } from 'lucide-react';

export const App: React.FC = () => {
  const [data, setData] = useState<SiteData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Routing state
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  // View state
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');

  // Load site.json via relative path
  useEffect(() => {
    let mounted = true;
    fetch('./site.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load site.json: HTTP ${res.status}`);
        }
        return res.json();
      })
      .then((json: SiteData) => {
        if (!mounted) return;
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        console.error('Error fetching site.json:', err);
        setError('Failed to load project catalog data.');
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  // Parse hash route (supports #/projects/<id>, #projects/<id>, etc.)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || '';
      const match = hash.match(/^#\/?projects\/([^/?#]+)/i);
      if (match && match[1]) {
        setActiveProjectId(decodeURIComponent(match[1]));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setActiveProjectId(null);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update document.title dynamically
  useEffect(() => {
    if (!data) return;
    const companyName = sanitizeText(data.company?.name) || 'Ecosystem';

    if (activeProjectId) {
      const target = activeProjectId.toLowerCase();
      const activeProj = data.projects?.find(
        (p) => p.id && p.id.toLowerCase() === target
      );
      const projName = sanitizeText(activeProj?.name);
      document.title = projName ? `${projName} — ${companyName}` : companyName;
    } else {
      const tagline = sanitizeText(data.company?.tagline);
      document.title = tagline ? `${companyName} — ${tagline}` : companyName;
    }
  }, [data, activeProjectId]);

  // Keyboard shortcut listener (Escape to go home, / to search)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeProjectId) {
        window.location.hash = '#/';
      } else if (
        e.key === '/' &&
        !activeProjectId &&
        document.activeElement?.tagName !== 'INPUT'
      ) {
        e.preventDefault();
        const searchInput = document.querySelector(
          'input[type="text"]'
        ) as HTMLInputElement | null;
        searchInput?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProjectId]);

  // Dynamic available statuses from data
  const availableStatuses = useMemo(() => {
    if (!data?.projects) return [];
    const standardMap = new Map<string, string>([
      ['released', 'Released (Ready today)'],
      ['beta', 'Beta'],
      ['in_development', 'In Development'],
      ['archived', 'Archived'],
    ]);
    const found = new Set<string>();
    data.projects.forEach((p) => {
      const s = sanitizeText(p.status).toLowerCase();
      if (s) found.add(s);
    });

    const list: { id: string; label: string }[] = [];
    standardMap.forEach((label, id) => {
      if (found.has(id)) {
        list.push({ id, label });
        found.delete(id);
      }
    });

    found.forEach((customStatus) => {
      list.push({
        id: customStatus,
        label: customStatus,
      });
    });

    return list;
  }, [data]);

  // Extract unique categories with project count
  const categoriesWithCounts = useMemo(() => {
    if (!data?.projects) return [];
    const map = new Map<string, number>();
    data.projects.forEach((p) => {
      const cat = sanitizeText(p.category);
      if (cat) {
        map.set(cat, (map.get(cat) || 0) + 1);
      }
    });
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [data]);

  // Extract unique tags with project count
  const tagsWithCounts = useMemo(() => {
    if (!data?.projects) return [];
    const map = new Map<string, number>();
    data.projects.forEach((p) => {
      p.tags?.forEach((t) => {
        const clean = sanitizeText(t);
        if (clean) map.set(clean, (map.get(clean) || 0) + 1);
      });
    });
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [data]);

  // Filter projects
  const filteredProjects = useMemo(() => {
    if (!data?.projects) return [];
    return data.projects.filter((p) => {
      // Status filter
      if (selectedStatus !== 'all') {
        const pStatus = sanitizeText(p.status).toLowerCase();
        if (pStatus !== selectedStatus.toLowerCase()) return false;
      }

      // Category filter
      if (selectedCategory !== 'all') {
        const pCat = sanitizeText(p.category).toLowerCase();
        if (pCat !== selectedCategory.toLowerCase()) return false;
      }

      // Tag filter
      if (selectedTag !== 'all') {
        const hasTag =
          p.tags?.some(
            (t) => sanitizeText(t).toLowerCase() === selectedTag.toLowerCase()
          ) ?? false;
        if (!hasTag) return false;
      }

      // Search query filter
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const nameMatch = sanitizeText(p.name).toLowerCase().includes(q);
        const tagMatch = sanitizeText(p.tagline).toLowerCase().includes(q);
        const sumMatch = sanitizeText(p.summary).toLowerCase().includes(q);
        const audMatch = sanitizeText(p.audience).toLowerCase().includes(q);
        const idMatch = sanitizeText(p.id).toLowerCase().includes(q);
        const installMatch = sanitizeText(p.install).toLowerCase().includes(q);
        const tagsMatch =
          p.tags?.some((t) => sanitizeText(t).toLowerCase().includes(q)) ?? false;
        if (!nameMatch && !tagMatch && !sumMatch && !audMatch && !idMatch && !tagsMatch && !installMatch) {
          return false;
        }
      }

      return true;
    });
  }, [data, searchQuery, selectedStatus, selectedCategory, selectedTag]);

  const activeProject = useMemo(() => {
    if (!activeProjectId || !data?.projects) return null;
    const target = activeProjectId.toLowerCase();
    return data.projects.find((p) => p.id && p.id.toLowerCase() === target) || null;
  }, [activeProjectId, data]);

  // Find featured project for showcase spotlight if not filtered
  const isDefaultView =
    searchQuery === '' &&
    selectedStatus === 'all' &&
    selectedCategory === 'all' &&
    selectedTag === 'all';

  const spotlightProject = useMemo(() => {
    if (!isDefaultView || viewMode === 'table') return null;
    return filteredProjects.find((p) => p.featured) || null;
  }, [filteredProjects, isDefaultView, viewMode]);

  const gridProjects = useMemo(() => {
    if (spotlightProject && isDefaultView && viewMode === 'grid') {
      return filteredProjects.filter((p) => p.id !== spotlightProject.id);
    }
    return filteredProjects;
  }, [filteredProjects, spotlightProject, isDefaultView, viewMode]);

  const navigateToProject = (id: string) => {
    window.location.hash = `#/projects/${id}`;
  };

  const navigateHome = () => {
    window.location.hash = '#/';
  };

  const handleTagClick = (tag: string) => {
    setSelectedTag(tag);
    setActiveProjectId(null);
    window.location.hash = '#/';
    document.getElementById('projects-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <Loader2 className="w-8 h-8 text-amber-500 animate-spin mb-3" />
        <p className="text-sm font-mono text-stone-500">Loading catalog data...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
        <div className="p-5 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 max-w-md shadow-xs">
          <AlertTriangle className="w-8 h-8 mx-auto mb-2" />
          <h1 className="text-base font-bold mb-1">Failed to Load</h1>
          <p className="text-xs text-stone-600 dark:text-stone-300">
            {error || 'Unable to load project data. Please verify site.json.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-100 transition-colors selection:bg-amber-500/20 selection:text-amber-900 dark:selection:text-amber-200">
      {/* Skip to Content for Keyboard and Screen Reader Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 z-50 px-4 py-2 bg-amber-600 text-white rounded-lg font-semibold shadow-lg text-xs"
      >
        Skip to main content
      </a>

      {/* Dynamic Navbar */}
      <Navbar
        company={data.company}
        activeProjectId={activeProjectId}
        onNavigateHome={navigateHome}
      />

      <main id="main-content" className="flex-1">
        {activeProjectId ? (
          activeProject ? (
            <ProjectDetail
              project={activeProject}
              allProjects={data.projects || []}
              contactEmail={data.company?.contact?.email}
              onBack={navigateHome}
              onNavigateProject={navigateToProject}
              onTagClick={handleTagClick}
            />
          ) : (
            <div className="max-w-2xl mx-auto px-4 py-16 text-center">
              <h2 className="text-2xl font-bold mb-2">Project Not Found</h2>
              <p className="text-sm text-stone-500 mb-6 break-words-safe">
                No project with id "{activeProjectId}" was found in the data catalog.
              </p>
              <button
                onClick={navigateHome}
                className="px-5 py-2.5 rounded-xl bg-stone-900 text-white dark:bg-white dark:text-stone-900 text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                Back to All Projects
              </button>
            </div>
          )
        ) : (
          <>
            {/* High-Clarity Hero Section with Status Usability Guide */}
            <Hero
              company={data.company}
              projects={data.projects || []}
              onExploreClick={() => {
                document
                  .getElementById('projects-section')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
            />

            {/* All Projects Section */}
            <section
              id="projects-section"
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-2">
                <div>
                  <div className="text-xs font-mono font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
                    Complete Catalog
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-stone-950 dark:text-white">
                    Open Source Projects & Tools
                  </h2>
                  <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
                    All tools load dynamically from catalog. Every project is displayed without pagination.
                  </p>
                </div>
              </div>

              {/* Filter and Search Bar with Category Pills, Tag Select & View Switcher */}
              <FilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedStatus={selectedStatus}
                onStatusChange={setSelectedStatus}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                selectedTag={selectedTag}
                onTagChange={setSelectedTag}
                categories={categoriesWithCounts}
                tags={tagsWithCounts}
                statuses={availableStatuses}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                totalProjects={data.projects?.length || 0}
                filteredCount={filteredProjects.length}
                onResetFilters={() => {
                  setSearchQuery('');
                  setSelectedStatus('all');
                  setSelectedCategory('all');
                  setSelectedTag('all');
                }}
              />

              {/* Project Presentation */}
              {filteredProjects.length > 0 ? (
                viewMode === 'table' ? (
                  <div className="pt-6">
                    <ProjectTableView
                      projects={filteredProjects}
                      onOpenDetail={navigateToProject}
                    />
                  </div>
                ) : (
                  <div className="pt-6">
                    {/* Featured Spotlight Card if applicable */}
                    {spotlightProject && (
                      <ProjectSpotlight
                        project={spotlightProject}
                        onOpenDetail={navigateToProject}
                      />
                    )}

                    {/* Standard Project Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
                      {gridProjects.map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          onOpenDetail={navigateToProject}
                          onTagClick={handleTagClick}
                        />
                      ))}
                    </div>
                  </div>
                )
              ) : (
                <div className="py-16 text-center">
                  <p className="text-base font-semibold text-stone-700 dark:text-stone-300">
                    No projects match your filter criteria.
                  </p>
                  <p className="text-xs text-stone-500 mt-1">
                    Try adjusting your search terms or clearing the active filters.
                  </p>
                </div>
              )}
            </section>

            {/* Dedicated Community & Social Channels Showcase */}
            <SocialDock links={data.company?.links} variant="section" />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-stone-200/80 dark:border-stone-800/80 bg-white dark:bg-stone-950 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500 dark:text-stone-400">
          <div>
            © {new Date().getFullYear()} {sanitizeText(data.company?.name) || 'Soup'}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] text-stone-400">
              Offline-ready • 0 external requests • Relative dynamic loading
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
};
