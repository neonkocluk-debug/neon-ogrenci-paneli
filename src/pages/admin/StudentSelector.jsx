import React, { useEffect, useState } from "react";

const STUDENTS_KEY = "students_v1";

export default function StudentSelector({ onSelect, onExit }) {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem(STUDENTS_KEY) || "{}");
    setStudents(Object.keys(all));
  }, []);

  return (
    <div style={wrapper}>
      <div style={card}>
        <h2 style={{ marginBottom: 8 }}>Öğrenci Seç</h2>
        <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 16 }}>
          Admin olarak bir öğrenci seç.
        </p>

        {students.length === 0 ? (
          <div style={{ fontSize: 14, color: "#ef4444" }}>
            Kayıtlı öğrenci yok.
          </div>
        ) : (
          students.map((name) => (
            <button
              key={name}
              onClick={() => onSelect(name)}
              style={studentBtn}
            >
              {name}
            </button>
          ))
        )}

        <button onClick={onExit} style={exitBtn}>
          Admin Çıkış
        </button>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const wrapper = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#f5f5f5",
  padding: 16,
};

const card = {
  width: "100%",
  maxWidth: 360,
  background: "#fff",
  borderRadius: 12,
  padding: 20,
  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
};

const studentBtn = {
  width: "100%",
  padding: 12,
  fontSize: 14,
  borderRadius: 8,
  border: "1px solid #e5e7eb",
  background: "#f9fafb",
  cursor: "pointer",
  marginBottom: 8,
  textAlign: "left",
};

const exitBtn = {
  width: "100%",
  marginTop: 12,
  padding: 10,
  borderRadius: 8,
  border: "none",
  background: "#111827",
  color: "#fff",
  cursor: "pointer",
};
