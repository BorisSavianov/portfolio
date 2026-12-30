export type Slug = "omnilab" | "dishay-vt" | "mateo" | "brim" | "elia";
export type Names = Record<Slug, string>;
export type Link = { label: string; href: string };
export type Decision = { title: string; text: string };
export type Work = {
  name: string;
  /** Language of the name when it differs from the page. */
  nameLang?: "bg";
  /** Shown beside the name in the project list. */
  line: string;
  lead: string;
  exhibit: { title: string; text: string };
  problem?: string[];
  part: string[];
  decisions?: Decision[];
  result: string[];
  tech?: string[];
  links: Link[];
};
export type Entry = { title: string; meta?: string; text?: string; href?: string };
export type Content = {
  meta: { title: string; description: string };
  ui: {
    skip: string; home: string; about: string; cv: string; write: string; otherLang: string; projects: string; alsoMade: string;
    problem: string; part: string; decisions: string; result: string; tech: string; next: string; mind: string; mindIntro: string;
    noScript: string; contactTitle: string; contact: string; copy: string; copied: string; privacy: string; notFound: string; notFoundText: string; backHome: string;
  };
  home: { lead: string };
  order: Slug[];
  work: Record<Slug, Work>;
  also: Entry[];
  about: { title: string; description: string; sections: { title: string; text: string[] }[] };
  cv: {
    title: string; description: string; profile: string;
    headings: { projects: string; experience: string; awards: string; education: string; skills: string; languages: string };
    /** School and file labels. The school's name appears in the PDF only. */
    city: string; school: string; download: string;
    projects: Entry[]; experience: Entry[]; awards: Entry[]; education: Entry[]; skills: Entry[]; languages: string;
  };
};
