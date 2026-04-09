export default function LoginPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f7f9fc",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          backgroundColor: "#ffffff",
          padding: "32px",
          borderRadius: "20px",
          boxShadow: "0 10px 24px rgba(0,0,0,0.06)",
        }}
      >
        <h1 style={{ marginBottom: "20px", fontSize: "30px" }}>Тіркелу</h1>

        <input
          type="text"
          placeholder="Ата-ананың аты"
          style={inputStyle}
        />
        
        <input
          type="email"
          placeholder="Email"
          style={inputStyle}
        />
        <input
          type="password"
          placeholder="Құпиясөз"
          style={inputStyle}
        />

        <button style={buttonStyle}>Тіркелу</button>

        <p style={{ marginTop: "16px", color: "#161313" }}>
          Кейін бұл бөлімге нақты авторизация қосылады.
        </p>
      </div>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "14px",
  borderRadius: "10px",
  border: "1px solid #d1d5db",
  fontSize: "16px",
} as const;

const buttonStyle = {
  width: "100%",
  padding: "14px",
  borderRadius: "10px",
  border: "none",
  backgroundColor: "#2563eb",
  color: "white",
  fontSize: "16px",
  fontWeight: 700,
  cursor: "pointer",
} as const;