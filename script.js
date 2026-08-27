// ==========================================
// BỘ CÂU HỎI MÀN 1: CĂN BẢN (15 CÂU)
// ==========================================
const questionsLevel1 = [
  {
    category: "Mật khẩu",
    title: "Mật khẩu nào an toàn hơn?",
    text: "Trong các lựa chọn sau, mật khẩu nào phù hợp hơn để bảo vệ tài khoản?",
    visual: "Tình huống: Bạn đang tạo mật khẩu cho tài khoản học tập.",
    options: ["123456", "nguyenvanan", "An@2026HocTot!", "password"],
    correct: 2,
    explanation: "Mật khẩu nên đủ dài và kết hợp nhiều loại ký tự (chữ hoa, chữ thường, số và ký tự đặc biệt). Không nên dùng chuỗi quá phổ biến hoặc thông tin dễ đoán."
  },
  {
    category: "Mật khẩu",
    title: "Có nên dùng chung một mật khẩu?",
    text: "Bạn có nên dùng cùng một mật khẩu cho nhiều tài khoản quan trọng không?",
    visual: "Email • Mạng xã hội • Tài khoản học tập",
    options: ["Có, để dễ nhớ", "Không, nên dùng mật khẩu khác nhau", "Chỉ cần đổi tên đăng nhập", "Không quan trọng"],
    correct: 1,
    explanation: "Không nên dùng một mật khẩu cho nhiều tài khoản. Nếu một tài khoản bị lộ, các tài khoản còn lại cũng có nguy cơ bị xâm nhập dây chuyền."
  },
  {
    category: "Lệnh Linux",
    title: "Lệnh pwd dùng để làm gì?",
    text: "Trong Linux, lệnh pwd có chức năng nào sau đây?",
    visual: "$ pwd\n/home/hocvien",
    options: ["Hiển thị thư mục hiện tại", "Tạo người dùng mới", "Xóa thư mục", "Đổi mật khẩu"],
    correct: 0,
    explanation: "pwd = print working directory. Lệnh này in đường dẫn thư mục hiện tại bạn đang làm việc."
  },
  {
    category: "Lệnh Linux",
    title: "Lệnh cd dùng để làm gì?",
    text: "Muốn chuyển sang một thư mục khác trong Linux, ta thường dùng lệnh nào?",
    visual: "$ cd /home/hocvien/Documents",
    options: ["pwd", "cd", "ls", "passwd"],
    correct: 1,
    explanation: "cd = change directory. Lệnh cd dùng để thay đổi thư mục làm việc."
  },
  {
    category: "Lệnh Linux",
    title: "Lệnh ls có chức năng gì?",
    text: "Lệnh ls thường được dùng để:",
    visual: "$ ls\nbaitap.txt  tailieu  anh.png",
    options: ["Liệt kê tập tin và thư mục", "Tạo nhóm mới", "Đổi chủ sở hữu", "Đổi mật khẩu"],
    correct: 0,
    explanation: "ls dùng để liệt kê danh sách tập tin và thư mục. Dùng lệnh ls -l để xem quyền truy cập và thông tin chi tiết."
  },
  {
    category: "Lệnh Linux",
    title: "Lệnh nào tạo người dùng mới?",
    text: "Trong Ubuntu/Linux, lệnh nào thường được dùng để thêm một người dùng mới tương tác?",
    visual: "$ sudo adduser an",
    options: ["adduser", "pwd", "chmod", "ls"],
    correct: 0,
    explanation: "adduser là lệnh cấp cao thường được dùng trên Ubuntu/Debian để tạo user mới và thiết lập thư mục home."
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
    explanation: "Group là nhóm tập hợp nhiều người dùng, giúp cấp quyền hàng loạt nhanh chóng và thuận tiện."
  },
  {
    category: "User & Group",
    title: "Lệnh groupadd",
    text: "Lệnh nào dùng để tạo một nhóm mới trong Linux?",
    visual: "$ sudo groupadd hocvien",
    options: ["groupadd", "groups", "id", "chown"],
    correct: 0,
    explanation: "groupadd dùng để tạo một nhóm người dùng mới trên hệ thống."
  },
  {
    category: "User & Group",
    title: "Lệnh groups",
    text: "Muốn xem một người dùng đang thuộc những nhóm nào, ta có thể dùng:",
    visual: "$ groups an\nan : an hocvien",
    options: ["groups", "pwd", "cd", "chmod"],
    correct: 0,
    explanation: "groups hiển thị danh sách các nhóm mà một tài khoản đang tham gia."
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
    explanation: "usermod -aG dùng để thêm user vào nhóm bổ sung mà không làm mất các nhóm cũ (-a: append, -G: supplementary group)."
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
    explanation: "Ba ký tự của Group là r-x: r = đọc (read), dấu - = không có quyền ghi, x = thực thi (execute)."
  },
  {
    category: "Phân quyền",
    title: "Quyền rwx bằng bao nhiêu?",
    text: "Trong cách viết quyền bằng số của chmod, rwx tương ứng với giá trị nào?",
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
    explanation: "Ba chữ số lần lượt theo thứ tự: Owner (chủ sở hữu), Group (nhóm), Others (người dùng khác). Số 7 đầu là của Owner."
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

// ==========================================
// BỘ CÂU HỎI MÀN 2: QUẢN TRỊ & NÂNG CAO (15 CÂU)
// ==========================================
const questionsLevel2 = [
  {
    category: "User & Group",
    title: "Tập tin lưu danh sách tài khoản",
    text: "Trong Linux, thông tin cơ bản của các tài khoản (Username, UID, GID, Home, Shell) được lưu ở tập tin nào?",
    visual: "$ cat /etc/passwd\nan:x:1001:1001:Nguyen Van An:/home/an:/bin/bash",
    options: ["/etc/passwd", "/etc/shadow", "/etc/group", "/etc/sudoers"],
    correct: 0,
    explanation: "/etc/passwd là file công khai (mọi user đều đọc được) lưu trữ thông tin cấu hình tài khoản người dùng."
  },
  {
    category: "Mật khẩu",
    title: "Mật khẩu băm (Hash) lưu ở đâu?",
    text: "Mật khẩu người dùng sau khi băm (hash) cùng chính sách hết hạn mật khẩu được bảo vệ nghiêm ngặt trong tập tin nào?",
    visual: "$ sudo cat /etc/shadow\nan:$6$rounds=656000$xyz...:19500:0:99999:7:::",
    options: ["/etc/passwd", "/etc/shadow", "/etc/security", "/var/log/auth.log"],
    correct: 1,
    explanation: "/etc/shadow chỉ quyền root mới có thể đọc, dùng để lưu chuỗi mật khẩu đã mã hóa một chiều (hash) để chống lộ lọt."
  },
  {
    category: "User & Group",
    title: "Khóa tạm thời tài khoản",
    text: "Để khóa (lock) tạm thời tài khoản của user 'an' mà không cần xóa dữ liệu, ta dùng tùy chọn nào của lệnh passwd?",
    visual: "$ sudo passwd -l an",
    options: ["passwd -l an", "passwd -d an", "passwd -u an", "passwd -e an"],
    correct: 0,
    explanation: "Tùy chọn -l (lock) sẽ khóa tài khoản bằng cách thêm tiền tố ! vào mật khẩu trong /etc/shadow. Để mở lại dùng -u (unlock)."
  },
  {
    category: "User & Group",
    title: "Xóa tài khoản cùng thư mục Home",
    text: "Khi xóa người dùng 'an', muốn xóa toàn bộ thư mục cá nhân (/home/an) và hộp thư của họ, ta dùng lệnh nào?",
    visual: "$ sudo userdel -r an",
    options: ["sudo userdel an", "sudo userdel -r an", "sudo rmuser an", "sudo userdel -f an"],
    correct: 1,
    explanation: "Tùy chọn -r (--remove) của lệnh userdel giúp xóa sạch thư mục home và mail spool của tài khoản."
  },
  {
    category: "User & Group",
    title: "Cấu hình quyền quản trị sudo",
    text: "Để cấp quyền thực thi lệnh dưới quyền root (sudo) an toàn, ta nên chỉnh sửa tập tin nào bằng lệnh 'visudo'?",
    visual: "$ sudo visudo\n%sudo   ALL=(ALL:ALL) ALL",
    options: ["/etc/sudoers", "/etc/group", "/etc/environment", "/etc/fstab"],
    correct: 0,
    explanation: "/etc/sudoers định nghĩa danh sách quyền sudo. Lệnh 'visudo' sẽ kiểm tra lỗi cú pháp trước khi lưu để tránh hỏng quyền root."
  },
  {
    category: "User & Group",
    title: "UID của tài khoản root là bao nhiêu?",
    text: "Trong mọi hệ thống Linux, tài khoản quản trị tối cao (root) luôn có mã định danh người dùng (UID) bằng:",
    visual: "$ id root\nuid=0(root) gid=0(root) groups=0(root)",
    options: ["0", "1", "1000", "500"],
    correct: 0,
    explanation: "UID = 0 luôn là tài khoản root có toàn quyền cao nhất trên hệ thống."
  },
  {
    category: "Lệnh Linux",
    title: "Chuyển sang tài khoản khác (su)",
    text: "Lệnh nào dùng để chuyển sang đăng nhập bằng tài khoản khác hoặc tài khoản root trong Terminal?",
    visual: "$ su - hocvien\nPassword: ",
    options: ["su", "whoami", "id", "uname"],
    correct: 0,
    explanation: "Lệnh su (substitute user) cho phép chuyển phiên làm việc. Dùng 'su -' để nạp đầy đủ các biến môi trường của user đích."
  },
  {
    category: "Lệnh Linux",
    title: "Xem ai đang đăng nhập hệ thống",
    text: "Để kiểm tra xem những tài khoản nào đang trực tiếp đăng nhập vào hệ thống, ta dùng lệnh nào?",
    visual: "USER     TTY      FROM             LOGIN@   IDLE\nan       pts/0    192.168.1.10     08:00    2:00",
    options: ["who", "pwd", "date", "hostname"],
    correct: 0,
    explanation: "Lệnh 'who' (hoặc 'w') liệt kê danh sách tài khoản hiện đang kết nối/đăng nhập vào hệ thống."
  },
  {
    category: "Lệnh Linux",
    title: "Tìm kiếm nội dung trong tập tin (grep)",
    text: "Lệnh nào dùng để tìm kiếm một dòng chứa từ khóa cụ thể bên trong các tập tin văn bản?",
    visual: "$ grep "root" /etc/passwd\nroot:x:0:0:root:/root:/bin/bash",
    options: ["find", "grep", "cat", "echo"],
    correct: 1,
    explanation: "grep là công cụ mạnh mẽ để lọc và tìm kiếm chuỗi văn bản theo biểu thức hoặc từ khóa trong dòng lệnh."
  },
  {
    category: "Lệnh Linux",
    title: "Theo dõi dòng cuối của log (tail)",
    text: "Để xem các dòng cuối cùng của một tập tin log (như /var/log/auth.log), ta dùng lệnh:",
    visual: "$ tail -n 10 /var/log/auth.log",
    options: ["head", "tail", "less", "nano"],
    correct: 1,
    explanation: "tail dùng để xem phần đuôi tập tin (mặc định 10 dòng cuối). Thêm cờ -f (follow) để theo dõi log thời gian thực."
  },
  {
    category: "Phân quyền",
    title: "Đổi nhóm sở hữu (chgrp)",
    text: "Lệnh nào chuyên dùng để thay đổi nhóm sở hữu (group ownership) của một tập tin?",
    visual: "$ sudo chgrp ketoan baocao.pdf",
    options: ["chgrp", "chmod", "chown", "groupmod"],
    correct: 0,
    explanation: "chgrp dùng để thay đổi nhóm sở hữu của tập tin/thư mục. (Lệnh chown cũng làm được qua cú pháp 'chown :ketoan baocao.pdf')."
  },
  {
    category: "Phân quyền",
    title: "Ý nghĩa của quyền chmod 644",
    text: "Khi gán quyền `chmod 644 tailieu.txt`, quyền truy cập của Owner, Group, Others lần lượt là:",
    visual: "6 = Read + Write (4 + 2)\n4 = Read (4)\n4 = Read (4)",
    options: [
      "Owner: rw-, Group: r--, Others: r--",
      "Owner: rwx, Group: r-x, Others: r-x",
      "Owner: rw-, Group: rw-, Others: ---",
      "Owner: r--, Group: r--, Others: r--"
    ],
    correct: 0,
    explanation: "6 = 4+2 (đọc & ghi); 4 = 4 (chỉ đọc). Đây là quyền tiêu chuẩn cho các tập tin tài liệu thông thường."
  },
  {
    category: "Phân quyền",
    title: "Quyền thực thi (x) trên thư mục",
    text: "Để người dùng có thể dùng lệnh `cd` đi vào bên trong một thư mục, thư mục đó bắt buộc phải có quyền gì?",
    visual: "drwxr-xr-x 2 root root 4096 /var/www\n       ↑\n Cần quyền 'x' để vào trong",
    options: ["Quyền thực thi (x - Execute)", "Quyền đọc (r - Read)", "Quyền ghi (w - Write)", "Chỉ cần quyền root"],
    correct: 0,
    explanation: "Đối với thư mục, quyền Execute (x) cho phép người dùng chuyển vào bên trong (cd) và truy xuất các node con."
  },
  {
    category: "Phân quyền",
    title: "Thêm quyền bằng ký hiệu (Symbolic)",
    text: "Lệnh nào sau đây dùng cách viết ký hiệu để cấp thêm quyền thực thi (execute) cho chủ sở hữu (user/owner)?",
    visual: "$ chmod u+x script.sh",
    options: ["chmod u+x script.sh", "chmod g+w script.sh", "chmod o-r script.sh", "chmod a=r script.sh"],
    correct: 0,
    explanation: "u = user/owner, + = thêm quyền, x = execute (thực thi)."
  },
  {
    category: "Phân quyền",
    title: "Phân quyền đệ quy cho cả thư mục",
    text: "Tùy chọn nào của lệnh chmod giúp áp dụng quyền cho cả thư mục và tất cả tập tin/thư mục con bên trong nó?",
    visual: "$ chmod -R 755 /var/www/html",
    options: ["-R", "-a", "-f", "-v"],
    correct: 0,
    explanation: "Tùy chọn -R (Recursive) áp dụng thay đổi phân quyền đệ quy xuống toàn bộ cấu trúc cây thư mục con."
  }
];

// Bản đồ cấp độ
const levels = {
  "1": {
    name: "Màn 1: Căn bản phòng máy",
    badge: "15 CÂU • MỨC ĐỘ CƠ BẢN",
    questions: questionsLevel1
  },
  "2": {
    name: "Màn 2: Quản trị User, Phân quyền & Linux",
    badge: "15 CÂU • MỨC ĐỘ NÂNG CAO",
    questions: questionsLevel2
  }
};

let currentLevel = "1";
let currentQuestions = questionsLevel1;
let currentQuestionIndex = 0;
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

// Toggle ô nhập trung tâm khác
$("center").addEventListener("change", () => {
  $("other-center-wrap").classList.toggle("hidden", $("center").value !== "Khác");
});

// Sự kiện nút bấm
$("start-btn").addEventListener("click", startGame);
$("next-btn").addEventListener("click", nextQuestion);
$("restart-btn").addEventListener("click", restartGame);

function startGame() {
  studentName = $("student-name").value.trim();
  studentClass = $("student-class").value.trim();
  currentLevel = $("mission-level").value;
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
  currentQuestions = levels[currentLevel].questions;

  error.textContent = "";
  currentQuestionIndex = 0;
  correctCount = 0;
  answered = false;
  answers = [];

  updateScore();
  $("student-display").textContent = `${studentName} • ${levels[currentLevel].name}`;
  showScreen(gameScreen);
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const q = currentQuestions[currentQuestionIndex];

  $("mission-label").textContent = `Màn ${currentLevel} • Câu ${currentQuestionIndex + 1}/${currentQuestions.length}`;
  $("progress-bar").style.width = `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%`;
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

  const q = currentQuestions[currentQuestionIndex];
  const buttons = [...document.querySelectorAll(".answer-btn")];
  const isCorrect = index === q.correct;

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add("correct");
  });

  if (!isCorrect) selectedButton.classList.add("wrong");
  if (isCorrect) correctCount++;

  answers.push({
    question: currentQuestionIndex + 1,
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
    currentQuestionIndex === currentQuestions.length - 1 ? "XEM KẾT QUẢ →" : "CÂU TIẾP THEO →";
  nextBtn.classList.remove("hidden");
}

function updateScore() {
  $("score").textContent = getScore();
}

function getScore() {
  if (!currentQuestions.length) return 0;
  return Math.round((correctCount / currentQuestions.length) * 100);
}

function nextQuestion() {
  if (!answered) return;
  if (currentQuestionIndex < currentQuestions.length - 1) {
    currentQuestionIndex++;
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const score = getScore();
  $("result-level-eyebrow").textContent = `HOÀN THÀNH ${levels[currentLevel].name.toUpperCase()}`;
  $("result-name").textContent = studentName;
  $("result-meta").textContent = `${studentClass} • ${centerName}`;
  $("final-score").textContent = `${score}/100`;
  $("correct-count").textContent = `${correctCount}/${currentQuestions.length} câu đúng`;

  let message = "";
  if (score >= 90) {
    message = "Xuất sắc! Bạn đã nắm rất vững kiến thức quản trị và bảo mật hệ thống.";
  } else if (score >= 70) {
    message = "Rất tốt! Bạn đã hiểu hầu hết nội dung. Hãy xem lại các câu chưa chính xác để hoàn thiện.";
  } else if (score >= 50) {
    message = "Bạn đã đạt mức cơ bản. Hãy ôn lại kỹ các lệnh phân quyền chmod, chown và file hệ thống.";
  } else {
    message = "Hãy đọc lại giải thích từng câu và thử lại một lần nữa nhé!";
  }
  $("result-message").textContent = message;

  // Thống kê linh hoạt theo danh mục
  const catStats = {
    "Mật khẩu": [0, 0],
    "Lệnh Linux": [0, 0],
    "User & Group": [0, 0],
    "Phân quyền": [0, 0]
  };

  answers.forEach(a => {
    let catKey = a.category;
    if (catKey.includes("Mật khẩu")) catKey = "Mật khẩu";
    if (catStats[catKey]) {
      catStats[catKey][1]++;
      if (a.isCorrect) catStats[catKey][0]++;
    }
  });

  $("cat-password").textContent = `${catStats["Mật khẩu"][0]}/${catStats["Mật khẩu"][1]}`;
  $("cat-command").textContent = `${catStats["Lệnh Linux"][0]}/${catStats["Lệnh Linux"][1]}`;
  $("cat-user").textContent = `${catStats["User & Group"][0]}/${catStats["User & Group"][1]}`;
  $("cat-permission").textContent = `${catStats["Phân quyền"][0]}/${catStats["Phân quyền"][1]}`;

  showScreen(resultScreen);
  saveResult(score);
}

async function saveResult(score) {
  const status = $("submit-status");

  if (typeof APP_CONFIG === "undefined" || !APP_CONFIG.SCRIPT_URL) {
    status.textContent = "⚠ Kết quả chưa được gửi về giáo viên (chưa cấu hình Script URL).";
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
    level: levels[currentLevel].name,
    score: String(score),
    correctCount: String(correctCount),
    totalQuestions: String(currentQuestions.length),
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
    status.textContent = "⚠ Không gửi được kết quả về hệ thống.";
    status.className = "submit-status warning";
    console.error(err);
  }
}

function restartGame() {
  $("student-name").value = studentName;
  $("student-class").value = studentClass;
  correctCount = 0;
  currentQuestionIndex = 0;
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
