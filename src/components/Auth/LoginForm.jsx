// src/components/Auth/LoginForm.jsx
import { useState } from "react";
import { login as apiLogin } from "../../api/auth";
import useAuth from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setError("");
    try {
      const res = await apiLogin(form);
      // Parse JWT for roles
      const payload = JSON.parse(atob(res.accessToken.split(".")[1]));
      console.log("JWT Payload:", payload);
      login(res.accessToken, res.refreshToken, payload.roles || [], payload.name || '', payload.email || '');
      login(res.accessToken, res.refreshToken, payload.roles || [], payload.name || '', payload.email || '');
      navigate("/");
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      {error && <div style={{ color: "red" }}>{error}</div>}
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
      <button type="submit">Login</button>
    </form>
  );
}