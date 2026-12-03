# Module Từ vựng – Đợt 2: ôn ngắt quãng (bản 1.8.0)

Ngày 2026-12-03. Thử trên Windows, trình duyệt Chromium trong ứng dụng Claude. **Đã đẩy lên GitHub.** Trên link thật: nâng từ 1.7.0 giữ nguyên dữ liệu thử; một thẻ kiểu cũ (10 ngày) ôn "Nhớ" thành 25 ngày, lịch sử ghi đúng mức đánh giá; kiểm tra dữ liệu 0 lỗi.

Còn thiếu (làm ở đợt 3): sau lượt ôn mở từ mục Từ vựng, màn "Xong lượt ôn" chưa có nút quay lại mục đó.

## Quy tắc (chỉ áp dụng cho từ vựng)

Mỗi thẻ có độ dễ E (2,5; từ 1,3 đến 3,0) và khoảng cách I (ngày).

| Đánh giá | Thẻ mới | Thẻ đã ôn | E |
|---|---|---|---|
| Quên | hỏi lại sau 10 phút | nhớ I cũ, chuyển "học lại" | −0,20 |
| Khó | 1 ngày | max(I+1, I×1,2) | −0,15 |
| Nhớ | 1 ngày | max(I+1, I×E) | giữ |
| Dễ | 3 ngày | max(I+1, I×E×1,3) | +0,15 |

Nhớ lại sau khi quên: I = max(1, I cũ × 0,25). Tối đa 365 ngày. Đến hạn lúc 04:00. Chọn "Nhớ" liên tục: 1 → 3 → 8 → 20 → 50.

| Hoạt động | Kết quả |
|---|---|
| Xem, lật thẻ không đánh giá | Không ghi gì |
| Luyện tập, trò chơi: đúng | Không tạo thẻ, không đổi lịch |
| Luyện tập, trò chơi: sai | Không đổi khoảng cách; vào hàng đợi ôn ngay (từ chưa học được tạo thẻ) |
| Bài tập, kiểm tra của bài học: đúng với từ mới | Vào lịch, ôn ngày mai |
| Tự đánh giá trên từ đến hạn, từ mới, từ đang học lại | Ôn chính thức |
| Tự đánh giá trên từ chưa đến hạn | Luyện thêm, giữ lịch; "Quên" thì ôn ngay |

**Khác bảng trong báo cáo phương án:** từ chưa học trả lời sai khi luyện tập được tạo thẻ (theo yêu cầu "từ trả lời sai đưa vào ôn"); trong lúc chưa có màn "Học từ mới" (đợt 3), bài học đóng vai trò học từ.

Kana, Kanji, ngữ pháp **giữ cách tính cũ**.

## Giao diện
- **Từ vựng → Ôn tập:** số từ đến hạn, nút ôn (tối đa 50 từ mỗi lượt), lịch sắp tới, 30 lượt gần nhất kèm mức đánh giá, giải thích cách tính.
- Nút đánh giá ghi rõ khoảng cách tiếp theo; từ chưa đến hạn có ghi chú.
- Trang chi tiết: đúng/sai tính từ lịch sử, ngày ôn tới, khoảng cách, 8 lượt gần nhất.

## Dữ liệu
Thẻ cũ dùng tiếp, không chuyển đổi. Thêm hai trường tùy chọn (`relearn`, `prevIv`); lịch sử thêm loại lượt (`k`), mức đánh giá (`q`). Bản ghi cũ không có mức đánh giá hiển thị "đúng/sai". Sáu tệp từ vựng gốc không đổi.

## Kiểm thử
| Việc | Kết quả |
|---|---|
| 31 trường hợp công thức và quy tắc lượt | Đạt cả 31 |
| Lượt ôn: nút, phím tắt, quên rồi nhớ lại (20 → 5 ngày) | Đạt |
| Bài kiểm tra cuối bài tạo thẻ từ mới | Đạt |
| 15 trang ở khung 375 px | Mở được, không tràn ngang |
| Sao lưu rồi gộp lại; kiểm tra dữ liệu | Không nhân đôi; 0 lỗi |

## Lưu ý và chưa kiểm
- Đồng bộ lấy thẻ có lần ghi mới hơn: nếu cùng một từ được ôn trên một máy rồi trả lời **sai** khi luyện ở máy khác trước khi đồng bộ, lịch của lần ghi sau sẽ được giữ (lịch sử cả hai vẫn còn). Lượt đúng khi luyện không làm đè lịch.
- Máy còn chạy bản cũ vẫn tính theo quy tắc cũ; nên cập nhật mọi máy.
- Chưa thử: điện thoại thật, Safari, đồng bộ hai máy thật, nâng cấp trên link thật (kiểm sau khi đẩy), hành vi qua nhiều ngày thật.
