export default function ProgressPage() {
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
          maxWidth: "900px",
          margin: "0 auto",
          backgroundColor: "#ffffff",
          padding: "32px",
          borderRadius: "20px",
          boxShadow: "0 10px 24px rgba(0,0,0,0.06)",
        }}
      >
        <h1 style={{ fontSize: "34px", marginBottom: "20px" }}>
          Бала прогресі
        </h1>

        <p style={{ marginBottom: "12px" }}>Жалпы прогресс: 25%</p>

        <div
          style={{
            width: "100%",
            height: "20px",
            backgroundColor: "#e5e7eb",
            borderRadius: "999px",
            overflow: "hidden",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "25%",
              height: "100%",
              backgroundColor: "#22c55e",
            }}
          />
        </div>

        <ul style={{ lineHeight: 2, color: "#444", fontSize: "18px" }}>
          <li>Түстерді үйрену — аяқталды</li>
          <li>Пішіндер әлемі — жүріп жатыр</li>
          <li>Сандар мен санау — әлі басталмады</li>
        </ul>
      </div>
    </main>
  );
}