"use client";

import { useEffect, useState } from "react";
import { getCv, IS_DEMO, uploadCv } from "@/lib/dashboard/api";
import type { CvInfo } from "@/lib/dashboard/types";

export default function MeCvPage() {
  const [cv, setCv] = useState<CvInfo | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  // Local preview of the picked file (before saving); the saved CV's
  // fileUrl takes over once the upload finishes.
  const [pickedUrl, setPickedUrl] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getCv()
      .then((c) => {
        if (!cancelled) setCv(c);
      })
      .catch((err) => {
        if (!cancelled)
          setError(err instanceof Error ? err.message : "Failed to load CV");
      })
      .finally(() => {
        if (!cancelled) setLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Revoke the picked-file preview URL when it is replaced or the
  // page unmounts.
  useEffect(() => {
    return () => {
      if (pickedUrl) URL.revokeObjectURL(pickedUrl);
    };
  }, [pickedUrl]);

  const onPick = (f: File | null) => {
    setFile(f);
    setPickedUrl(f ? URL.createObjectURL(f) : null);
    setError("");
    setOk("");
  };

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Choose a PDF file first.");
      return;
    }
    setError("");
    setOk("");
    setSaving(true);
    try {
      const saved = await uploadCv(file);
      setCv(saved);
      setFile(null);
      setPickedUrl(null);
      setOk(`Saved: ${saved.fileName}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not upload CV");
    } finally {
      setSaving(false);
    }
  };

  const previewSrc = pickedUrl ?? cv?.fileUrl ?? null;

  return (
    <>
      <h1 className="me-h">CV</h1>
      <p className="me-sub">
        The resume PDF downloaded from the /cv page.
      </p>
      {error && <p className="me-error">{error}</p>}
      {ok && <p className="me-ok">{ok}</p>}
      {!loaded ? (
        <p className="me-muted">Loading…</p>
      ) : (
        <div className="me-cv-split">
          <div className="me-cv-col">
            {cv && (
              <>
                <div className="me-row">
                  <div className="me-card">
                    <b style={{ fontSize: 16, wordBreak: "break-all" }}>
                      {cv.fileName}
                    </b>
                    <span>
                      Current CV
                      {cv.uploadedAt ? ` · uploaded ${cv.uploadedAt.slice(0, 10)}` : ""}
                    </span>
                  </div>
                </div>
                {cv.fileUrl && (
                  <p>
                    <a href={cv.fileUrl} target="_blank" rel="noreferrer">
                      Open current PDF ↗
                    </a>
                  </p>
                )}
                {!cv.fileUrl && (
                  <p className="me-muted">
                    Demo upload — file name saved, no PDF stored.
                  </p>
                )}
                {IS_DEMO && (
                  <p className="me-muted">
                    In demo mode the current resume still lives in the
                    frontend&apos;s public/ folder; uploading here only records the
                    file name in this browser.
                  </p>
                )}
                <hr className="me-divider" />
              </>
            )}
            {!cv && (
              <p className="me-muted">
                No CV uploaded yet — upload your resume PDF below and it
                becomes the download on the /cv page.
              </p>
            )}
            <form onSubmit={onSave}>
              <div className="me-field">
                <label htmlFor="cv-file">Upload a new CV (PDF, max 10 MB)</label>
                <input
                  id="cv-file"
                  type="file"
                  accept="application/pdf"
                  onChange={(e) => onPick(e.target.files?.[0] ?? null)}
                />
                {file && (
                  <p className="me-hint">
                    Picked: {file.name} ({(file.size / 1024).toFixed(0)} KB)
                    {IS_DEMO ? " — demo: not uploaded anywhere." : ""}
                  </p>
                )}
              </div>
              <div className="me-form-actions">
                <button type="submit" className="me-btn" disabled={saving || !file}>
                  {saving ? "Uploading…" : "Save CV"}
                </button>
              </div>
            </form>
          </div>
          <div className="me-cv-col">
            <p className="me-cv-title">Preview</p>
            {previewSrc ? (
              <iframe
                className="me-preview-frame"
                src={previewSrc}
                title="CV preview"
              />
            ) : (
              <div className="me-preview-empty">
                <p>
                  No CV to preview yet — pick a PDF on the left and it will
                  appear here.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
