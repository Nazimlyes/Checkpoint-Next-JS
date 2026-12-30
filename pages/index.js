import Image from "next/image";
import Link from "next/link";
import ProjectCard from "../components/ProjectCard";
import styles from "../styles/Portfolio.module.css";

export async function getServerSideProps() {
  const featuredProjects = [
    {
      id: 1,
      title: "Task Manager App",
      description: "Simple task tracking web app built with React and Next.js.",
      tech: "Next.js, CSS Modules",
      image: "/images/project1.png"
    },
    {
      id: 2,
      title: "Weather Dashboard",
      description: "Clean interface showing city weather and forecasts.",
      tech: "JavaScript, REST API",
      image: "/images/project2.png"
    }
  ];

  return {
    props: {
      featuredProjects,
      renderedAt: new Date().toISOString()
    }
  };
}

export default function Home({ featuredProjects, renderedAt }) {
  return (
    <div>
      <section className={styles.hero}>
        <Image
          src="/images/avatar.png"
          alt="Profile picture"
          width={120}
          height={120}
        />
        <div>
          <h1>Hi, I am Alex</h1>
          <p>Software engineering student building web apps with Next.js.</p>
          <Link href="/projects" className={styles.btn}>
            View Projects
          </Link>
        </div>
      </section>

      <section>
        <h2>Featured Projects</h2>
        <div className={styles.grid}>
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <p style={{ marginTop: "16px", fontSize: "14px", color: "#666" }}>
          Server rendered at: {renderedAt}
        </p>
      </section>
    </div>
  );
}
