// src/components/Profile/ProfileEdit.jsx
import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import { getProfile, updateProfile } from "../../api/auth";

export default function ProfileEdit() {
  const { accessToken } = useAuth();
  const [form, setForm] = useState({ name: "", phone: "", gender: "", height: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    getProfile(accessToken)
      .then(data => setForm({
        name: data.name || "",
        phone: data.phone || "",
        gender: data.gender || "",
        height: data.height ? data.height.toString() : "",
      }))
      .catch(() => setMsg("Failed to load profile"));
  }, [accessToken]);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setMsg("");
    try {
      const res = await updateProfile(accessToken, form);
      setMsg(res);
    } catch {
      setMsg("Update failed");
    }
  };

  return (
    <div className="card">
      <div className="card-header bg-info text-white">
        <h5 className="mb-0">Edit Your Profile</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">Name:</label>
            <input
              type="text"
              className="form-control"
              id="name"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="phone" className="form-label">Phone:</label>
            <input
              type="text"
              className="form-control"
              id="phone"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="gender" className="form-label">Gender:</label>
            <select
              className="form-select"
              id="gender"
              name="gender"
              value={form.gender}
              onChange={handleChange}
              required
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="mb-3">
            <label htmlFor="height" className="form-label">Height (cm):</label>
            <input
              type="number"
              className="form-control"
              id="height"
              name="height"
              placeholder="Height"
              value={form.height}
              onChange={handleChange}
              required
            />
          </div>
          <div className="d-grid">
            <button type="submit" className="btn btn-primary">Update Profile</button>
          </div>
          {msg && <div className="mt-3 alert alert-info">{msg}</div>}
        </form>
      </div>
    </div>
  );
}
