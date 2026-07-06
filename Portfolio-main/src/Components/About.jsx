import { useState, useEffect } from "react";

export default function About() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = width <= 768;
  const isTablet = width > 768 && width <= 1024;

  return (
    <div style={styles.about(isMobile)}>
      <h1 style={styles.title(isMobile)}>About Me</h1>

      <p style={styles.para(isMobile)}>
        I am a <b>Computer Science Engineering student</b> with strong knowledge of
        <b> Java OOPs</b>, <b>Python</b>, <b>SQL</b>, and
        <b> Data Structures & Algorithms</b>. I am also skilled in web development
        using <b>HTML</b> and <b>CSS</b>, and database management using <b>MySQL</b>.
      </p>

      <p style={styles.para(isMobile)}>
        I am passionate about solving real-world problems, learning new technologies,
        and improving my programming fundamentals. I have basic knowledge of AI and
        Machine Learning concepts and web development.
      </p>

      <p style={styles.para(isMobile)}>
        I am looking for opportunities where I can apply my academic knowledge,
        improve my teamwork skills, and grow professionally in the IT field.
      </p>

      <div style={styles.card(isMobile, isTablet)}>
        <h2 style={styles.subTitle}>Education</h2>

        <div style={styles.eduBox}>
          <h3 style={styles.eduTitle}>B.Tech – Computer Science & Engineering</h3>
          <p style={styles.eduText}>Sri Sai Institute of Technology and Science</p>
          <p style={styles.eduText}>Duration: 2023 – 2027</p>
        </div>

        <div style={styles.eduBox}>
          <h3 style={styles.eduTitle}>Intermediate</h3>
          <p style={styles.eduText}>CN Raju Junior College</p>
          <p style={styles.eduText}>Duration: 2021 – 2022</p>
        </div>

        <div style={styles.eduBox}>
          <h3 style={styles.eduTitle}>SSC</h3>
          <p style={styles.eduText}>Main Raju High School</p>
          <p style={styles.eduText}>Year: 2020</p>
        </div>
      </div>

      <div style={styles.card(isMobile, isTablet)}>
        <h2 style={styles.subTitle}>Technical Skills</h2>

        <ul style={styles.list(isMobile)}>
          <li>Java OOPs, Python, C++, DSA</li>
          <li>HTML, CSS, Express.js</li>
          <li>SQL and MySQL</li>
          <li>Git, GitHub and LinkedIn</li>
          <li>DBMS, Operating Systems, Computer Networks</li>
        </ul>
      </div>

      <div style={styles.card(isMobile, isTablet)}>
        <h2 style={styles.subTitle}>Soft Skills</h2>

        <ul style={styles.list(isMobile)}>
          <li>Problem Solving</li>
          <li>Time Management</li>
          <li>Adaptability</li>
          <li>Continuous Learning Mindset</li>
          <li>Teamwork and Communication</li>
        </ul>
      </div>
    </div>
  );
}

const styles = {
  about: (isMobile) => ({
    minHeight: "100vh",
    padding: isMobile ? "90px 20px" : "100px 140px",
    color: "#0f172a",
    background: `
      radial-gradient(circle at top left, #e0f2fe, transparent 40%),
      radial-gradient(circle at bottom right, #ede9fe, transparent 40%),
      linear-gradient(135deg, #f8fafc, #eef2ff)
    `,
  }),

  title: (isMobile) => ({
    fontSize: isMobile ? "32px" : "46px",
    marginBottom: "30px",
    fontWeight: "700",
    textAlign: isMobile ? "center" : "left",
  }),

  para: (isMobile) => ({
    fontSize: isMobile ? "15px" : "17px",
    marginBottom: "20px",
    lineHeight: "1.9",
    maxWidth: "950px",
    textAlign: isMobile ? "center" : "left",
  }),

  card: (isMobile, isTablet) => ({
    marginTop: "40px",
    padding: isMobile ? "20px" : "30px",
    maxWidth: isMobile ? "100%" : isTablet ? "90%" : "700px",
    background: "rgba(255,255,255,0.75)",
    borderRadius: "16px",
    boxShadow: "0 25px 50px rgba(0,0,0,0.12)",
    backdropFilter: "blur(8px)",
  }),

  subTitle: {
    fontSize: "26px",
    marginBottom: "15px",
    color: "#2563eb",
  },

  eduBox: {
    background: "rgba(255,255,255,0.8)",
    padding: "18px",
    borderRadius: "12px",
    borderLeft: "4px solid #2563eb",
    marginTop: "14px",
    lineHeight: "1.8",
  },

  eduTitle: {
    fontSize: "18px",
    marginBottom: "8px",
  },

  eduText: {
    fontSize: "15px",
    marginBottom: "4px",
  },

  list: (isMobile) => ({
    paddingLeft: isMobile ? "16px" : "22px",
    lineHeight: "1.9",
    fontSize: isMobile ? "15px" : "16px",
  }),
};
