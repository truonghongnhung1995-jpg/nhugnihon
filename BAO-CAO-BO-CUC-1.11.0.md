# Bố cục mới – bản 1.11.0

Ngày 2026-12-03. Áp dụng bộ bản vẽ người dùng đã duyệt. Thử trên Windows, trình duyệt Chromium trong ứng dụng Claude và Edge không giao diện. Đã đẩy lên GitHub cùng bản 1.11.1 (biểu tượng mới); nâng cấp từ 1.10.0 trên link thật giữ nguyên dữ liệu mẫu.

## Thay đổi

| Màn | Nội dung |
|---|---|
| Trang chủ | Lời chào có dáng núi Phú Sĩ; thẻ bài tiếp theo hoặc đang học; 4 ô lớn Hiragana, Katakana, Kanji N5, Từ vựng có tiến độ; Cần ôn và Từ mới hôm nay; mục tiêu 4 phần; 4 lối tắt; thống kê |
| Lộ trình | Thẻ học tiếp; chặng thu gọn, chỉ mở sẵn chặng đang học |
| Bảng chữ | Thẻ bài tiếp theo theo bảng đang xem; ô chữ có viền dưới theo mức nhớ |
| Luyện tập | Thẻ "Làm tiếp"; khung Trò chơi; ô lớn cho từng bài, ghi rõ cần giọng đọc hoặc Internet |
| Trò chơi | Gợi ý hôm nay; ô lớn có kỷ lục hoặc trạng thái |
| Kanji | Thẻ 2 cột: chữ, âm On và Kun đầu tiên, nghĩa, Hán Việt, nút nghe từ ví dụ; nút đổi Thẻ / Gọn |
| Ngữ pháp, Thư viện từ vựng | Viền màu theo mức ghi nhớ |
| Hồ sơ | 4 ô lớn tiến độ; các mục thống kê khác giữ nguyên |

Màn câu hỏi, ôn tập, bài học không đổi bố cục.

**Khác bản vẽ:** bỏ dòng "còn khoảng … phút" vì app không đo được. Phần trăm ở thẻ bài tiếp theo là tiến độ của **chặng**, không phải của riêng bài đó. "Làm tiếp" chỉ nhớ loại bài và số câu trên máy đó; khi làm tiếp là **câu hỏi mới** cho đủ số còn lại; không áp dụng cho kiểm tra nhanh và kiểm tra đầu vào.

Không đổi dữ liệu học, cách ôn, luật chơi, thanh điều hướng.

## Kiểm thử

| Việc | Kết quả |
|---|---|
| 20 trang ở khung 375 và 1280 px | Mở được, không tràn ngang, mỗi trang nhiều nhất một chú heo |
| Ô lớn dẫn đúng trang; Katakana mở đúng bảng | Đạt |
| Làm tiếp: lưu, sinh đúng số câu còn lại, cộng dồn, xóa khi xong | Đạt |
| Thẻ Kanji: nghe không mở chi tiết; chạm mở chi tiết; đổi Thẻ/Gọn được nhớ; tìm | Đạt |
| Kiểm tra dữ liệu | 0 lỗi |

## Chưa kiểm
Điện thoại thật, Safari, máy tính bảng thật, giao diện tối ở mọi màn mới, nâng cấp trên link thật (kiểm sau khi đẩy).
