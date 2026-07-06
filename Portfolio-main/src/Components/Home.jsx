import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import myPhoto from "../assets/gangaPhoto.jpeg";
import {
  FaLinkedin,
  FaGithub,
  FaWhatsapp,
  FaDownload,
} from "react-icons/fa";

import { MdEmail } from "react-icons/md";
import { Typewriter } from "react-simple-typewriter";

export default function Home() {
  const [width, setWidth] = useState(window.innerWidth);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = width <= 768;
  const isTablet = width > 768 && width <= 1024;

  return (
    <div style={styles.home(isMobile)}>
      <div style={styles.left}>
        <div style={styles.imageWrapper}>
          <img src={myPhoto} alt="Yerragorla Ganga Bhavani" style={styles.img(isMobile)} />
        </div>
      </div>

      <div style={styles.right(isMobile, isTablet)}>
        <h1 style={styles.title(isMobile)}>
          Hi, I'm {isMobile && <br />}
          <span style={styles.nameWrapper}>
            <span style={styles.nameColor}>Ganga Bhavani</span>
            <span style={styles.hand}>👋</span>
          </span>
        </h1>

        <h3 style={styles.subTitle(isMobile)}>
          <Typewriter
            words={[
              "CSE Student",
              "Java Learner",
              "Python Developer",
              "Tech Enthusiast",
            ]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={90}
            deleteSpeed={50}
            delaySpeed={1500}
          />
        </h3>

        <p style={styles.staticTitle}>Computer Science Engineering Student</p>

        <div style={styles.badge}>🟢 Open to Learn & Work</div>

        <p style={styles.text(isMobile)}>
          Computer Science Engineering student with strong knowledge of
          <span style={styles.highlight}> Java OOPs</span>,
          <span style={styles.highlight}> Python</span>,
          <span style={styles.highlight}> SQL</span>,
          <span style={styles.highlight}> DSA</span>,
          <span style={styles.highlight}> HTML</span>, and
          <span style={styles.highlight}> CSS</span>. Passionate about solving real-world problems,
          learning new technologies, and growing as a software developer.
        </p>

        <div style={styles.socialContainer(isMobile)}>
          <a href="https://linkedin.com/in/ganga12" target="_blank" rel="noopener noreferrer" style={styles.icon(isMobile)}>
            <FaLinkedin />
          </a>

          <a href="https://github.com/ganga12" target="_blank" rel="noopener noreferrer" style={styles.icon(isMobile)}>
            <FaGithub />
          </a>

          <a href="mailto:yerragorlaganga@gmail.com" style={styles.icon(isMobile)}>
            <MdEmail />
          </a>

          <a href="https://wa.me/919036870736" target="_blank" rel="noopener noreferrer" style={styles.icon(isMobile)}>
            <FaWhatsapp />
          </a>
        </div>

        <div style={styles.buttonContainer(isMobile)}>
          <a href="/Yerragorla_Ganga_Bhavani_Resume.docx" download style={styles.resumeBtn(isMobile)}>
            <FaDownload /> &nbsp; Download Resume
          </a>

          <button style={styles.projectBtn(isMobile)} onClick={() => navigate("/certificates")}>
            View Certificates
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  home: (isMobile) => ({
    minHeight: "100vh",
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    gap: isMobile ? "22px" : "45px",
    paddingTop: isMobile ? "92px" : "88px",
    paddingLeft: isMobile ? "18px" : "30px",
    paddingRight: isMobile ? "18px" : "30px",
    paddingBottom: isMobile ? "35px" : "30px",
    boxSizing: "border-box",
    background: "linear-gradient(135deg, #0f172a, #1e3a8a, #111827)",
  }),
  left: { flex: 1, display: "flex", justifyContent: "center" },
  imageWrapper: {
    padding: "8px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #3b82f6, #60a5fa)",
    boxShadow: "0 0 40px rgba(59,130,246,0.45)",
  },
  right: (isMobile, isTablet) => ({
    flex: 1,
    maxWidth: "600px",
    marginLeft: isMobile ? "0" : isTablet ? "35px" : "70px",
    color: "white",
    textAlign: isMobile ? "center" : "left",
  }),
  img: (isMobile) => ({
    width: isMobile ? "200px" : "350px",
    height: isMobile ? "200px" : "350px",
    borderRadius: "50%",
    objectFit: "cover",
    objectPosition: "top",
    border: "5px solid #0f172a",
  }),
  title: (isMobile) => ({
    fontSize: isMobile ? "31px" : "50px",
    fontWeight: "bold",
    marginBottom: "8px",
    lineHeight: "1.15",
  }),
  nameWrapper: { display: "inline-flex", alignItems: "center", gap: "8px", whiteSpace: "nowrap" },
  nameColor: { color: "#60a5fa" },
  hand: { display: "inline-block" },
  subTitle: (isMobile) => ({
    fontSize: isMobile ? "23px" : "28px",
    color: "#60a5fa",
    minHeight: "40px",
    marginBottom: "8px",
    fontWeight: "600",
  }),
  staticTitle: { color: "#cbd5e1", marginBottom: "13px", fontSize: "17px" },
  badge: {
    display: "inline-block",
    padding: "8px 18px",
    borderRadius: "25px",
    background: "#1e293b",
    color: "#86efac",
    marginBottom: "18px",
    fontWeight: "bold",
  },
  text: (isMobile) => ({
    fontSize: isMobile ? "15.5px" : "17px",
    lineHeight: isMobile ? "1.75" : "1.85",
    opacity: 0.95,
    marginBottom: "26px",
  }),
  highlight: { color: "#60a5fa", fontWeight: "bold" },
  socialContainer: (isMobile) => ({
    display: "flex",
    gap: isMobile ? "14px" : "20px",
    marginBottom: "26px",
    justifyContent: isMobile ? "center" : "flex-start",
    flexWrap: "wrap",
  }),
  icon: (isMobile) => ({
    width: isMobile ? "48px" : "56px",
    height: isMobile ? "48px" : "56px",
    borderRadius: "50%",
    background: "#1e293b",
    color: "white",
    fontSize: isMobile ? "22px" : "25px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    textDecoration: "none",
    boxShadow: "0 0 15px rgba(59,130,246,0.2)",
  }),
  buttonContainer: (isMobile) => ({
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
    justifyContent: isMobile ? "center" : "flex-start",
  }),
  resumeBtn: (isMobile) => ({
    padding: isMobile ? "12px 22px" : "14px 28px",
    borderRadius: "35px",
    background: "#2563eb",
    color: "white",
    textDecoration: "none",
    fontWeight: "bold",
    display: "flex",
    alignItems: "center",
    fontSize: isMobile ? "14px" : "16px",
  }),
  projectBtn: (isMobile) => ({
    padding: isMobile ? "12px 22px" : "14px 28px",
    borderRadius: "35px",
    border: "2px solid #3b82f6",
    background: "transparent",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: isMobile ? "14px" : "16px",
  }),
};
