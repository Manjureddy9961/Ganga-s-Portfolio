export default function Certificates() {
  const isMobile = window.innerWidth <= 768;

  return (
    <div style={styles.container(isMobile)}>
      <h1 style={styles.title(isMobile)}>Certificates</h1>
      <p style={styles.note(isMobile)}>
        Certificate images can be uploaded later. Replace each empty card with the certificate image.
      </p>

      <div style={styles.grid}>
        {[1, 2, 3, 4, 5].map((num) => (
          <div key={num} style={styles.emptyCard(isMobile)}>
            <div style={styles.plus}>+</div>
            <p style={styles.cardText}>Certificate Image {num}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: (isMobile) => ({
    minHeight: "100vh",
    padding: isMobile ? "80px 20px" : "100px 120px",
    background: "linear-gradient(135deg, #020617, #1e293b)",
    color: "#fff",
  }),

  title: (isMobile) => ({
    fontSize: isMobile ? "30px" : "44px",
    textAlign: "center",
    marginBottom: "12px",
  }),

  note: (isMobile) => ({
    textAlign: "center",
    color: "#cbd5e1",
    fontSize: isMobile ? "14px" : "16px",
    marginBottom: "40px",
  }),

  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "30px",
  },

  emptyCard: (isMobile) => ({
    width: isMobile ? "100%" : "360px",
    maxWidth: "360px",
    height: isMobile ? "230px" : "250px",
    borderRadius: "14px",
    background: "rgba(255,255,255,0.08)",
    border: "2px dashed rgba(147,197,253,0.65)",
    boxShadow: "0 20px 40px rgba(0,0,0,0.45)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  }),

  plus: {
    width: "62px",
    height: "62px",
    borderRadius: "50%",
    background: "rgba(96,165,250,0.18)",
    color: "#93c5fd",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "42px",
    fontWeight: "300",
    marginBottom: "15px",
  },

  cardText: {
    color: "#cbd5e1",
    fontWeight: "600",
    letterSpacing: "0.4px",
  },
};
