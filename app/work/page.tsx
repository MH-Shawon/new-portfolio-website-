import type { Metadata } from "next";
import Link from "next/link";
import ExperienceList from "@/components/ExperienceList";
import { getExperiences } from "@/lib/services";

export const metadata: Metadata = {
  title: "Work — Md Mohsin Hossain",
  description: "Where Md. Mohsin Hossain has worked and what he built there, newest first.",
};

export default async function WorkPage() {
  const experiences = await getExperiences();
  return (
    <main>
      <section className="wrap" style={{ padding: "26px 20px 70px" }}>
        <Link className="back-link" href="/">
          ← Home
        </Link>
        <h1
          style={{
            fontSize: "26px",
            letterSpacing: "-0.02em",
            margin: "14px 0 8px",
            fontWeight: 700,
          }}
        >
          Work
        </h1>
        <p
          style={{
            color: "var(--muted)",
            margin: 0,
            fontSize: "16px",
            lineHeight: "28px",
            maxWidth: "560px",
          }}
        >
          Where I&apos;ve worked and what I built there, newest first.
        </p>
        <p style={{ margin: "14px 0 0" }}>
          <Link className="view-all" href="/cv">
            View CV
          </Link>{" "}
          <span style={{ color: "var(--muted)", fontSize: "14px" }}>
            — one-page, print-ready version for hiring teams
          </span>
        </p>
        <hr className="divider" style={{ marginTop: "28px" }} />
        <ExperienceList experiences={experiences} collapsible={false} listId="workList" />
      </section>
    </main>
  );
}
