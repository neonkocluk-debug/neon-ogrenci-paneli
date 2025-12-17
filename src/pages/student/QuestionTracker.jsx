import React, { useEffect, useMemo, useState } from "react";

const STUDENTS_KEY = "students_v1";

const lessons = [
  "TYT Matematik",
  "TYT Geometri",
  "TYT Türkçe",
  "TYT Fizik",
  "TYT Kimya",
  "TYT Biyoloji",
  "TYT Sosyal",
  "AYT Matematik",
  "AYT Geometri",
  "AYT Fizik",
  "AYT Kimya",
  "AYT Biyoloji",
];

const loadStudent = (name) => {
  const all = JSON.parse(localStorage.getItem(STUDENTS_KEY) || "{}");
  return all[name] || {};
};

const saveStudent = (name, patch) => {
  const all = JSON.parse(localStorage.getItem(STUDENTS_KEY) || "{}");
  const cur = all[name] || {};
  all[name] = { ...cur, ...patch };
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(all));
};

export default function QuestionTracker({ studentName }) {
  const initial = loadStudent(studentName);

  const [lesson, setLesson] = useState("");
  const [count, setCount] = useState("");
  const [logs, setLogs] = useState(initial.questionLogs || []);

  // öğrenci değişirse onun verisini yükle
  useEffect(() => {
    const next = loadStudent(studentName);
    setLogs(next.questionLogs || []);
  }, [studentName]);

  // logs değişince kalıcı kaydet
  useEffect(() => {
    saveStudent(studentName, { questionLogs: logs });
  }, [studentName, logs]);

  const today = new Date();
  const todayStr = today.toLocaleDateString("tr-TR");

  const handleSave = () => {
    if (!lesson || !count) {
      alert("Ders ve soru sayısı gir");
      return;
    }

    setLogs((prev) => [
      ...prev,
      { date: todayStr, lesson, count: Number(count) },
    ]);

    setLesson("");
    setCount("");
  };

  const todayTotal = useMemo(() => {
    return logs
      .filter((l) => l.date === todayStr)
      .reduce((sum, l) => sum + l.count, 0);
  }, [logs, todayStr]);

  const weeklyStats = useMemo(() => {
    let total = 0;
    const byLesson = {};

    const start = new Date();
    start.setDate(today.getDate() - 6);

    logs.forEach((l) => {
      const d = new Date(l.date.split(".").reverse().join("-"));
      if (d >= start && d <= today) {
        total += l.count;
        byLesson[l.lesson] = (byLesson[l.lesson] || 0) + l.count;
      }
    });

    return { total, byLesson };
  }, [logs]);

  return (
    <div style={{ minHeight: "100vh", padding: 16, background: "#f9fafb" }}>
      <h2 style={{ color: "#111827", marginBottom: 4 }}>Soru Takibi</h2>
      <p style={{ color: "#4b5563", marginBottom: 12 }}>
        {studentName} için soru kayıtları
      </p>

      <div
        style={{
          background: "#111827",
          color: "#fff",
          borderRadius: 14,
          padding: 14,
          marginBottom: 16,
        }}
      >
        <div style={{ fontSize: 14, opacity: 0.9 }}>Bugün Toplam</div>
        <div style={{ fontSize: 28, fontWeight: 700 }}>{todayTotal} soru</div>
        <div style={{ fontSize: 12, opacity: 0.75, marginTop: 6 }}>
          {todayStr}
        </div>
      </div>

      <div
        style={{
          background: "#fff",
          borderRadius: 14,
          padding: 14,
          marginBottom: 16,
          boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ fontSize: 14, opacity: 0.8 }}>Son 7 Gün</div>
        <div style={{ fontSize: 28, fontWeight: 700 }}>
          {weeklyStats.total} soru
        </div>
        <div style={{ fontSize: 12, opacity: 0.7, marginTop: 6 }}>
          Haftalık toplam
        </div>
      </div>

      <div
        style={{
          background: "#fff",
          borderRadius: 12,
          padding: 14,
          marginBottom: 16,
          boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ fontWeight: 600, marginBottom: 8 }}>
          Son 7 Gün – Ders Bazlı
        </div>

        {Object.keys(weeklyStats.byLesson).length === 0 ? (
          <div style={{ fontSize: 13, color: "#6b7280" }}>
            Henüz haftalık kayıt yok.
          </div>
        ) : (
          Object.entries(weeklyStats.byLesson).map(([l, total]) => (
            <div
              key={l}
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 14,
                padding: "4px 0",
                borderBottom: "1px dashed #e5e7eb",
              }}
            >
              <span>{l}</span>
              <strong>{total}</strong>
            </div>
          ))
        )}
      </div>

      <div
        style={{
          background: "#fff",
          borderRadius: 12,
          padding: 14,
          marginBottom: 16,
          boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
        }}
      >
        <div style={{ fontSize: 14, marginBottom: 6 }}>
          Tarih: <strong>{todayStr}</strong>
        </div>

        <select
          value={lesson}
          onChange={(e) => setLesson(e.target.value)}
          style={selectStyle}
        >
          <option value="">Ders seç</option>
          {lessons.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Çözülen soru sayısı"
          value={count}
          onChange={(e) => setCount(e.target.value)}
          style={inputStyle}
        />

        <button onClick={handleSave} style={buttonStyle}>
          Kaydet
        </button>
      </div>

      {logs.map((log, i) => (
        <div key={i} style={{ fontSize: 14, color: "#111827" }}>
          {log.date} – {log.lesson}: {log.count}
        </div>
      ))}
    </div>
  );
}

const selectStyle = {
  width: "100%",
  padding: 8,
  borderRadius: 8,
  border: "1px solid #d1d5db",
  marginBottom: 8,
  background: "#fff",
};

const inputStyle = {
  width: "100%",
  padding: 8,
  borderRadius: 8,
  border: "1px solid #d1d5db",
  marginBottom: 8,
  background: "#fff",
  color: "#111827",
};

const buttonStyle = {
  width: "100%",
  padding: 10,
  borderRadius: 8,
  border: "none",
  background: "#2563eb",
  color: "#fff",
  cursor: "pointer",
};
