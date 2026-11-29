import './globals.css';

export const metadata = {
  title: 'Dwellora - Discover Spaces That Feel Like Home DEVOPS ISTAD',
  description: 'Find handpicked properties for rent or sale that match your lifestyle and budget.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
