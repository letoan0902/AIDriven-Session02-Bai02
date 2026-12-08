# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Lê Toàn
- Lớp: AIDD
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (chuỗi `USAGE`) | Giữ | Thêm `delete` và `clear` vào câu hướng dẫn, đúng phạm vi yêu cầu của Nam | `git show HEAD -- todo.js`: chỉ thêm chữ trong chuỗi; `node todo.js xyz` in câu hướng dẫn có `delete` và `clear` |
| `todo.js` dòng 11-12 (`commands.delete`, `commands.clear`) | Giữ | Nối đúng hai lệnh mới tới `removeTask` và `clearDone`, không đụng lệnh cũ | `git show HEAD -- todo.js`; sau khi sửa `node ../chay_test.js`: test 3.1 và 4.1 `ok` |
| `src/tasks.js` dòng 55-61 (`removeTask`) | Sửa | Thiếu kiểm tra số: id không có thì `findIndex` trả -1, `splice(-1, 1)` xóa nhầm việc cuối thay vì từ chối | `node ../chay_test.js` trước khi sửa: 3.2, 3.3, 3.4 `not ok`; `node todo.js delete 9` mã thoát 0 và mất một việc. Sửa: thêm `parseId` và chặn `index === -1` |
| `src/tasks.js` dòng 63-69 (`clearDone`) | Sửa | Gọi `fs.writeJsonSync` - hàm của gói fs-extra, không có trong Node, nên lệnh `clear` ném lỗi và dừng | `node todo.js clear`: `TypeError: fs.writeJsonSync is not a function`; `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`. Sửa: dùng `store.save` |
| `src/tasks.js` dòng 1 (`const fs = require('node:fs')`) | Loại bỏ | Chỉ thêm để phục vụ `fs.writeJsonSync`; sau khi sửa `clearDone` thì không còn dùng tới | `git show HEAD -- src/tasks.js` có dòng require này; sau khi bỏ, `node ../chay_test.js`: `# pass 28` |
| `src/store.js` dòng 5 (`DATA_FILE`) | Loại bỏ | Agent đổi sang đường dẫn tương đối `'todos.json'` - ngoài phạm vi delete/clear; chạy từ thư mục khác thì đọc/ghi sai tệp | `git diff HEAD~1 HEAD -- src/store.js` thấy đổi `DATA_FILE`; test 0.8 `not ok` trước, `ok` sau `git restore --source=HEAD~1 src/store.js` |
