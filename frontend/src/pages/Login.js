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
    } catch {
      setError("Server error");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="card auth-card">
        <h2 className="text-center">Prisijungti</h2>

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" style={{ marginTop: "1rem", width: "100%" }}>
            Prisijungti
          </button>
        </form>

        <p className="text-center" style={{ marginTop: "20px" }}>
          Neturite paskyros?{" "}
          <span
            className="logo"
            style={{ fontSize: "14px" }}
            onClick={() => setPage("register")}
          >
            Registruotis
          </span>
        </p>
      </div>
    </div>
  );
}
