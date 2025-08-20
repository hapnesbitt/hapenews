// /frontend/app/terms/layout.tsx

export const metadata = {
  title: 'Terms of Service | HapEnews',
  description: 'Our Terms of Service for HapEnews: guiding user behavior, content standards, and platform policies.',
  robots: {
    index: true,
    follow: true,
  },
};

interface TermsLayoutProps {
  children: React.ReactNode;
}

export default function TermsLayout({ children }: TermsLayoutProps) {
  return <>{children}</>;
}

