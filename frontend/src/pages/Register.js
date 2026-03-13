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
      return setError("Slaptažodis turi būti bent 5 simbolių.");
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
        setError(data.message || "Registracijos klaida");
      }
    } catch {
      setError("Nepavyko prisijungti prie serverio");
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="card auth-card">
        <h2 className="text-center">Sukurti paskyrą</h2>

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleRegister}>
          <input
            placeholder="Vardas"
            required
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="El. paštas"
            required
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Slaptažodis"
            required
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
          />

          <button type="submit" style={{ marginTop: "1rem", width: "100%" }}>
            Registruotis
          </button>
        </form>

        <p className="text-center" style={{ marginTop: "20px" }}>
          Jau turite paskyrą?{" "}
          <span className="logo" onClick={() => setPage("login")}>
            Prisijungti
          </span>
        </p>
      </div>
    </div>
  );
}
