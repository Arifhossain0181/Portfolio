import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects } from '../../data/projects';

type Params = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailsPage({ params }: Params) {
  const resolvedParams = await params;
  const slug = resolvedParams?.slug;

  if (!slug) {
    notFound();
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="project-details-page">
      <div className="container project-details-wrap">
        <p className="section-tag">// Project Details</p>
        <h1 className="section-title project-details-title">{project.name}</h1>
        <p className="project-details-label">{project.label}</p>

        <img src={`/projects/${project.image}`} alt={`${project.name} project preview`} className="project-details-image" />

        <section className="project-details-card">
          <h3>Main Technology Stack</h3>
          <div className="project-stack">
            {project.stack.map((tech) => (
              <span key={tech} className="stack-tag">{tech}</span>
            ))}
          </div>
        </section>

        <section className="project-details-card">
          <h3>Brief Description</h3>
          <p>{project.longDesc}</p>
        </section>

        <section className="project-details-card">
          <h3>Challenges Faced</h3>
          <ul className="modal-challenges">
            {project.challenges.map((challenge) => (
              <li key={challenge}>{challenge}</li>
            ))}
          </ul>
        </section>

        <section className="project-details-card">
          <h3>Potential Improvements / Future Plans</h3>
          <p>{project.future}</p>
        </section>

        <section className="project-details-card">
          <h3>Links</h3>
          <div className="modal-links">
            <a className="modal-link primary" href={project.live} target="_blank" rel="noreferrer">Live Project</a>
            <a className="modal-link secondary" href={project.github} target="_blank" rel="noreferrer">GitHub Repository (Client)</a>
          </div>
        </section>

        <Link href="/#projects" className="btn-secondary project-back-link">← Back to Projects</Link>
      </div>
    </main>
  );
}
