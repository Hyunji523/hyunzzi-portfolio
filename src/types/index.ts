export interface Contact {
  email: string;
  github: string;
  notion: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  role: string;
  tagline: string;
  intro: string[];
  strengths: string[];
  stats: Stat[];
  contact: Contact;
}

export interface Bullet {
  text: string;
}

export interface SubItem {
  title: string;
  bullets: string[];
}

export interface WorkItem {
  title: string;
  summary: string;
  tags: string[];
  subItems: SubItem[];
}

export interface Experience {
  company: string;
  role: string;
  start: string;
  end: string;
  description: string;
  items: WorkItem[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}
