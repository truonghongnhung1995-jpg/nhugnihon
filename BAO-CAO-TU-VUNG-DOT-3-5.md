# Module Từ vựng – Đợt 3, 4, 5 (bản 1.9.0)

Ngày 2026-12-03. Thử trên Windows, trình duyệt Chromium trong ứng dụng Claude, giọng đọc giả lập khi thử dạng nghe. **Đã đẩy lên GitHub (1.10.0).** Trên link thật: nâng từ 1.8.0 giữ nguyên dữ liệu thử; 153 tệp được tải sẵn, trong đó 106 hình; 106 hình đều hiển thị được; kiểm tra dữ liệu 0 lỗi.

## Cách dùng
Từ vựng có sáu mục: Thư viện · Học từ mới · Ôn tập · Của tôi · Kanji · Ngữ pháp.

- **Học từ mới:** mặc định 10 từ/ngày (5–50) theo thứ tự giáo trình N5. Mỗi phiên: làm quen từng từ, rồi tự nhớ lại; "Chưa nhớ" thì hỏi lại trong phiên, "Nhớ rồi" thì vào lịch, ôn ngày mai. Tạm dừng hoặc tải lại trang vẫn học tiếp. Học được bất kỳ từ nào từ trang chi tiết hoặc theo chặng.
- **Thẻ lật:** nhóm từ mới, mới học hôm nay, đến hạn, từng sai, yêu thích, cần học lại, đã học; mặt trước là chữ hoặc âm thanh.
- **Luyện tập:** nghĩa → từ, nghe → từ, từ → cách đọc, điền câu. Sai thì có đáp án và giải thích; điểm lưu vào lịch sử kiểm tra.
- **Lộ trình:** 6 chặng (4 chương N5; 24 từ N5 ngoài bài; 63 từ bổ trợ), gồm đủ 414 từ không trùng. Không khóa chặng nào.
- **Của tôi:** số từ chưa học, đang học, đã nhớ, đến hạn; tỉ lệ đúng; chuỗi ngày; biểu đồ từ mới theo ngày, tuần, tháng; theo cấp độ; yêu thích, cần học lại, từng sai; cài đặt.

## Dữ liệu
- Sáu tệp từ vựng gốc không sửa, ID giữ nguyên.
- Phiên học dở chỉ lưu trên máy đó.
- Mục tiêu mỗi ngày, romaji, mặt trước thẻ, tốc độ đọc được đồng bộ; máy đổi sau cùng được giữ.
- Mỗi từ mới chỉ tính một lần (theo thẻ, theo ID).

## Kiểm thử

| Việc | Kết quả |
|---|---|
| Phiên học: tạm dừng, tải lại, tiếp tục; "Chưa nhớ" không tạo thẻ; học đủ 10 từ | Đạt; hẹn ôn ngày mai |
| Chặng: tổng số từ, không trùng | 414 / 414 |
| Sinh 4 662 câu hỏi trên toàn bộ từ (4 dạng × 3 lượt) | 0 câu có phương án trùng nhãn, trùng âm hoặc trùng nghĩa với đáp án |
| Dạng điền câu | 312 / 414 từ có câu điền được; 102 từ còn lại không ra dạng này |
| Làm đủ lượt cả 4 dạng; lưu kết quả; đúng không giãn lịch | Đạt |
| Thẻ lật mặt âm thanh, ẩn/hiện romaji, dừng và quay lại | Đạt |
| Biểu đồ, mục tiêu, đồng bộ cài đặt (mới hơn thắng, nhận bản sao lưu cũ) | Đạt |
| 26 trang ở khung 375, 768, 1280 px | Mở được, không tràn ngang, mỗi trang nhiều nhất một chú heo |
| Kiểm tra dữ liệu | 0 lỗi |

Câu hỏi được kiểm bằng máy theo chữ, âm và nghĩa ghi trong dữ liệu. **Hai từ gần nghĩa nhưng diễn đạt khác hẳn vẫn có thể lọt**, cần người rành tiếng Nhật rà.

## Đợt 6 – hình minh họa (bản 1.10.0)
- Người dùng cho phép tải **Twemoji** (github.com/jdecked/twemoji, © Twitter, Inc. và cộng tác viên, **CC BY 4.0**): tải 107 tệp SVG (138 876 byte), dùng 106 tệp cho **107 / 414 từ** là danh từ cụ thể.
- Trước khi đưa vào đã kiểm: mọi tệp là SVG, không có mã chạy hay liên kết ngoài. Mình xem một bảng ghép hình với từ, bỏ hình của 父, 母 và 洗濯 vì không đủ rõ nghĩa; 花 dùng hình hoa thường.
- Hình hiện ở thư viện, trang chi tiết, phiên học và mặt sau thẻ; **không hiện trong câu hỏi** để không lộ đáp án. Từ không có hình thì không để ô trống; tải lỗi thì ghi "Không tải được hình."
- Hình nằm trong danh sách tải sẵn nên dùng được offline. Ghi nguồn tại Hồ sơ → Giới thiệu.
- Đã thử: cả 106 hình giải mã được; 153 tệp tải sẵn đều tải được; kiểm tra dữ liệu 0 lỗi.
- Hình là biểu tượng phẳng, khác nét vẽ của heo Mochi.

## Chưa làm
- Lịch sử bài làm lưu điểm và đúng/sai từng từ, chưa lưu phương án đã chọn.
- Chưa có nút xóa tiến độ riêng từng từ.
- Điều hướng chính giữ nguyên (phương án A).

## Chưa kiểm
Điện thoại thật, Safari, giọng đọc thật cho dạng nghe, đồng bộ hai máy thật, nhiều ngày liên tiếp thật, nâng cấp trên link thật (kiểm sau khi đẩy).
