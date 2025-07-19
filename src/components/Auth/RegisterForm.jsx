import { useState, useEffect } from "react";
import { register } from "../../api/auth";
import { useNavigate } from "react-router-dom";

async function resendVerification(email) {
  const res = await fetch("/resend-verification", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) throw new Error("Failed to resend verification email");
  return await res.text();
}

export default function RegisterForm() {
  const [form, setForm] = useState({
    name: "", email: "", password: "", gender: "", phone: "", dob: "", height: ""
  });
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [showResend, setShowResend] = useState(false);
  const [resendTimer, setResendTimer] = useState(300);
  const [canResend, setCanResend] = useState(false);
  const [resendMsg, setResendMsg] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setError(""); setMsg(""); setShowResend(false); setResendMsg("");
    try {
      const res = await register(form);
      setMsg(res);
      setTimeout(() => setShowResend(true), 10000);
      setResendTimer(300);
      setCanResend(false);
      // Redirect to login after 2 seconds if registration is successful
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(err.message || "Registration failed");
    }
  };

  useEffect(() => {
    let interval;
    if (showResend && !canResend && resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer(t => t - 1);
      }, 1000);
    }
    if (resendTimer === 0) setCanResend(true);
    return () => clearInterval(interval);
  }, [showResend, canResend, resendTimer]);

  const handleResend = async () => {
    setResendMsg("");
    try {
      await resendVerification(form.email);
      setResendMsg("Verification email sent!");
      setCanResend(false);
      setResendTimer(300);
    } catch (err) {
      setResendMsg("Failed to resend verification email.");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      {msg && <div style={{ color: "green" }}>{msg}</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <div style={{ position: "relative" }}>
        <input
          name="password"
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          style={{ paddingRight: "2.5rem" }}
        />
        <span
          onClick={() => setShowPassword(s => !s)}
          style={{
            position: "absolute",
            right: "0.5rem",
            top: "50%",
            transform: "translateY(-50%)",
            cursor: "pointer",
            userSelect: "none"
          }}
          title={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? "🙈" : "👁️"}
        </span>
      </div>
      <input name="gender" placeholder="Gender (Male/Female/Other)" value={form.gender} onChange={handleChange} required />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
      <input name="dob" type="date" placeholder="DOB" value={form.dob} onChange={handleChange} required />
      <input name="height" placeholder="Height (cm)" value={form.height} onChange={handleChange} required />
      <button type="submit">Register</button>
      {showResend && (
        <div style={{ marginTop: "1rem" }}>
          <button
            type="button"
            onClick={handleResend}
            disabled={!canResend}
          >
            {canResend
              ? "Resend Verification Email"
              : `Resend available in ${Math.floor(resendTimer / 60)
                .toString()
                .padStart(2, "0")}:${(resendTimer % 60)
                .toString()
                .padStart(2, "0")}`}
          </button>
          {resendMsg && <div>{resendMsg}</div>}
        </div>
        )}
    </form>
  );
}