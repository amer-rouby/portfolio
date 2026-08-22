export type Project = {
  name: string;
  type: string;
  summary: string;
  impact: string[];
  stack: string[];
};

export type SkillGroup = {
  title: string;
  note: string;
  skills: string[];
};

export type Achievement = {
  value: string;
  title: string;
  description: string;
};