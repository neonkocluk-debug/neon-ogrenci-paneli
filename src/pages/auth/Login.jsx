import React, { useEffect, useState } from "react";

const STUDENTS_KEY = "students_v1";
const ACTIVE_KEY = "active_student_v1";
const ADMIN_PASSWORD = "admin123"; // şimdilik sabit

export default function Login({ onLogin, onRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);

  useEffect(() => {
    const remembered = localStorage.getItem(ACTIVE_KEY);
    if (remembered) {
      onLogin(remembered);
    }
  }, [onLogin]);

  const handleLogin = () => {
    const students = JSON.parse(
      localStorage.getItem(STUDENTS_KEY) || "{}"
    );

    // 🛡️ Admin girişi
    if (password === ADMIN_PASSWORD) {
      if (!students[username]) {
        alert("Öğrenci bulunamadı");
        return;
      }
      onLogin(username);
      return;
    }

    // 👤 Öğrenci girişi
    if (!students[username]) {
      alert("Kullanıcı bulunamadı");
      return;
    }

    if (students[username].password !== password) {
      alert("Şifre yanlış");
      return;
    }

    if (remember) {
      localStorage.setItem(ACTIVE_KEY, username);
    }

    onLogin(username);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2>Giriş Yap</h2>
        <p>Hesabına giriş yap</p>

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

        <label>
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
          />
          Beni hatırla
        </label>

        <button onClick={handleLogin}>Giriş Yap</button>

        <button
          onClick={onRegister}
          className="link"
          type="button"
        >
          Kayıt Ol
        </button>
      </div>
    </div>
  );
}
