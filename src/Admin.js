import React, { useEffect, useState } from "react";
import { loadUsers, downloadExcel } from "./utils/excelUtils";

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState("");
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    setUsers(loadUsers());
  }, []);

  const filtered = users
    .filter(u =>
      Object.values(u).some(v =>
        String(v).toLowerCase().includes(search.toLowerCase())
      )
    )
    .sort((a, b) => (sortKey ? (a[sortKey] > b[sortKey] ? 1 : -1) : 0));

  const toggleSelect = username => {
    setSelected(prev =>
      prev.includes(username)
        ? prev.filter(s => s !== username)
        : [...prev, username]
    );
  };

  const toggleSelectAll = () => {
    if (selected.length === users.length) setSelected([]);
    else setSelected(users.map(u => u.username));
  };

  return (
    <div>
      <h2>Admin Panel - Users Data</h2>
      <input
        placeholder="Search..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <select onChange={e => setSortKey(e.target.value)}>
        <option value="">Sort by</option>
        <option value="username">Username</option>
        <option value="skills">Skills</option>
        <option value="gender">Gender</option>
      </select>

      {/* ✅ Excel download */}
      <button onClick={() => downloadExcel(users)}>Download Excel</button>

      <table border="1">
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                checked={selected.length === users.length}
                onChange={toggleSelectAll}
              />
            </th>
            <th>Username</th>
            <th>Mobile</th>
            <th>Email</th>
            <th>Gender</th>
            <th>Skills</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(user => (
            <tr key={user.username}>
              <td>
                <input
                  type="checkbox"
                  checked={selected.includes(user.username)}
                  onChange={() => toggleSelect(user.username)}
                />
              </td>
              <td>{user.username}</td>
              <td>{user.mobile}</td>
              <td>{user.mail}</td>
              <td>{user.gender}</td>
              <td>{user.skills}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
