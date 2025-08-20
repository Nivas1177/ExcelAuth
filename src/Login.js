import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadUsers } from "./utils/excelUtils";
import "./Form.css";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    const users = loadUsers();

    const found = users.find(
      u => u.username === form.username && u.password === form.password
    );

    if (found) {
      alert("Login successful");
    } else {
      alert("User not found, please register");
      navigate("/register");
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="form-box">
        <label>Username</label>
        <input name="username" value={form.username} onChange={handleChange} required />

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} required />

        <button type="submit">Login</button>
      </form>

      {/* ✅ Navigation Links */}
      <p className="form-footer">
        Don’t have an account?{" "}
        <span className="link" onClick={() => navigate("/register")}>Register</span>
      </p>

      <button className="admin-btn" onClick={() => navigate("/admin")}>
        Admin Access
      </button>
    </div>
  );
}
