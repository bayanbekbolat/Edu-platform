export default function Home() {
  const lessons = [
    {
      id: 1,
      title: "Түстерді үйрену",
      description: "Балалар түстерді ажыратып, сәйкестендіруді үйренеді.",
      image: "🎨",
    },
    {
      id: 2,
      title: "Пішіндер әлемі",
      description: "Дөңгелек, шаршы, үшбұрыш сияқты пішіндермен жұмыс.",
      image: "🟦",
    },
    {
      id: 3,
      title: "Сандар мен санау",
      description: "1-ден 10-ға дейін санау және қарапайым салыстыру.",
      image: "🔢",
    },
    {
      id: 4,
      title: "Жануарларды тап",
      description: "Суреттер арқылы жануарларды тану және сәйкестендіру.",
      image: "🦁",
    },
    {
      id: 5,
      title: "Логикалық тапсырмалар",
      description: "Ойлау қабілетін арттыратын қызықты тапсырмалар.",
      image: "🧠",
    },
    {
      id: 6,
      title: "Есте сақтау ойыны",
      description: "Суреттерді есте сақтап, жұптарын табу.",
      image: "🧩",
    },
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#f7f9fc",
        fontFamily: "Arial, sans-serif",
        color: "#222",
      }}
    >
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "20px 40px",
          backgroundColor: "#ffffff",
          borderBottom: "1px solid #e5e7eb",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <div style={{ fontSize: "28px", fontWeight: 700, color: "#2563eb" }}>
          BalaMind
        </div>

        <nav style={{ display: "flex", gap: "24px", alignItems: "center" }}>
          <a href="/" style={{ textDecoration: "none", color: "#222" }}>
            Басты бет
          </a>
          <a href="/courses" style={{ textDecoration: "none", color: "#222" }}>
            Курстар
          </a>
          <a href="/progress" style={{ textDecoration: "none", color: "#222" }}>
            Прогресс
          </a>
          <a
            href="/login"
            style={{
              textDecoration: "none",
              backgroundColor: "#2563eb",
              color: "white",
              padding: "10px 18px",
              borderRadius: "10px",
              fontWeight: 600,
            }}
          >
            Тіркелу
          </a>
        </nav>
      </header>

      <section
        style={{
          padding: "40px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "20px",
            padding: "32px",
            marginBottom: "32px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.06)",
          }}
        >
          <h1 style={{ fontSize: "42px", marginBottom: "16px" }}>
            2–7 жас аралығындағы балаларға арналған ақылды оқу платформасы
          </h1>
          <p style={{ fontSize: "20px", lineHeight: 1.6, color: "#555" }}>
            Платформаның мақсаты — мектепке дейінгі балалардың ойлау қабілетін
            арттырып, ақыл-ойын дамыту. Сабақтар ойын түрінде беріледі,
            тапсырмалар суретпен орындалады, ал прогресс автоматты түрде көрініп
            тұрады.
          </p>
        </div>

        <section
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "18px",
              padding: "24px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
            }}
          >
            <h2 style={{ marginBottom: "16px" }}>Жас таңдау</h2>
            <select
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "10px",
                border: "1px solid #d1d5db",
                fontSize: "16px",
              }}
            >
              <option>2 жас</option>
              <option>3 жас</option>
              <option>4 жас</option>
              <option>5 жас</option>
              <option>6 жас</option>
              <option>7 жас</option>
            </select>
          </div>

          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "18px",
              padding: "24px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
            }}
          >
            <h2 style={{ marginBottom: "16px" }}>Төлем</h2>
            <p style={{ color: "#666", lineHeight: 1.6 }}>
              Қазір бұл бөлім прототип ретінде тұр. Кейін мұнда ақылы жазылым,
              пакет таңдау және төлем жасау функциясы қосылады.
            </p>
          </div>

          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "18px",
              padding: "24px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
            }}
          >
            <h2 style={{ marginBottom: "16px" }}>Бала прогресі</h2>
            <p style={{ marginBottom: "10px" }}>Аяқталған сабақтар: 3 / 12</p>
            <div
              style={{
                width: "100%",
                height: "16px",
                backgroundColor: "#e5e7eb",
                borderRadius: "999px",
                overflow: "hidden",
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
          </div>
        </section>

        <section>
          <h2 style={{ fontSize: "30px", marginBottom: "20px" }}>
            Сабақтар тізімі
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            {lessons.map((lesson) => (
              <a
                key={lesson.id}
                href={`/courses/${lesson.id}`}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  backgroundColor: "#ffffff",
                  borderRadius: "20px",
                  padding: "24px",
                  boxShadow: "0 10px 24px rgba(0,0,0,0.06)",
                  transition: "0.2s",
                  display: "block",
                }}
              >
                <div
                  style={{
                    height: "160px",
                    borderRadius: "16px",
                    backgroundColor: "#dbeafe",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "72px",
                    marginBottom: "18px",
                  }}
                >
                  {lesson.image}
                </div>

                <h3 style={{ fontSize: "22px", marginBottom: "10px" }}>
                  {lesson.title}
                </h3>

                <p style={{ color: "#555", lineHeight: 1.6 }}>
                  {lesson.description}
                </p>
              </a>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}