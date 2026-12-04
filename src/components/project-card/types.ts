export type ProjectSection = {
  id: string;
  label: string;
  title: string;
  body: string;
  bullets?: string[];
  callout?: { title: string; body: string };
  metrics?: Array<{ value: string; label: string }>;
};

export type ProjectCardData = {
  number: string;
  eyebrow: string;
  title: string;
  summary: string;
  identityDescription: string;
  tags: string[];
  sections: ProjectSection[];
};
