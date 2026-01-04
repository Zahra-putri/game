// ================= LEVEL =================
const params = new URLSearchParams(location.search);
const level = Number(params.get("level")) || 1;
document.getElementById("levelText").innerText = "Level " + level;

// ================= PUZZLE CONFIG =================
const SIZE = 6;

// CLUE & QUIZ BERDASARKAN LEVEL (SESUAI PDF: makin susah)
const fixedCells = level <= 10
  ? [0,1,6,7,14,20]
  : level <= 20
    ? [0,7,14,21]
    : [7,14];

const quizCells = level <= 10
  ? [10,15]
  : level <= 20
    ? [9,16,22]
    : [8,17,23,29];

// ================= BOARD =================
const board = document.getElementById("board");
board.style.gridTemplateColumns = `repeat(${SIZE}, 52px)`;

// ================= TIMER =================
let time = 180;
const timer = document.getElementById("timer");

setInterval(() => {
  time--;
  timer.innerText = "⏱ " + time;
  if (time <= 0) {
    alert("Time Up!");
    location.href = "level.html";
  }
}, 1000);

// ================= BUILD BOARD =================
for (let i = 0; i < SIZE * SIZE; i++) {
  if (fixedCells.includes(i)) {
    // angka awal valid (1–6)
    board.innerHTML += `<input value="${(i % SIZE) + 1}" readonly>`;
  }
  else if (quizCells.includes(i)) {
    board.innerHTML += `<input value="?" class="locked" readonly onclick="openQuiz(${i})">`;
  }
  else {
    board.innerHTML += `<input type="number" min="1" max="6">`;
  }
}

// ================= QUIZ (UNLOCK ONLY) =================
function openQuiz(index) {
  const a = Math.floor(Math.random() * 9) + 1;
  const b = Math.floor(Math.random() * 9) + 1;

  const res = prompt(`Quiz: ${a} + ${b} = ?`);
  if (Number(res) === a + b) {
    const cell = document.querySelectorAll("input")[index];
    cell.value = "";
    cell.readOnly = false;
    cell.classList.remove("locked");
  } else {
    time -= 10;
    alert("Salah! -10 detik");
  }
}

// ================= CHECK PUZZLE (FIX) =================
function checkPuzzle() {
  const cells = [...document.querySelectorAll("input")];

  // 1. Semua terisi
  if (cells.some(c => c.value === "" || c.value === "?")) {
    alert("Masih ada kotak kosong!");
    return;
  }

  // 2. Cek baris
  for (let r = 0; r < SIZE; r++) {
    const row = new Set();
    for (let c = 0; c < SIZE; c++) {
      const v = Number(cells[r * SIZE + c].value);
      if (v < 1 || v > 6 || row.has(v)) {
        alert("Baris ada angka duplikat!");
        return;
      }
      row.add(v);
    }
  }

  // 3. Cek kolom
  for (let c = 0; c < SIZE; c++) {
    const col = new Set();
    for (let r = 0; r < SIZE; r++) {
      const v = Number(cells[r * SIZE + c].value);
      if (col.has(v)) {
        alert("Kolom ada angka duplikat!");
        return;
      }
      col.add(v);
    }
  }

  // ✅ VALID
  localStorage.setItem("level" + level, 3);
  alert("⭐ Level Complete!");
  location.href = "level.html";
}
