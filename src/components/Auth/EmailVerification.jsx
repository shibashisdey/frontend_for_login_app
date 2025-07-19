// src/components/Auth/EmailVerification.jsx
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function EmailVerification() {
  const [params] = useSearchParams();
  const [msg, setMsg] = useState("Verifying...");
  useEffect(() => {
    fetch(`http://localhost:8080/api/auth/verify?token=${params.get("token")}`)
      .then(res => res.text())
      .then(setMsg)
      .catch(() => setMsg("Verification failed"));
  }, [params]);
  return (
    <div>
      <h2>Email Verification</h2>
      <p>{msg}</p>
    </div>
  );
}