# Module Từ vựng – Đợt 1 (bản 1.7.0)

Ngày 2026-12-03. Điều hướng theo phương án A (giữ thanh chính). Thử trên Windows, trình duyệt Chromium trong ứng dụng Claude với khung điện thoại, máy tính bảng, máy tính. **Đã đẩy lên GitHub.** Trên link thật: nâng từ 1.6.1 bằng "Cập nhật ngay" giữ nguyên dữ liệu thử (6 thẻ, lịch sử, bài đã mở, từ yêu thích); đủ 414 từ, kiểm tra dữ liệu 0 lỗi; tìm không dấu, trang chi tiết và giọng người bản xứ chạy được.

## Đã làm

**Thư viện** (`#vocab`; thanh phụ: Thư viện · Kanji · Ngữ pháp · Ôn tập)
- Tìm theo Nhật, kana, romaji, nghĩa; gõ không dấu cũng ra, gõ có dấu thì khớp đúng dấu; kết quả khớp hẳn xếp trước.
- Lọc: cấp độ, nhóm từ loại, trạng thái học, kiểu chữ, nguồn. Trên điện thoại bộ lọc thu gọn.
- Hiển thị danh sách hoặc thẻ; mỗi từ có nút nghe, yêu thích (★), cần học lại (↻).
- Giữ từ khóa, bộ lọc và vị trí cuộn khi quay lại hoặc tải lại trang.

**Trang chi tiết** (`#word/<id>`, thay cho cửa sổ bật lên)
- Chữ, cách đọc, romaji (ẩn/hiện, được nhớ), nghĩa, từ loại, cấp độ, trạng thái, nghe thường và chậm, nguồn âm thanh, câu ví dụ.
- Mục thu gọn: cách dùng, Kanji trong từ, từ liên quan, ghi nhớ và lịch sử, bài học có từ này.
- Từ trước/sau theo danh sách đang xem (phím mũi tên trên máy tính); nút quay lại về đúng chỗ.
- Xem không ghi gì vào tiến độ.

**Dữ liệu**
- Sáu tệp từ vựng gốc không sửa. Thêm `data/vocab-baseline.js` (414 ID); "Chạy kiểm tra" báo lỗi nếu ID nào mất hoặc đổi.
- Thêm danh sách "cần học lại" (`laterLog`), có trong sao lưu và đồng bộ; bản sao lưu cũ vẫn nhập được.
- Nhóm từ loại chỉ dùng để lọc, không sửa nhãn gốc.

## Kết quả thử

| Việc | Kết quả |
|---|---|
| Đủ 414 từ, ID; kiểm tra dữ liệu | Đạt, 0 lỗi |
| Tìm: nuoc/nước, mua/mưa, ミズ, mizu, 水, con cho | Ra đúng |
| Bộ lọc cấp độ so với đếm trực tiếp | Khớp (N5 345, chưa chắc 14, ngoài danh sách 62) |
| Lọc trạng thái với thẻ ở các mức | Khớp |
| Giữ vị trí: từ trang chi tiết, từ thanh điều hướng, tải lại trang | Đạt |
| Xem chi tiết, chuyển từ | Số thẻ và lịch sử không đổi |
| Flashcard, kiểm tra nhanh theo bộ lọc | Chạy; flashcard không tự tạo thẻ |
| Sao lưu, gộp danh sách học lại; từ chối dữ liệu sai dạng | Đạt |
| Mở từ từ bài học và thẻ Kana | Sang trang chi tiết, quay lại đúng chỗ |
| 20 trang; khung 375, 768, 1280 px | Mở được, không tràn ngang, không lỗi script |

## Chưa làm (đợt sau)
Hình minh họa; học từ mới theo ngày; dạng nghe chọn từ; quy tắc ôn mới; thống kê; chặng N5.

## Chưa kiểm được
Điện thoại thật, Safari; đồng bộ giữa hai máy thật; nâng cấp qua service worker trên link thật (kiểm sau khi đẩy). Nếu còn máy chạy bản cũ dùng chung tài khoản, danh sách "cần học lại" có thể tạm thiếu trên bản online cho đến khi máy mới đồng bộ lại.
