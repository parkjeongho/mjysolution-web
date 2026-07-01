import Link from "next/link";
import "./globals.css";

// Fallback 404 for paths without a locale prefix. Locale-aware routes use
// app/[locale]/not-found.tsx instead. This renders its own <html> because
// the root layout lives under [locale].
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui, sans-serif",
          background: "#ffffff",
          color: "#0a0a0b",
        }}
      >
        <div style={{ textAlign: "center", padding: "2rem" }}>
          <p style={{ fontSize: "3rem", fontWeight: 700, color: "#9c7a33" }}>
            404
          </p>
          <p style={{ marginTop: "0.5rem", color: "#6b6b74" }}>
            Page not found
          </p>
          <Link
            href="/en"
            style={{
              display: "inline-block",
              marginTop: "1.5rem",
              padding: "0.75rem 1.5rem",
              borderRadius: "9999px",
              background: "#0a0a0b",
              color: "#fff",
              textDecoration: "none",
              fontSize: "0.875rem",
              fontWeight: 600,
            }}
          >
            Back to home
          </Link>
        </div>
      </body>
    </html>
  );
}
