// src/pages/student/WeeklyPlan.jsx
import React, { useEffect, useMemo, useState } from "react";

const STUDENTS_KEY = "students_v1";

const days = [
  "Pazartesi",
  "Salı",
  "Çarşamba",
  "Perşembe",
  "Cuma",
  "Cumartesi",
  "Pazar",
];

const STATUS = {
  DONE: "done",
  NONE: "none",
};

const STATUS_SCORE = {
  [STATUS.DONE]: 1,
  [STATUS.NONE]: 0,
};

/* =====================
   STORAGE HELPERS
===================== */
const loadStudent = (name) => {
  const all = JSON.parse(localStorage.getItem(STUDENTS_KEY) || "{}");
  return all[name] || {};
};

const saveStudent = (name, patch) => {
  const all = JSON.parse(localStorage.getItem(STUDENTS_KEY) || "{}");
  const current = all[name] || {};
  all[name] = { ...current, ...patch };
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(all));
};

export default function WeeklyPlan({ studentName }) {
  /* =====================
     INITIAL LOAD
  ===================== */
  const initial = loadStudent(studentName);

  const [tasksByDay, setTasksByDay] = useState(
    initial.weeklyPlan || {}
  );
  const [openDay, setOpenDay] = useState(null);
  const [taskText, setTaskText] = useState("");

  /* =====================
     SAVE ON CHANGE
  ===================== */
  useEffect(() => {
    saveStudent(studentName, { weeklyPlan: tasksByDay });
  }, [studentName, tasksByDay]);

  /* =====================
     ACTIONS
  ===================== */
  const addTask = (day) => {
    if (!taskText.trim()) return;

    setTasksByDay((prev) => ({
      ...prev,
      [day]: [...(prev[day] || []), { text: taskText, status: STATUS.NONE }],
    }));

    setTaskText("");
  };

  const setStatus = (day, index, status) => {
    setTasksByDay((prev) => {
      const copy = { ...prev };
      copy[day] = copy[day].map((t, i) =>
        i === index ? { ...t, status } : t
      );
      return copy;
    });
  };

  /* =====================
     WEEKLY SUMMARY
  ===================== */
  const summary = useMemo(() => {
    let totalTasks = 0;
    let totalScore = 0;

    Object.values(tasksByDay).forEach((tasks) => {
      tasks.forEach((t) => {
        totalTasks += 1;
        totalScore += STATUS_SCORE[t.status] ?? 0;
      });
    });

    const percent =
      totalTasks === 0
        ? 0
        : Math.round((totalScore / totalTasks) * 100);

    return { totalTasks, percent };
  }, [tasksByDay]);

  return (
    <div style={{ minHeight: "100vh", padding: 16, background: "#f9fafb" }}>
      <h2 style={{ marginBottom: 4, color: "#111827" }}>
        Merhaba {studentName} 👋
      </h2>
      <p style={{ color: "#4b5563", marginBottom: 12 }}>
        Bu haftanın planını adım adım oluşturalım.
      </p>

      {/* 📊 ÖZET */}
      <div
        style={{
          background: "#111827",
          color: "#fff",
          borderRadius: 14,
          padding: 14,
          marginBottom: 16,
        }}
      >
        <div style={{ fontSize: 14, opacity: 0.9 }}>
          Haftalık Uyum
        </div>
        <div style={{ fontSize: 28, fontWeight: 700 }}>
          %{summary.percent}
        </div>
        <div style={{ fontSize: 12, opacity: 0.85 }}>
          Toplam görev: {summary.totalTasks}
        </div>
      </div>

      {/* 📅 GÜNLER */}
      {days.map((day) => (
        <div
          key={day}
          style={{
            background: "#ffffff",
            borderRadius: 12,
            padding: 14,
            marginBottom: 12,
            boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
          }}
        >
          <div
            style={{
              fontWeight: 600,
              marginBottom: 8,
              color: "#111827",
            }}
          >
            {day}
          </div>

          {(tasksByDay[day] || []).map((task, i) => (
            <div
              key={i}
              style={{
                fontSize: 14,
                padding: "6px 0",
                borderBottom: "1px dashed #e5e7eb",
                color: "#111827",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span>• {task.text}</span>

              <div style={{ display: "flex", gap: 6 }}>
                <button
                  onClick={() => setStatus(day, i, STATUS.DONE)}
                  style={{
                    border: "none",
                    background:
                      task.status === STATUS.DONE
                        ? "#22c55e"
                        : "#e5e7eb",
                    color:
                      task.status === STATUS.DONE
                        ? "#fff"
                        : "#111827",
                    borderRadius: 6,
                    padding: "4px 8px",
                  }}
                >
                  ✓
                </button>
                <button
                  onClick={() => setStatus(day, i, STATUS.NONE)}
                  style={{
                    border: "none",
                    background:
                      task.status === STATUS.NONE
                        ? "#ef4444"
                        : "#e5e7eb",
                    color:
                      task.status === STATUS.NONE
                        ? "#fff"
                        : "#111827",
                    borderRadius: 6,
                    padding: "4px 8px",
                  }}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}

          {openDay === day ? (
            <div style={{ marginTop: 8 }}>
              <input
                type="text"
                placeholder="Görev yaz (örn: 40 soru matematik)"
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
                style={{
                  width: "100%",
                  padding: 8,
                  fontSize: 14,
                  borderRadius: 8,
                  border: "1px solid #d1d5db",
                  marginBottom: 6,
                  color: "#111827",
                  background: "#ffffff",
                }}
              />
              <button
                onClick={() => addTask(day)}
                style={{
                  padding: "6px 10px",
                  fontSize: 13,
                  borderRadius: 6,
                  border: "none",
                  background: "#2563eb",
                  color: "#ffffff",
                }}
              >
                Kaydet
              </button>
            </div>
          ) : (
            <div
              onClick={() => setOpenDay(day)}
              style={{
                fontSize: 14,
                color: "#2563eb",
                cursor: "pointer",
                marginTop: 8,
              }}
            >
              ➕ Görev Ekle
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
