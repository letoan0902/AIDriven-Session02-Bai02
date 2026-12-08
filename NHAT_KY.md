# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Lê Toàn
- Lớp: AIDD
- Bản Claude Code (`claude --version`): 2.1.274 (Claude Code)
- Chế độ đã dùng: manual mode on (Hỏi trước)
- Ngày làm: 2026-12-08

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng: add, list, done đúng hợp đồng; từ chối tên rỗng và tên chỉ có khoảng trắng; chạy từ thư mục cha vẫn dùng đúng todos.json | `node ../starter/kiem_thu/chay.js 0`: `# tests 8 / # pass 8 / # fail 0`; `git status --short` chỉ hiện `?? todo.js` | Giữ |
| 1 | Không thấy chỗ hỏng: rename đổi đúng việc theo số, giữ nguyên trạng thái `[x]` và việc khác; từ chối tên rỗng và số không có | `node ../starter/kiem_thu/chay.js 1`: `# tests 12 / # pass 12 / # fail 0`; `git diff --stat` chỉ đổi `todo.js` | Giữ |
| 2 | Không thấy chỗ hỏng: `--due` nhận đúng ngày, in `(hạn ...)` ở cuối dòng, giữ nguyên ngày đã nhập ở Asia/Ho_Chi_Minh, UTC và New York; từ chối ngày không có thật (2026-02-30) và sai dạng (10/12/2026) | `node ../starter/kiem_thu/chay.js 2`: `# tests 19 / # pass 19 / # fail 0` | Giữ |
| 3 | Không thấy chỗ hỏng: delete bỏ đúng việc, số không bị dùng lại (xóa #3 rồi add ra #4); từ chối số không có, thiếu số và số viết sai | `node ../starter/kiem_thu/chay.js 3`: `# tests 25 / # pass 25 / # fail 0`; `git status --short` sạch sau commit | Giữ |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | todo.js | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | todo.js | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | todo.js | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | todo.js | 25 / 25 | 25 / 25 | 1 | 0 |
