# Cyber Mission v2

Website ôn tập mức độ dễ cho môn **An toàn và Bảo mật Hệ thống Thông tin**.

## Có gì mới?

- 15 câu hỏi.
- Trung tâm: **Vị Thanh** hoặc **Khác**.
- Bổ sung các lệnh:
  - `pwd`
  - `cd`
  - `ls`
  - `adduser`
  - `passwd`
  - `groupadd`
  - `groups`
  - `usermod -aG`
  - `chmod`
  - `chown`
- Sửa câu quyền truy cập để hình minh họa khớp với `Group = r-x`.
- Có **giao diện giáo viên** tại `teacher.html`.
- Kết quả học viên có thể lưu về **Google Sheets** thông qua Google Apps Script.

---

# 1. Chạy website không lưu kết quả

Nếu chỉ muốn thử giao diện:

1. Giải nén.
2. Mở `index.html`.

Website vẫn hoạt động bình thường.

---

# 2. Đưa lên GitHub Pages

Upload các file ở thư mục gốc lên repository:

- `index.html`
- `teacher.html`
- `style.css`
- `script.js`
- `teacher.js`
- `config.js`

Sau đó:

**GitHub → Settings → Pages → Deploy from a branch → main → /root**

---

# 3. Tạo nơi lưu kết quả bằng Google Sheets

## Bước 1: Tạo Google Sheet

Tạo một Google Sheet mới, ví dụ:

`Kết quả Cyber Mission`

## Bước 2: Mở Apps Script

Trong Google Sheet:

**Tiện ích mở rộng (Extensions) → Apps Script**

Xóa code mặc định và dán toàn bộ nội dung file:

`google-apps-script/Code.gs`

## Bước 3: Đổi khóa giáo viên

Trong `Code.gs`, tìm:

```javascript
const TEACHER_KEY = 'DOI-MAT-KHAU-GIAO-VIEN';
```

Đổi thành khóa riêng, ví dụ:

```javascript
const TEACHER_KEY = 'GV2026-ANTOAN';
```

Không ghi khóa này vào `teacher.js` hay `config.js`.

## Bước 4: Triển khai Web App

Trong Apps Script:

1. Chọn **Deploy → New deployment**.
2. Loại triển khai: **Web app**.
3. Execute as: **Me**.
4. Who has access: chọn mức cho phép học viên truy cập Web App.
5. Deploy.
6. Sao chép URL Web App kết thúc bằng `/exec`.

## Bước 5: Gắn URL vào website

Mở `config.js`:

```javascript
const APP_CONFIG = {
  SCRIPT_URL: ""
};
```

Dán URL:

```javascript
const APP_CONFIG = {
  SCRIPT_URL: "https://script.google.com/macros/s/XXXXX/exec"
};
```

Upload lại `config.js` lên GitHub.

---

# 4. Giao diện giáo viên

Mở:

`https://TEN-GITHUB.github.io/TEN-REPO/teacher.html`

Nhập khóa giáo viên đã đặt trong `Code.gs`.

Giáo viên có thể xem:

- Tổng số học viên hoàn thành.
- Điểm trung bình.
- Điểm cao nhất.
- Số học viên đạt từ 50 điểm.
- Họ tên.
- Lớp / ngành.
- Trung tâm.
- Số câu đúng.
- Điểm.
- Tìm kiếm học viên.
- Lọc theo trung tâm.
- Xuất dữ liệu CSV.

---

# 5. Lưu ý quan trọng

GitHub Pages là website tĩnh nên **không thể tự lưu kết quả của tất cả học viên** nếu không có nơi lưu dữ liệu bên ngoài.

Trong gói này, Google Sheets + Google Apps Script đóng vai trò nơi lưu dữ liệu.

Khóa giáo viên chỉ được đặt trong Google Apps Script. Không đặt khóa trực tiếp trong các file GitHub Pages vì các file trên GitHub Pages có thể được người khác xem mã nguồn.
