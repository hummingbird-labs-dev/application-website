import './globals.css';

export const metadata = {
  title: 'Hummingbird Labs',
  description:
    'A self-hosted platform engineering lab: a homelab operated with production habits.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
