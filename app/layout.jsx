import './globals.css';

export const metadata = {
  title: 'Classic Game Boy SVG',
  description: 'Responsive SVG of a classic Game Boy',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="container">
          {children}
        </main>
      </body>
    </html>
  );
}
