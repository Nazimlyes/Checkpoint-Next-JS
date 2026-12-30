import Image from "next/image";
import styles from "../styles/Portfolio.module.css";

export async function getServerSideProps() {
  const skills = ["JavaScript", "React", "Next.js", "HTML & CSS", "Git"];
  return {
    props: { skills }
  };
}

export default function About({ skills }) {
  return (
    <div>
      <h1>About Me</h1>
      <div className={styles.hero} style={{ marginTop: "16px" }}>
        <Image
          src="/images/avatar.png"
          alt="Alex profile"
          width={120}
          height={120}
        />
        <p>
          I am a software engineering student focused on learning full-stack web
          development, clean code, and modern frameworks like Next.js.
        </p>
      </div>

      <h2>Skills</h2>
      <ul style={{ marginTop: "12px", paddingLeft: "20px" }}>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </div>
  );
}
