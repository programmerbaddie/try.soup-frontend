export interface CompanyLink {
  kind?: string | null;
  label?: string | null;
  url?: string | null;
}

export interface CompanyContact {
  email?: string | null;
}

export interface Company {
  name: string;
  tagline?: string | null;
  about?: string | null;
  contact?: CompanyContact | null;
  links?: CompanyLink[] | null;
}

export interface ProjectLink {
  kind?: string | null;
  label?: string | null;
  url?: string | null;
}

export interface Highlight {
  value?: string | null;
  label?: string | null;
}

export interface Feature {
  title?: string | null;
  text?: string | null;
}

export interface Project {
  id: string;
  name: string;
  tagline?: string | null;
  summary?: string | null;
  description?: string | null;
  audience?: string | null;
  status: string;
  status_note?: string | null;
  category?: string | null;
  tags?: string[] | null;
  license?: string | null;
  install?: string | null;
  links?: ProjectLink[] | null;
  highlights?: Highlight[] | null;
  features?: Feature[] | null;
  image?: string | null;
  parent?: string | null;
  featured?: boolean | null;
  updated?: string | null;
}

export interface SiteData {
  schema?: number;
  company: Company;
  projects: Project[];
}

export type StatusCategory = 'released' | 'beta' | 'in_development' | 'archived' | 'other';
