import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loadUsers, saveUsers } from "./utils/excelUtils";
import "./Form.css";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    mobile: "",
    mail: "",
    gender: "",
    skills: "",
    password: ""
  });
  const navigate = useNavigate();

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = e => {
    e.preventDefault();
    let users = loadUsers();

    if (users.some(u => u.username === form.username || u.mail === form.mail)) {
      alert("User already registered");
      return;
    }

    users.push(form);
    saveUsers(users);
    alert("Registered successfully");
    navigate("/login");
  };

  return (
    <div className="form-container">
      <h2>Register</h2>
      <form onSubmit={handleSubmit} className="form-box">
        <label>Username</label>
        <input name="username" value={form.username} onChange={handleChange} required />

        <label>Mobile</label>
        <input name="mobile" value={form.mobile} onChange={handleChange} required />

        <label>Email</label>
        <input type="email" name="mail" value={form.mail} onChange={handleChange} required />

        <label>Gender</label>
        <div className="gender-options">
          <label>
            <input type="radio" name="gender" value="Male" checked={form.gender==="Male"} onChange={handleChange}/> Male
          </label>
          <label>
            <input type="radio" name="gender" value="Female" checked={form.gender==="Female"} onChange={handleChange}/> Female
          </label>
        </div>

        <label>Skills</label>
        <select name="skills" value={form.skills} onChange={handleChange} required>
          <option value="">Select</option>
          <option value="Java">Java</option>
          <option value="Python">Python</option>
          <option value="Go">Go</option>
        </select>

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={handleChange} required />

        <button type="submit">Register</button>
      </form>

      {/* ✅ Navigation Links */}
      <p className="form-footer">
        Already have an account?{" "}
        <span className="link" onClick={() => navigate("/login")}>Login</span>
      </p>

      <button className="admin-btn" onClick={() => navigate("/admin")}>
        Admin Access
      </button>
    </div>
  );
}
