'use client';
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html>
      <body style={{ background: '#0a0a0a', color: '#f4f4f5', fontFamily: 'sans-serif', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', margin: 0 }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontSize: 48, fontWeight: 800, color: '#e11d48' }}>Error</h1>
          <p style={{ color: '#a1a1aa' }}>Something went wrong</p>
          <button onClick={reset} style={{ color: '#4f46e5', background: 'none', border: 'none', cursor: 'pointer' }}>Try again</button>
        </div>
      </body>
    </html>
  );
}
