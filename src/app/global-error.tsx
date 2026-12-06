"use client";

/* Last-resort boundary: replaces the root layout, so it brings its own <html>/<body> and plain styles. */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="fa" dir="rtl">
      <body style={{ margin: 0, minHeight: "100dvh", display: "grid", placeItems: "center", background: "#f7f7f7", fontFamily: "'Yekan Bakh FaNum VF', 'Yekan Bakh', Vazirmatn, Tahoma, sans-serif", color: "#171717" }}>
        <div style={{ textAlign: "center", padding: 32, background: "#fff", borderRadius: 16, boxShadow: "0 0 0 1px #ebebeb, 0 1px 2px rgba(23,23,23,.05)", maxWidth: 380 }}>
          <div style={{ width: 56, height: 56, margin: "0 auto 16px", borderRadius: 999, background: "#fb3748", color: "#fff", display: "grid", placeItems: "center", fontSize: 28, fontWeight: 900 }}>!</div>
          <h1 style={{ fontSize: 20, margin: "0 0 8px" }}>خطای غیرمنتظره</h1>
          <p style={{ fontSize: 14, lineHeight: 1.9, color: "#5c5c5c", margin: "0 0 20px" }}>برنامه با مشکل روبه‌رو شد. صفحه را دوباره بارگذاری کنید.</p>
          <button onClick={reset} style={{ height: 40, padding: "0 24px", border: 0, borderRadius: 999, background: "#694ffd", color: "#fff", fontWeight: 700, fontFamily: "inherit", cursor: "pointer" }}>
            تلاش دوباره
          </button>
        </div>
      </body>
    </html>
  );
}
