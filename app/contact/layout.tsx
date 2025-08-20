// layout.tsx
export const metadata = {
  title: 'Contact | HapEnews',
  description: 'Get in touch with Ross Nesbitt. Professional inquiries, consulting, and collaboration.',
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

