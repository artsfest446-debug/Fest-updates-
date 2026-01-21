
export enum TeamName {
  Fuerza = 'Team Fuerza',
  Valor = 'Team Valor',
  Imperio = 'Team Imperio',
}

export interface Winner {
  name: string;
  team: TeamName;
  grade: string;
  point: number;
}

export interface Program {
  id: string;
  name:string;
  category?: 'on-stage' | 'off-stage';
  firstPrize?: Winner;
  secondPrize?: Winner;
  thirdPrize?: Winner;
}

export interface Team {
  id: TeamName;
  name: string; // Name is now a mutable string
  score: number;
}

export interface SiteContent {
  mainSubtitle: string;
  standingsTitle: string;
  programsTitle: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

// FIX: Added ContactSubmission interface to be used in AppData.
export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  message: string;
  submittedAt: string;
}

export interface AppData {
  teams: Team[];
  programs: Program[];
  siteContent: SiteContent;
  blogPosts: BlogPost[];
  // FIX: Added contactSubmissions to AppData to resolve property does not exist error.
  contactSubmissions: ContactSubmission[];
}