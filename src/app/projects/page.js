import Page, { PageHeader } from "@/components/Page";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { projects } from "@/content/projects";

export const metadata = {
  title: "Projects",
  description: "Full-stack apps, academic systems and machine learning projects by Abiral Shrestha.",
};

export default function ProjectsPage() {
  return (
    <Page>
      <PageHeader
        eyebrow={`${projects.length} projects · 2022 – 2026`}
        title={
          <>
            Projects & <em className="serif-italic">case studies</em>
          </>
        }
      >
        From an order tracker for a local furniture business to real-time classroom monitoring with deep learning.
        Open any project for the full story: the problem, how I approached it, and what came out of it.
      </PageHeader>
      <section className="container-x">
        <ProjectsExplorer />
      </section>
    </Page>
  );
}
