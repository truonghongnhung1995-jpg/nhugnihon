# Giao diện Nhugnihon 1.6.0 – bộ nhận diện và báo cáo kiểm tra

Ngày 2026-12-03. Thử trên Windows, trình duyệt Chromium trong ứng dụng Claude và Edge không giao diện. **Đã đẩy lên GitHub.** Trên link thật: nâng cấp từ 1.5.0 lên 1.6.0 bằng nút "Cập nhật ngay" giữ nguyên dữ liệu thử (bài đã mở, thẻ ôn, lịch sử, tên); kiểm tra dữ liệu 0 lỗi.

## 1. Bộ nhận diện

Nguyên tắc: 80% tối giản, 20% hình minh họa; mỗi màn hình nhiều nhất một chú heo.

### Màu (giao diện sáng, khai báo ở đầu `css/app.css`)

| Biến | Mã | Dùng cho |
|---|---|---|
| `--bg` | #FFF8EF | Nền kem |
| `--surface` | #FFFFFF | Thẻ, nội dung |
| `--surface-2`, `--accent-soft` | #F1ECFC | Nền phụ tím nhạt |
| `--accent` | #9B89DC | Màu nhận diện: viền, trang trí |
| `--accent-ink`, `--btn` | #6C58B8 | Liên kết, nút chữ trắng |
| `--pink` | #F5C5D2 | Điểm nhấn, heo |
| `--mint-soft` | #DDF1E5 | Hoàn thành, đúng |
| `--butter` | #F8E8B6 | Phần thưởng |
| `--ink` | #302A43 | Chữ chính |
| `--muted` | #6B6480 | Chữ phụ |

Khác đặc tả: chữ phụ #8B849B và chữ trắng trên #9B89DC không đủ tương phản cho chữ nhỏ (3,6 và 3,0; cần 4,5) nên dùng sắc đậm hơn. Giao diện tối giữ bảng màu riêng.

### Chữ
Ưu tiên "Be Vietnam Pro", "Nunito" cho tiếng Việt và "Noto Sans JP" cho tiếng Nhật **nếu máy đã cài**; nếu không dùng font hệ thống. App chưa kèm tệp font.

### Linh vật (`js/mascot.js`)
Heo "Mochi" (tạo hình A đã duyệt), vẽ SVG 2D có đổ bóng nhẹ, không phải 3D. Thân, tai, mặt, hoa anh đào cố định.

| Tư thế | Nơi dùng |
|---|---|
| Chào hỏi | Trang chủ, Lộ trình, Hồ sơ, Giới thiệu |
| Đang học | Bài học, Ngữ pháp, Thống kê, Trang chủ khi có bài dở |
| Đang nghe | Câu nghe, Âm thanh, trò nghe |
| Đang viết | Bảng chữ, Kanji, câu viết |
| Suy nghĩ | Câu chưa trả lời, Gia sư AI, màn không tìm thấy |
| Vui | Trả lời đúng |
| Động viên | Trả lời sai, kết quả cần ôn, trang lỗi |
| Ăn mừng | Hoàn thành |
| Ôn tập (thẻ) | Từ vựng |
| Nghỉ ngơi | Không có mục đến hạn, lịch sử trống |
| Cổ vũ | Luyện tập, Trò chơi, đạt mục tiêu ngày |
| Vương miện | Đúng hết (từ 10 câu), chuỗi 7 ngày, xong lộ trình |

Cách gọi: `JP.mascot.svg(tư thế, {size, head, still})`, `JP.mascot.side`, `JP.mascot.empty`, `JP.mascot.emblem`.

### Hình minh họa và chuyển động
Sáu hình chủ đề Nhật cho các chặng: cổng torii, hoa anh đào, đèn lồng, quạt giấy, núi Phú Sĩ, sóng biển. Chuyển động: nhún, vẫy (vài nhịp rồi dừng), nháy mắt. Tắt ở Hồ sơ → Cài đặt; tự tắt khi máy bật "giảm chuyển động".

### Biểu tượng app
Thay bốn tệp trong `icons/` bằng mặt heo.

## 2. Thay đổi theo màn

- **Trang chủ:** thẻ chào có heo, nhãn cấp độ và chuỗi ngày.
- **Lộ trình:** thẻ tiến độ chung; mỗi chặng có hình riêng; phân biệt hoàn thành, đang học, chưa có nội dung.
- **Từ vựng:** chú giải màu ghi nhớ và yêu thích; nhãn "Cần ôn".
- **Luyện tập:** ô chữ minh họa cho từng mục.
- **Bài tập, trò chơi:** heo nhỏ ở góc câu hỏi; màn kết quả có heo.
- **Hồ sơ:** thẻ người học; giải thích đã học, đã hoàn thành, đã ghi nhớ.
- **Màn trống, lỗi:** thêm heo.

Không đổi: dữ liệu học, lộ trình, thuật toán ôn, luật chơi, cấu trúc điều hướng. Chỉ thêm một cài đặt "chuyển động".

**Không làm:** XP, cấp độ điểm, huy hiệu (app chưa có); hình minh họa cho từng từ vựng.

## 3. Kiểm tra

| Việc | Kết quả |
|---|---|
| Kiểm tra dữ liệu | 0 lỗi |
| 29 trang ở khung 375 px | Mở được, không tràn ngang, không trang nào quá một chú heo, không lỗi script |
| 10 trò chơi tới màn kết quả; một lượt ôn | Đạt |
| Câu hỏi bài tập, kết quả | Heo đổi đúng theo trả lời |
| Tắt chuyển động | Có tác dụng và được lưu |
| Giao diện tối, máy tính | Xem Trang chủ, Lộ trình: dùng được |

## 4. Chưa kiểm được
Điện thoại và máy tính bảng thật; Safari; mất mạng thật; nâng cấp từ 1.5.0 trên máy đang có dữ liệu; biểu tượng mới trên màn hình chính (điện thoại đã cài app có thể giữ biểu tượng cũ cho đến khi cài lại); độ tương phản của mọi tổ hợp màu.
