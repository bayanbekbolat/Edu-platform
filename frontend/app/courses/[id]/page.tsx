type Props = {
  params: {
    id: string;
  };
};

export default function LessonPage({ params }: Props) {
  const levels = [
    { level: 1, unlocked: true, done: true },
    { level: 2, unlocked: true, done: false },
    { level: 3, unlocked: false, done: false },
    { level: 4, unlocked: false, done: false },
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#f7f9fc",
        fontFamily: "Arial, sans-serif",
        padding: "40px",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <a
          href="/"
          style={{
            textDecoration: "none",
            color: "#2563eb",
            fontWeight: 600,
          }}
        >
          ← Басты бетке қайту
        </a>

        <h1 style={{ fontSize: "38px", marginTop: "20px", marginBottom: "12px" }}>
          Сабақ #{params.id}
        </h1>

        <p style={{ fontSize: "18px", color: "#555", marginBottom: "28px" }}>
          Бұл бетте деңгейлер кезекпен ашылады. Әр келесі деңгей тек алдыңғы
          деңгей өткеннен кейін ғана қолжетімді болады.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
          }}
        >
          {levels.map((item) => (
            <div
              key={item.level}
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "18px",
                padding: "24px",
                boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
                opacity: item.unlocked ? 1 : 0.5,
              }}
            >
              <h2 style={{ marginBottom: "12px" }}>Деңгей {item.level}</h2>

              <p style={{ marginBottom: "18px", color: "#666" }}>
                {item.unlocked
                  ? "Бұл деңгей ашық."
                  : "Бұл деңгей әлі жабық."}
              </p>

              <a
                href={item.unlocked ? `/courses/${params.id}/level/${item.level}` : "#"}
                style={{
                  pointerEvents: item.unlocked ? "auto" : "none",
                  display: "inline-block",
                  textDecoration: "none",
                  backgroundColor: item.unlocked ? "#2563eb" : "#9ca3af",
                  color: "white",
                  padding: "10px 16px",
                  borderRadius: "10px",
                  fontWeight: 600,
                }}
              >
                Ашу
              </a>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "32px",
            backgroundColor: "#ffffff",
            borderRadius: "18px",
            padding: "24px",
            boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
          }}
        >
          <h2 style={{ marginBottom: "12px" }}>Бекіту тесті</h2>
          <p style={{ color: "#666", marginBottom: "16px" }}>
            Белгілі бір деңгейлерден кейін автоматты тексерілетін тест ашылады.
          </p>
          <a
            href="/test"
            style={{
              display: "inline-block",
              textDecoration: "none",
              backgroundColor: "#22c55e",
              color: "white",
              padding: "10px 16px",
              borderRadius: "10px",
              fontWeight: 600,
            }}
          >
            Тестке өту
          </a>
        </div>
      </div>
    </main>
  );
}