const questions = [
  {
    category: "Mật khẩu",
    title: "Mật khẩu nào an toàn hơn?",
    text: "Trong các lựa chọn sau, mật khẩu nào phù hợp hơn để bảo vệ tài khoản?",
    visual: "Tình huống: Bạn đang tạo mật khẩu cho tài khoản học tập.",
    options: ["123456", "nguyenvanan", "An@2026HocTot!", "password"],
    correct: 2,
    explanation: "Mật khẩu nên đủ dài và kết hợp nhiều loại ký tự. Không nên dùng chuỗi quá phổ biến hoặc thông tin dễ đoán."
  },
  {
    category: "Mật khẩu",
    title: "Có nên dùng chung một mật khẩu?",
    text: "Bạn có nên dùng cùng một mật khẩu cho nhiều tài khoản quan trọng không?",
    visual: "Email • Mạng xã hội • Tài khoản học tập",
    options: ["Có, để dễ nhớ", "Không, nên dùng mật khẩu khác nhau", "Chỉ cần đổi tên đăng nhập", "Không quan trọng"],
    correct: 1,
    explanation: "Không nên dùng một mật khẩu cho nhiều tài khoản. Nếu một tài khoản bị lộ, các tài khoản còn lại cũng có nguy cơ bị truy cập."
  },
  {
    category: "Lệnh Linux",
    title: "Lệnh pwd dùng để làm gì?",
    text: "Trong Linux, lệnh pwd có chức năng nào sau đây?",
    visual: "$ pwd\n/home/hocvien",
    options: ["Hiển thị thư mục hiện tại", "Tạo người dùng mới", "Xóa thư mục", "Đổi mật khẩu"],
    correct: 0,
    explanation: "pwd = print working directory. Lệnh này cho biết bạn đang đứng ở thư mục nào."
  },
  {
    category: "Lệnh Linux",
    title: "Lệnh cd dùng để làm gì?",
    text: "Muốn chuyển sang một thư mục khác trong Linux, ta thường dùng lệnh nào?",
    visual: "$ cd /home/hocvien/Documents",
    options: ["pwd", "cd", "ls", "passwd"],
    correct: 1,
    explanation: "cd = change directory. Lệnh cd dùng để chuyển thư mục làm việc."
  },
  {
    category: "Lệnh Linux",
    title: "Lệnh ls có chức năng gì?",
    text: "Lệnh ls thường được dùng để:",
    visual: "$ ls\nbaitap.txt  tailieu  anh.png",
    options: ["Liệt kê tập tin và thư mục", "Tạo nhóm mới", "Đổi chủ sở hữu", "Đổi mật khẩu"],
    correct: 0,
    explanation: "ls dùng để liệt kê tập tin và thư mục. Có thể dùng ls -l để xem thêm thông tin chi tiết và quyền truy cập."
  },
  {
    category: "Lệnh Linux",
    title: "Lệnh nào tạo người dùng mới?",
    text: "Trong Ubuntu/Linux, lệnh nào thường được dùng để thêm một người dùng mới?",
    visual: "$ sudo adduser an",
    options: ["adduser", "pwd", "chmod", "ls"],
    correct: 0,
    explanation: "adduser thường được dùng để tạo tài khoản người dùng mới trên Ubuntu/Debian."
  },
  {
    category: "Lệnh Linux",
    title: "Lệnh passwd dùng để làm gì?",
    text: "Lệnh passwd được sử dụng chủ yếu để:",
    visual: "$ passwd an",
    options: ["Đổi hoặc đặt mật khẩu người dùng", "Xem thư mục hiện tại", "Tạo nhóm", "Xem quyền tập tin"],
    correct: 0,
    explanation: "passwd dùng để đặt hoặc thay đổi mật khẩu của tài khoản người dùng."
  },
  {
    category: "User & Group",
    title: "Group trong Linux là gì?",
    text: "Một Group được hiểu đơn giản là:",
    visual: "User: an\nGroup: hocvien",
    options: ["Một tập hợp nhiều người dùng", "Một loại tập tin", "Một mật khẩu", "Một phần mềm"],
    correct: 0,
    explanation: "Group là nhóm người dùng, giúp quản lý và phân quyền cho nhiều tài khoản thuận tiện hơn."
  },
  {
    category: "User & Group",
    title: "Lệnh groupadd",
    text: "Lệnh nào dùng để tạo một nhóm mới?",
    visual: "$ sudo groupadd hocvien",
    options: ["groupadd", "groups", "id", "chown"],
    correct: 0,
    explanation: "groupadd dùng để tạo một nhóm người dùng mới."
  },
  {
    category: "User & Group",
    title: "Lệnh groups",
    text: "Muốn xem một người dùng đang thuộc những nhóm nào, ta có thể dùng:",
    visual: "$ groups an\nan : an hocvien",
    options: ["groups", "pwd", "cd", "chmod"],
    correct: 0,
    explanation: "groups hiển thị các nhóm mà tài khoản đang là thành viên."
  },
  {
    category: "User & Group",
    title: "Thêm user vào group",
    text: "Lệnh nào phù hợp để thêm user 'an' vào group 'hocvien' trên Ubuntu?",
    visual: "$ sudo usermod -aG hocvien an",
    options: [
      "sudo usermod -aG hocvien an",
      "sudo chmod hocvien an",
      "sudo pwd hocvien an",
      "sudo ls hocvien an"
    ],
    correct: 0,
    explanation: "usermod -aG dùng để thêm user vào nhóm bổ sung. -a là append, -G là supplementary groups."
  },
  {
    category: "Phân quyền",
    title: "Đọc quyền của Group",
    text: "Với tập tin bên dưới, Group có những quyền nào?",
    visual: "-rwxr-x---  baitap.sh\n ↓↓↓\nOwner = rwx\nGroup = r-x\nOthers = ---",
    options: [
      "Đọc và thực thi",
      "Đọc và ghi",
      "Ghi và thực thi",
      "Không có quyền"
    ],
    correct: 0,
    explanation: "Ba ký tự của Group là r-x: r = đọc, dấu - = không ghi, x = thực thi."
  },
  {
    category: "Phân quyền",
    title: "Quyền rwx bằng bao nhiêu?",
    text: "Trong cách viết quyền bằng số của chmod, rwx tương ứng với:",
    visual: "r = 4\nw = 2\nx = 1\n\nrwx = 4 + 2 + 1",
    options: ["3", "5", "6", "7"],
    correct: 3,
    explanation: "rwx = 4 + 2 + 1 = 7."
  },
  {
    category: "Phân quyền",
    title: "chmod 755 có ý nghĩa gì?",
    text: "Trong chmod 755, số 7 đầu tiên áp dụng cho đối tượng nào?",
    visual: "chmod 755 baitap.sh\n      ↑\n   Owner",
    options: ["Owner", "Group", "Others", "Tất cả giống nhau"],
    correct: 0,
    explanation: "Ba chữ số lần lượt là Owner, Group, Others. Vì vậy số 7 đầu tiên là quyền của Owner."
  },
  {
    category: "Phân quyền",
    title: "Lệnh chown dùng để làm gì?",
    text: "Trong Linux, chown thường được dùng để:",
    visual: "$ sudo chown an baitap.txt",
    options: [
      "Thay đổi chủ sở hữu của tập tin/thư mục",
      "Chuyển thư mục",
      "Hiển thị thư mục hiện tại",
      "Đặt mật khẩu"
    ],
    correct: 0,
    explanation: "chown = change owner. Lệnh này dùng để thay đổi chủ sở hữu của tập tin hoặc thư mục."
  }
];

