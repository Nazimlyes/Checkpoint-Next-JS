import Image from "next/image";
import styles from "../styles/Portfolio.module.css";

export default function ProjectCard({ project }) {
  return (
    <div className={styles.card}>
      <Image
        src={project.image}
        alt={project.title}
        width={600}
        height={400}
      />
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <p><strong>Tech:</strong> {project.tech}</p>
    </div>
  );
}
