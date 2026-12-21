import './globals.css';

export const metadata = {
  title: 'Hummingbird Labs',
  description:
    'A self-hosted platform engineering lab: an extremely ephemeral homelab operated with production habits.',
  icons: { icon: '/icon.png', apple: '/apple-touch-icon.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
