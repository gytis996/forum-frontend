import { useState } from "react";
import { API } from "../api";

export default function Login({ setPage, setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch(`${API}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (data.token) {
        localStorage.setItem("token", data.token);
        setToken(data.token);
        setPage("questions");
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError("Serverio ryšio klaida");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="card auth-card">
        <h2 style={{ textAlign: "center" }}>Prisijungti</h2>
        {error && <div className="error-msg">{error}</div>}
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="El. paštas"
            required
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Slaptažodis"
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit" style={{ width: "100%", marginTop: "1rem" }}>
            Prisijungti
          </button>
        </form>
        <p style={{ textAlign: "center", marginTop: "1.5rem" }}>
          Neturite paskyros?{" "}
          <span className="link" onClick={() => setPage("register")}>
            Registruotis
          </span>
        </p>
      </div>
    </div>
  );
}