let currentQuestion = 0;
let correctCount = 0;
let studentName = "";
let studentClass = "";
let centerName = "";
let answered = false;
let answers = [];

const $ = (id) => document.getElementById(id);
const startScreen = $("start-screen");
const gameScreen = $("game-screen");
const resultScreen = $("result-screen");

$("center").addEventListener("change", () => {
  $("other-center-wrap").classList.toggle("hidden", $("center").value !== "Khác");
});

$("start-btn").addEventListener("click", startGame);
$("next-btn").addEventListener("click", nextQuestion);
$("restart-btn").addEventListener("click", restartGame);

function startGame() {
  studentName = $("student-name").value.trim();
  studentClass = $("student-class").value.trim();
  const center = $("center").value;
  const other = $("other-center").value.trim();
  const error = $("start-error");

  if (!studentName || !studentClass || !center) {
    error.textContent = "Vui lòng nhập họ tên, lớp/ngành và chọn trung tâm.";
    return;
  }

  if (center === "Khác" && !other) {
    error.textContent = "Vui lòng nhập tên trung tâm.";
    return;
  }

  centerName = center === "Khác" ? `Khác - ${other}` : center;

  error.textContent = "";
  currentQuestion = 0;
  correctCount = 0;
  answered = false;
  answers = [];

  updateScore();
  $("student-display").textContent = `${studentName} • ${centerName}`;
  showScreen(gameScreen);
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const q = questions[currentQuestion];

  $("mission-label").textContent = `Câu ${currentQuestion + 1}/${questions.length}`;
  $("progress-bar").style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  $("category-badge").textContent = q.category.toUpperCase();
  $("question-title").textContent = q.title;
  $("question-text").textContent = q.text;
  $("visual-box").textContent = q.visual || "";

  $("feedback").classList.add("hidden");
  $("next-btn").classList.add("hidden");
  $("answers").innerHTML = "";

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    button.addEventListener("click", () => selectAnswer(index, button));
    $("answers").appendChild(button);
  });
}

