// Filename: /frontend/app/privacy/layout.js

export const metadata = {
  title: 'Privacy Policy | HapEnews',
  description: 'Our commitment to user privacy at HapEnews and the Integrated Thought Clarifier.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function PrivacyLayout({ children }) {
  return <>{children}</>;
}

