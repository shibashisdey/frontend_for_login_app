// src/components/Admin/UserEdit.jsx
import { useState, useEffect } from "react";

export default function UserEdit({ user, onUpdate, onCancel }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    gender: "",
    height: "",
  });

  // Populate form when user changes
  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        phone: user.phone || "",
        gender: user.gender || "",
        height: user.height ? user.height.toString() : "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!user) return;
    onUpdate({ ...form, height: parseFloat(form.height) });
  };

  if (!user) return <div className="alert alert-info">Select a user to edit</div>;

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="mb-3">Editing {user.name}</h3>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">Name:</label>
        <input
          type="text"
          className="form-control"
          id="name"
          name="name"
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
          value={form.height}
          onChange={handleChange}
          step="0.1"
          required
        />
      </div>
      <div className="d-flex justify-content-end">
        <button type="button" className="btn btn-secondary me-2" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">Save</button>
      </div>
    </form>
  );
}
