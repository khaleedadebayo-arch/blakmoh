export type ArticleMeta = {
  title: string;
  excerpt: string;
  date: string;
  comments: number;
  path: string;
  category: string;
};

export const articles: ArticleMeta[] = [
  {
    title: 'The Father Factor',
    excerpt: 'The Father Factor. A few weeks ago, I had the privilege of speaking on the topic of "Breaking the Cycle: Empowering Fathers to Raise Emotionally Healthy Sons."',
    date: 'September 16, 2024',
    comments: 0,
    path: '/journal/father-factor',
    category: 'BLAKMOH WELLBEING',
  },
  {
    title: 'The Limits of Self-Disclosure in Therapy: The Dangers of Trauma Bonding',
    excerpt: '"One of the hardest parts of therapy is revealing ourselves." The Limits of Self-Disclosure in Therapy explores how over-sharing can blur professional boundaries.',
    date: 'September 16, 2024',
    comments: 0,
    path: '/journal/self-disclosure',
    category: 'journal',
  },
  {
    title: 'Challenging Experiences or Traumatic Experiences: The Use, Abuse, and Misuse of the word- "Trauma"',
    excerpt: 'The word "trauma" has become a ubiquitous part of everyday language. But are we using it correctly? This piece unpacks the clinical meaning versus popular usage.',
    date: 'September 16, 2024',
    comments: 0,
    path: '/journal/trauma',
    category: 'THE HELPING TRIBE',
  },
  {
    title: 'Depression and Sense of Agency',
    excerpt: '"The greatest discovery of my generation is that a human being can alter his life by altering his attitudes." — William James. Depression often strips individuals of their sense of control.',
    date: 'September 16, 2024',
    comments: 0,
    path: '/journal/depression-agency',
    category: 'journal',
  },
  {
    title: 'Finding Hope in Despair: The Role of Spiritual Coping and Social Support in Navigating Terminal Illness and End-of-Life Care',
    excerpt: '"Who no go, no know. Who no come, no see." Facing a terminal illness, either personally or through a loved one, is one of life\'s most profound challenges.',
    date: 'September 16, 2024',
    comments: 0,
    path: '/journal/hope-despair',
    category: "THE HELPING TRIBE'S JOURNEY",
  },
];

export const articleCategories = Array.from(new Set(articles.map((article) => article.category)));

