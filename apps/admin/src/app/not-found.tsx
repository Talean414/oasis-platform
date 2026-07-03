export default function NotFound() {
  return (
    <html>
      <body style={{ background: '#0a0a0a', color: '#f4f4f5', fontFamily: 'sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', margin: 0 }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: 48, fontWeight: 800, color: '#4f46e5' }}>404</h1>
          <p style={{ color: '#a1a1aa' }}>Page not found</p>
          <a href="/" style={{ color: '#4f46e5' }}>Go home</a>
        </div>
      </body>
    </html>
  );
}
