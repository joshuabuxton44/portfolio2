
export interface Project {
  id: string;
  title: string;
  category: 'VIDEO' | 'PHOTO' | 'PODCAST' | 'EVENTS' | 'OTHER';
  year: string;
  imageUrl: string;
  videoUrl?: string;
  gallery?: string[];
  defaultDescription: string;
}

export interface CaseStudy {
  id: string;
  client: string;
  title: string;
  role: string;
  description: string;
  stats: string;
  imageUrl: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface SiteData {
  profileImage: string;
  profileHeadline: string;
  profileBio: string;
  projects: Project[];
  caseStudies: CaseStudy[];
  timeline: TimelineEvent[];
}

export enum ViewState {
  GRID = 'GRID',
  ADMIN = 'ADMIN'
}