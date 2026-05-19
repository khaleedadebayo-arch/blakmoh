export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  initials: string;
  bio?: string;
};

export const teamMembers: TeamMember[] = [
  {
    slug: 'mohammad-ahmed',
    name: 'Mohammad Ahmed',
    role: 'CEO/Lead Consultant',
    initials: 'MA',
    bio: 'Mohammed, a seasoned psychologist with over a decade of experience, holds degrees in Counselling, Career Counselling Psychology, and is pursuing a PhD in Clinical Psychology. He is a staunch advocate of strengths-based psychology, focusing on building positive psychological resources in individuals and organizations. As a member of various associations including CASSON and PoPAN, he is deeply involved in promoting mental health awareness and suicide prevention. Mohammed serves as a consultant for multiple projects, particularly in child development with "A Mothers Love Initiative," and runs two consulting firms, DatePalm and BlakMoh Consulting, offering tailored solutions for personal and professional growth. Married with a daughter, he is dedicated to both his family and his passion for enhancing human potential.',
  },
  {
    slug: 'da-oluwole',
    name: 'Prof D.A Oluwole',
    role: 'Member, Board of Expert — Psychological Services',
    initials: 'DO',
  },
  {
    slug: 'abdulrahman-lekk',
    name: 'Mr Abdulrahman Lekk',
    role: 'Member, Board of Expert — Management Consulting',
    initials: 'AL',
  },
  {
    slug: 'bukola-lawal',
    name: 'Dr Bukola Lawal',
    role: 'Member, Board of Experts, Test & Measurement',
    initials: 'BL',
  },
  {
    slug: 'temitope-adeleye',
    name: 'Dr Temitope Adeleye',
    role: 'Member, Board of Experts',
    initials: 'TA',
  },
];

export function getTeamMember(slug: string) {
  return teamMembers.find((member) => member.slug === slug);
}