function selectAnswer(index, selectedButton) {
  if (answered) return;
  answered = true;

  const q = questions[currentQuestion];
  const buttons = [...document.querySelectorAll(".answer-btn")];
  const isCorrect = index === q.correct;

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add("correct");
  });

  if (!isCorrect) selectedButton.classList.add("wrong");
  if (isCorrect) correctCount++;

  answers.push({
    question: currentQuestion + 1,
    category: q.category,
    selected: index,
    correct: q.correct,
    isCorrect
  });

  $("feedback-icon").textContent = isCorrect ? "✅" : "💡";
  $("feedback-title").textContent = isCorrect ? "Chính xác!" : "Chưa chính xác";
  $("feedback-text").textContent = q.explanation;
  $("feedback").classList.remove("hidden");

  updateScore();

  const nextBtn = $("next-btn");
  nextBtn.textContent =
    currentQuestion === questions.length - 1 ? "XEM KẾT QUẢ →" : "CÂU TIẾP THEO →";
  nextBtn.classList.remove("hidden");
}

function updateScore() {
  $("score").textContent = getScore();
}

function getScore() {
  return Math.round((correctCount / questions.length) * 100);
}

function nextQuestion() {
  if (!answered) return;
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const score = getScore();
  $("result-name").textContent = studentName;
  $("result-meta").textContent = `${studentClass} • ${centerName}`;
  $("final-score").textContent = `${score}/100`;
  $("correct-count").textContent = `${correctCount}/${questions.length} câu đúng`;

  let message = "";
  if (score >= 90) {
    message = "Xuất sắc! Bạn đã nắm rất tốt các kiến thức cơ bản.";
  } else if (score >= 70) {
    message = "Rất tốt! Bạn đã hiểu phần lớn nội dung. Hãy xem lại một vài câu chưa đúng.";
  } else if (score >= 50) {
    message = "Bạn đã đạt mức cơ bản. Hãy ôn lại các lệnh Linux và phần quyền truy cập.";
  } else {
    message = "Hãy làm lại một lần nữa và đọc kỹ phần giải thích sau mỗi câu.";
  }
  $("result-message").textContent = message;

  const counts = {
    "Mật khẩu": [0, 0],
    "Lệnh Linux": [0, 0],
    "User & Group": [0, 0],
    "Phân quyền": [0, 0]
  };

  answers.forEach(a => {
    counts[a.category][1]++;
    if (a.isCorrect) counts[a.category][0]++;
  });

  $("cat-password").textContent = `${counts["Mật khẩu"][0]}/${counts["Mật khẩu"][1]}`;
  $("cat-command").textContent = `${counts["Lệnh Linux"][0]}/${counts["Lệnh Linux"][1]}`;
  $("cat-user").textContent = `${counts["User & Group"][0]}/${counts["User & Group"][1]}`;
  $("cat-permission").textContent = `${counts["Phân quyền"][0]}/${counts["Phân quyền"][1]}`;

  showScreen(resultScreen);
  saveResult(score);
}

async function saveResult(score) {
  const status = $("submit-status");

  if (!APP_CONFIG.SCRIPT_URL) {
    status.textContent = "⚠ Chưa cấu hình Google Apps Script nên kết quả chưa được gửi về giáo viên.";
    status.className = "submit-status warning";
    return;
  }

  status.textContent = "Đang lưu kết quả...";
  status.className = "submit-status";

  const payload = new URLSearchParams({
    action: "submit",
    studentName,
    studentClass,
    center: centerName,
    score: String(score),
    correctCount: String(correctCount),
    totalQuestions: String(questions.length),
    answers: JSON.stringify(answers),
    clientTime: new Date().toISOString()
  });

  try {
    const response = await fetch(APP_CONFIG.SCRIPT_URL, {
      method: "POST",
      body: payload
    });

    const data = await response.json();
    if (!data.ok) throw new Error(data.message || "Không lưu được kết quả");

    status.textContent = "✓ Kết quả đã được lưu cho giáo viên.";
    status.className = "submit-status success";
  } catch (err) {
    status.textContent = "⚠ Không gửi được kết quả. Hãy kiểm tra cấu hình Google Apps Script.";
    status.className = "submit-status warning";
    console.error(err);
  }
}

function restartGame() {
  $("student-name").value = studentName;
  $("student-class").value = studentClass;
  correctCount = 0;
  currentQuestion = 0;
  answers = [];
  answered = false;
  updateScore();
  showScreen(startScreen);
}

function showScreen(screen) {
  [startScreen, gameScreen, resultScreen].forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
