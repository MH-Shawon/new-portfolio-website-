"use client";

// CV actions row: Print (window.print() — a user-requested feature
// that works in a real browser) and Download. The download defaults to
// the resume PDF shipped in public/; the /cv page passes the uploaded
// CV from the backend when one exists in /me.
export default function CvActions({
  downloadHref = "/Mohsin-Hossain-Resume.pdf",
  downloadName = "Mohsin_Hossain_Resume_2026.pdf",
}: {
  downloadHref?: string;
  downloadName?: string;
}) {
  return (
    <div className="cv-actions">
      <button type="button" className="btn" onClick={() => window.print()}>
        Print / Save as PDF
      </button>
      <a className="btn" href={downloadHref} download={downloadName}>
        Download resume (PDF)
      </a>
      <p className="cv-actions-note">
        <strong style={{ color: "var(--ink)" }}>For HR:</strong> “Download resume (PDF)” saves
        the original resume file. “Print / Save as PDF” prints this page instead — choose “Save
        as PDF” in the print dialog for a clean one-page, black-on-white sheet with navigation
        and buttons removed.
      </p>
    </div>
  );
}
