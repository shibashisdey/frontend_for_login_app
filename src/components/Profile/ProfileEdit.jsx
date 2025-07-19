// src/components/Profile/ProfileEdit.jsx
import { useState } from "react";
import useAuth from "../../hooks/useAuth";
import { updateProfile } from "../../api/auth";

export default function ProfileEdit() {
  const { accessToken } = useAuth();
  const [form, setForm] = useState({ name: "", phone: "", gender: "", height: "" });
  const [msg, setMsg] = useState("");
  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = async e => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await updateProfile(accessToken, form);
      setMsg(res);
    } catch (err) {
      setMsg("Update failed");
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Profile</h2>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} required />
      <input name="gender" placeholder="Gender" value={form.gender} onChange={handleChange} required />
      <input name="height" placeholder="Height" value={form.height} onChange={handleChange} required />
      <button type="submit">Update</button>
      {msg && <div>{msg}</div>}
    </form>
  );
}