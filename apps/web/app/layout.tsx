import '../styles/global.css'

export const metadata = {
    title: 'Color Agent — Find Your Perfect Match',
    description:
        'The open-source paint comparison tool for miniature painters. Cross-vendor search powered by OKLCH color science.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
