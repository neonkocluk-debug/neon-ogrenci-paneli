import React, { useState } from "react";

const STUDENTS_KEY = "students_v1";

export default function Register({ onBack }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = () => {
    if (!username || !password) {
      alert("Kullanıcı adı ve şifre gir");
      return;
    }

    const students = JSON.parse(localStorage.getItem(STUDENTS_KEY) || "{}");

    if (students[username]) {
      alert("Bu kullanıcı adı zaten var");
      return;
    }

    students[username] = {
      password,
      weeklyPlan: {},
      questionLogs: [],
    };

    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
    alert("Kayıt başarılı, şimdi giriş yap");

    onBack();
  };

  return (
    <div className="auth-card">
      <h2>Kayıt Ol</h2>

      <input
        placeholder="Kullanıcı adı"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Şifre"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleRegister}>Kayıt Ol</button>
      <button onClick={onBack} className="link">
        Geri Dön
      </button>
    </div>
  );
}
