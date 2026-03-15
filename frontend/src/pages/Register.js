import { useState } from "react";
import { API } from "../api";

export default function Register({ setPage }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password.length < 5) {
      return setError("Password must be at least 5 characters long.");
    }

    try {
      const res = await fetch(`${API}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        setPage("login");
      } else {
        setError(data.message || "Registration failed");
      }
    } catch {
      setError("Connect to server failed");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="card auth-card">
        <h2 className="text-center">Create Account</h2>

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleRegister}>
          <input
            placeholder="Name"
            required
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email"
            required
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />

          <button type="submit" style={{ marginTop: "1rem", width: "100%" }}>
            Register
          </button>
        </form>

        <p className="text-center" style={{ marginTop: "20px" }}>
          Already have an account?{" "}
          <span className="logo" onClick={() => setPage("login")}>
            Log in
          </span>
        </p>
      </div>
    </div>
  );
}
