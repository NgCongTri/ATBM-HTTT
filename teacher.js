const $ = (id) => document.getElementById(id);
let teacherKey = "";
let allRows = [];

$("load-results-btn").addEventListener("click", loadWithKey);
$("refresh-btn").addEventListener("click", () => loadResults(false));
$("export-btn").addEventListener("click", exportCsv);
$("search-input").addEventListener("input", renderFiltered);
$("center-filter").addEventListener("change", renderFiltered);

function loadWithKey() {
  teacherKey = $("teacher-key").value.trim();
  $("teacher-error").textContent = "";

  if (!APP_CONFIG.SCRIPT_URL) {
    $("teacher-error").textContent = "Chưa cấu hình SCRIPT_URL trong file config.js.";
    return;
  }

  if (!teacherKey) {
    $("teacher-error").textContent = "Vui lòng nhập khóa giáo viên.";
    return;
  }

  loadResults(true);
}

async function loadResults(firstOpen) {
  try {
    const url = new URL(APP_CONFIG.SCRIPT_URL);
    url.searchParams.set("action", "list");
    url.searchParams.set("key", teacherKey);
    url.searchParams.set("_", Date.now());

    const response = await fetch(url.toString());
    const data = await response.json();

    if (!data.ok) {
      throw new Error(data.message || "Không thể tải dữ liệu.");
    }

    allRows = Array.isArray(data.rows) ? data.rows : [];

    if (firstOpen) {
      $("teacher-login").classList.add("hidden");
      $("teacher-dashboard").classList.add("active");
    }

    renderFiltered();
  } catch (err) {
    $("teacher-error").textContent = err.message || "Không kết nối được Google Apps Script.";
    console.error(err);
  }
}

function renderFiltered() {
  const q = ($("search-input").value || "").trim().toLowerCase();
  const center = $("center-filter").value;

  const rows = allRows.filter(row => {
    const text = `${row.studentName || ""} ${row.studentClass || ""}`.toLowerCase();
    const okSearch = !q || text.includes(q);
    const okCenter = !center || String(row.center || "").startsWith(center);
    return okSearch && okCenter;
  });

  renderStats(rows);
  renderTable(rows);
}

function renderStats(rows) {
  const total = rows.length;
  const scores = rows.map(r => Number(r.score) || 0);
  const average = total ? Math.round(scores.reduce((a, b) => a + b, 0) / total) : 0;
  const high = total ? Math.max(...scores) : 0;
  const pass = scores.filter(s => s >= 50).length;

  $("stat-total").textContent = total;
  $("stat-average").textContent = average;
  $("stat-high").textContent = high;
  $("stat-pass").textContent = pass;
}

function renderTable(rows) {
  const body = $("result-body");
  body.innerHTML = "";

  rows.forEach(row => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${escapeHtml(formatDate(row.timestamp || row.clientTime))}</td>
      <td><strong>${escapeHtml(row.studentName || "")}</strong></td>
      <td>${escapeHtml(row.studentClass || "")}</td>
      <td>${escapeHtml(row.center || "")}</td>
      <td>${escapeHtml(String(row.correctCount || 0))}/${escapeHtml(String(row.totalQuestions || 15))}</td>
      <td><span class="score-pill ${Number(row.score) >= 50 ? "pass" : "fail"}">${escapeHtml(String(row.score || 0))}</span></td>
    `;
    body.appendChild(tr);
  });

  $("empty-message").classList.toggle("hidden", rows.length > 0);
}

function formatDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString("vi-VN");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function exportCsv() {
  if (!allRows.length) return;

  const headers = ["Thời gian", "Họ tên", "Lớp/Ngành", "Trung tâm", "Số câu đúng", "Tổng câu", "Điểm"];
  const lines = [headers];

  allRows.forEach(r => {
    lines.push([
      r.timestamp || r.clientTime || "",
      r.studentName || "",
      r.studentClass || "",
      r.center || "",
      r.correctCount || 0,
      r.totalQuestions || 15,
      r.score || 0
    ]);
  });

  const csv = "\uFEFF" + lines
    .map(row => row.map(csvCell).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ket-qua-cyber-mission-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function csvCell(value) {
  const s = String(value ?? "");
  return `"${s.replaceAll('"', '""')}"`;
}
