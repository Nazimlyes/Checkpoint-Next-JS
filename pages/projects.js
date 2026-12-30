import ProjectCard from "../components/ProjectCard";
import styles from "../styles/Portfolio.module.css";

export async function getServerSideProps() {
  const projects = [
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
    props: { projects }
  };
}

export default function Projects({ projects }) {
  return (
    <div>
      <h1>My Projects</h1>
      <div className={styles.grid}>
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
