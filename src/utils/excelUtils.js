import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const EXCEL_KEY = "usersExcel";

// Load Excel (returns JSON array of users)
export function loadUsers() {
  const fileData = localStorage.getItem(EXCEL_KEY);
  if (!fileData) return [];
  const workbook = XLSX.read(fileData, { type: "base64" });
  const sheet = workbook.Sheets["Users"];
  return XLSX.utils.sheet_to_json(sheet);
}

// Save users to Excel (kept in localStorage)
export function saveUsers(users) {
  const ws = XLSX.utils.json_to_sheet(users);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Users");
  const wbout = XLSX.write(wb, { bookType: "xlsx", type: "base64" });
  localStorage.setItem(EXCEL_KEY, wbout);
}

// Export current users.xlsx file for download
export function downloadExcel(users) {
  const ws = XLSX.utils.json_to_sheet(users);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Users");
  const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  saveAs(new Blob([wbout], { type: "application/octet-stream" }), "users.xlsx");
}
