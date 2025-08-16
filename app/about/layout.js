// Filename: /frontend/app/about/layout.js

export const metadata = {
  title: 'The A.R.C. Codex | HapEnews',
  description: 'Explore our mission to restore clarity to public discourse through rigorous analysis, ethical sourcing, and thought synthesis.',
  keywords: [
    'A.R.C. Codex',
    'HapEnews',
    'Integrated Thought Clarifier',
    'media literacy',
    'civil discourse',
    'sentiment analysis',
    'Blue Team',
    'Red Team',
    'Purple Team'
  ],
  robots: 'index, follow',
};

export default function AboutLayout({ children }) {
  return <>{children}</>;
}

