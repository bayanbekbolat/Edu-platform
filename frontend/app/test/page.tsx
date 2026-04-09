export default function TestPage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#f7f9fc",
        fontFamily: "Arial, sans-serif",
        padding: "40px",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          padding: "32px",
          borderRadius: "20px",
          boxShadow: "0 10px 24px rgba(0,0,0,0.06)",
        }}
      >
        <h1 style={{ fontSize: "34px", marginBottom: "20px" }}>
          Бекіту тесті
        </h1>

        <p style={{ marginBottom: "20px", fontSize: "18px" }}>
          Сұрақ: Қай сурет дөңгелекке ұқсайды?
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <button style={optionStyle}>🟠</button>
          <button style={optionStyle}>🟦</button>
          <button style={optionStyle}>🔺</button>
        </div>

        <div
          style={{
            backgroundColor: "#ecfdf5",
            border: "1px solid #86efac",
            color: "#166534",
            padding: "16px",
            borderRadius: "12px",
          }}
        >
          Жауапты таңдағаннан кейін жүйе автоматты түрде тексеріп, дұрыс немесе
          қате екенін көрсетеді. Қазір бұл бет prototype түрінде тұр.
        </div>
      </div>
    </main>
  );
}

const optionStyle = {
  padding: "28px",
  fontSize: "42px",
  borderRadius: "16px",
  border: "1px solid #d1d5db",
  backgroundColor: "white",
  cursor: "pointer",
} as const;