import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [screen, setScreen] = useState(window.innerWidth);

  // Screen resize
  useEffect(() => {
    const handleResize = () => {
      setScreen(window.innerWidth);

      if (window.innerWidth > 992) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () =>
      window.removeEventListener(
        "resize",
        handleResize
      );
  }, []);

  const isMobile = screen <= 992;

  return (
    <>
      <style>
        {`
          @keyframes gradientMove {
            0% {
              background-position: 0% 50%;
            }

            50% {
              background-position: 100% 50%;
            }

            100% {
              background-position: 0% 50%;
            }
          }

          .logo-box {
            transition: 0.3s ease;
            cursor: pointer;
          }

          .logo-box:hover {
            transform: scale(1.08);
          }

          .nav-links a,
          .nav-links button {
            position: relative;
            text-decoration: none;
            color: #e2e8f0;
            font-weight: 500;
            padding: 10px 16px;
            border-radius: 10px;
            transition: 0.3s ease;
            background: transparent;
            border: none;
            cursor: pointer;
            font-size: 15px;
          }

          .nav-links a:hover,
          .nav-links button:hover {
            color: #60a5fa;
            background:
              rgba(96,165,250,0.12);
            transform:
              translateY(-2px);
          }

          .nav-links a::after,
          .nav-links button::after {
            content: "";
            position: absolute;
            left: 50%;
            bottom: 4px;
            width: 0;
            height: 2px;
            background: #60a5fa;
            transition: 0.3s ease;
            transform:
              translateX(-50%);
          }

          .nav-links a:hover::after,
          .nav-links button:hover::after {
            width: 65%;
          }

          .resume-btn {
            transition: 0.3s ease;
          }

          .resume-btn:hover {
            transform:
              translateY(-2px);
          }
        `}
      </style>

      <div style={styles.nav}>
        {/* LOGO */}
        <div style={styles.logoWrapper}>
          <div
            className="logo-box"
            style={styles.logoBox}
          >
            <div style={styles.logoText}>
              Y
            </div>
          </div>

          <h2 style={styles.name}>
            YERRAGORLA
          </h2>
        </div>

        {/* HAMBURGER */}
        {isMobile && (
          <div
            style={styles.hamburger}
            onClick={() =>
              setOpen(!open)
            }
          >
            ☰
          </div>
        )}

        {/* LINKS */}
        <div
          className="nav-links"
          style={styles.links(
            isMobile,
            open
          )}
        >
          <Link
            to="/"
            onClick={() =>
              setOpen(false)
            }
          >
            Home
          </Link>

          <Link
            to="/about"
            onClick={() =>
              setOpen(false)
            }
          >
            About
          </Link>


          <Link
            to="/certificates"
            onClick={() =>
              setOpen(false)
            }
          >
            Certificates
          </Link>

          <Link
            to="/contact"
            onClick={() =>
              setOpen(false)
            }
          >
            Contact
          </Link>

          {/* RESUME */}
          <a
            href="/Yerragorla_Ganga_Bhavani_Resume.docx"
            target="_blank"
            rel="noreferrer"
            className="resume-btn"
            style={styles.resumeBtn}
          >
            Resume
          </a>
        </div>
      </div>
    </>
  );
}

const styles = {
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    height: "78px",
    padding: "0 40px",

    background:
      "linear-gradient(135deg, rgba(15,23,42,0.95), rgba(30,41,59,0.92), rgba(15,23,42,0.95))",

    backgroundSize: "300% 300%",
    animation:
      "gradientMove 12s ease infinite",

    backdropFilter: "blur(14px)",
    WebkitBackdropFilter:
      "blur(14px)",

    borderBottom:
      "1px solid rgba(255,255,255,0.08)",

    display: "flex",
    alignItems: "center",
    justifyContent:
      "space-between",

    zIndex: 1000,

    boxShadow:
      "0 8px 28px rgba(0,0,0,0.28)",
  },

  logoWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },

  logoBox: {
    width: "46px",
    height: "46px",
    borderRadius: "14px",

    background:
      "linear-gradient(135deg,#3b82f6,#6366f1)",

    display: "flex",
    alignItems: "center",
    justifyContent: "center",

    boxShadow:
      "0 0 20px rgba(59,130,246,0.25)",
  },

  logoText: {
    fontWeight: "900",
    fontSize: "22px",
    color: "white",
  },

  name: {
    color: "#f8fafc",
    fontSize: "20px",
    fontWeight: "700",
  },

  hamburger: {
    fontSize: "30px",
    color: "white",
    cursor: "pointer",
  },

  links: (isMobile, open) => ({
    display: isMobile
      ? open
        ? "flex"
        : "none"
      : "flex",

    flexDirection:
      isMobile
        ? "column"
        : "row",

    position: isMobile
      ? "absolute"
      : "static",

    top: "78px",
    right: 0,

    width: isMobile
      ? "100%"
      : "auto",

    background: isMobile
      ? "rgba(15,23,42,0.98)"
      : "transparent",

    backdropFilter:
      "blur(18px)",

    padding: isMobile
      ? "28px 0"
      : "0",

    alignItems: "center",

    justifyContent:
      isMobile
        ? "center"
        : "flex-end",

    gap: "18px",

    borderBottom:
      isMobile
        ? "1px solid rgba(255,255,255,0.08)"
        : "none",
  }),

  resumeBtn: {
    padding: "10px 22px",

    background:
      "linear-gradient(135deg,#3b82f6,#6366f1)",

    borderRadius: "12px",

    color: "white",
    fontWeight: "600",
    textDecoration: "none",

    transition:
      "0.3s ease",

    boxShadow:
      "0 4px 18px rgba(59,130,246,0.30)",
  },
};