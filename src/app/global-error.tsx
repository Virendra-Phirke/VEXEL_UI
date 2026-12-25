"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#08080a",
          color: "#f2f0ec",
          fontFamily: "system-ui, -apple-system, sans-serif",
          padding: "24px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "11px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#f06464",
            fontFamily: "ui-monospace, monospace",
          }}
        >
          Unexpected Error
        </p>
        <h1 style={{ margin: "16px 0 0", fontSize: "32px", fontWeight: 500 }}>
          Unable to render this view.
        </h1>
        <p
          style={{
            margin: "12px 0 0",
            maxWidth: "420px",
            fontSize: "14px",
            lineHeight: 1.6,
            color: "#9d9a94",
          }}
        >
          A client update or temporary chunk error interrupted rendering. Retry
          below or reload the page to fetch the latest assets.
        </p>
        <div
          style={{
            marginTop: "28px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "12px",
          }}
        >
          <button
            type="button"
            onClick={() => reset()}
            style={{
              cursor: "pointer",
              borderRadius: "9999px",
              border: "none",
              backgroundColor: "#f2f0ec",
              color: "#050507",
              padding: "10px 20px",
              fontSize: "13px",
              fontWeight: 600,
            }}
          >
            Try Again
          </button>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{
              cursor: "pointer",
              borderRadius: "9999px",
              border: "1px solid #32323e",
              backgroundColor: "#0e0e11",
              color: "#f2f0ec",
              padding: "10px 20px",
              fontSize: "13px",
              fontWeight: 500,
            }}
          >
            Reload Page
          </button>
        </div>
      </body>
    </html>
  );
}
