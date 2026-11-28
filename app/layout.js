export const metadata = {
  title: 'Notes App - DevOps Final Project',
  description: 'Next.js + Spring Boot + PostgreSQL on Kubernetes',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', background: '#f4f6fb', color: '#1d2433' }}>
        {children}
      </body>
    </html>
  );
}
