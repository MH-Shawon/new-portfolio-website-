"use client";

import { API_BASE, IS_DEMO } from "@/lib/dashboard/api";

// Banner shown at the top of every dashboard section. Demo mode is
// explicit: nothing leaves the browser until the API URL is set.
export default function ModeBanner() {
  if (IS_DEMO) {
    return (
      <p className="me-banner">
        <b>DEMO MODE</b> — no backend connected. Changes are stored in
        this browser only (localStorage) and the public site is untouched.
        Set <code>NEXT_PUBLIC_API_URL</code> to go live.
      </p>
    );
  }
  return (
    <p className="me-banner live">
      <b>LIVE</b> — connected to <code>{API_BASE}</code>. Changes here
      update the backend database.
    </p>
  );
}
