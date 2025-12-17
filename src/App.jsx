import { useState } from "react";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import WeeklyPlan from "./pages/student/WeeklyPlan";
import QuestionTracker from "./pages/student/QuestionTracker";
import StudentSelector from "./pages/admin/StudentSelector";

const ACTIVE_KEY = "active_student_v1";

export default function App() {
  const [student, setStudent] = useState(null);
  const [mode, setMode] = useState("login"); // login | register
  const [tab, setTab] = useState("plan"); // plan | questions

  /* =====================
     GİRİŞ / KAYIT
  ===================== */
  if (!student) {
    if (mode === "register") {
      return (
        <div className="app-container">
          <Register onBack={() => setMode("login")} />
        </div>
      );
    }

    return (
      <div className="app-container">
        <Login
          onLogin={setStudent}
          onRegister={() => setMode("register")}
        />
      </div>
    );
  }

  /* =====================
     ADMIN MODU
  ===================== */
  if (student === "__ADMIN__") {
    return (
      <div className="app-container">
        <StudentSelector
          onSelect={(name) => {
            setStudent(name);
            setTab("plan");
          }}
          onExit={() => {
            localStorage.removeItem(ACTIVE_KEY);
            setStudent(null);
            setMode("login");
          }}
        />
      </div>
    );
  }

  /* =====================
     ÖĞRENCİ PANELİ
  ===================== */
  const handleLogout = () => {
    localStorage.removeItem(ACTIVE_KEY);
    setStudent(null);
    setMode("login");
    setTab("plan");
  };

  return (
    <div className="app-container">
      {/* 👤 SABİT ÜST BAR */}
      <div
        style={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          background: "#f9fafb",
          paddingBottom: 8,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 8,
            background: "#ffffff",
            padding: "10px 14px",
            borderRadius: 12,
            boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
            fontSize: 14,
          }}
        >
          <span>
            Aktif öğrenci: <strong>{student}</strong>
          </span>
          <button
            onClick={handleLogout}
            style={{
              border: "none",
              background: "#ef4444",
              color: "#ffffff",
              borderRadius: 8,
              padding: "6px 10px",
              cursor: "pointer",
              fontSize: 13,
            }}
          >
            Çıkış
          </button>
        </div>

        {/* 🔝 TAB MENÜ */}
        <div className="top-tabs">
          <button
            className={tab === "plan" ? "top-tab active" : "top-tab"}
            onClick={() => setTab("plan")}
          >
            Haftalık Plan
          </button>
          <button
            className={tab === "questions" ? "top-tab active" : "top-tab"}
            onClick={() => setTab("questions")}
          >
            Soru Takibi
          </button>
        </div>
      </div>

      {/* 📄 SAYFA İÇERİĞİ */}
      {tab === "plan" ? (
        <WeeklyPlan studentName={student} />
      ) : (
        <QuestionTracker studentName={student} />
      )}
    </div>
  );
}
