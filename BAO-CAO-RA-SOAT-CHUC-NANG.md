# Rà soát chức năng (Functional Deep Audit) – nền 1.18.0, lập ngày 2026-12-04

Đối chiếu "Product Optimization Master Specification" với bản đang chạy, **lập trước khi sửa mã**.
Cách rà: đọc mã nguồn, dữ liệu và kết quả kiểm thử của bản 1.18.0. Chưa thử trên thiết bị thật, chưa học thử, chơi thử.
Phân loại: **Giữ** (đã hoàn thiện), **Tối ưu**, **Tích hợp** (có nhưng chưa liên kết), **Bổ sung**, **Hợp nhất** (trùng lặp), **Chờ kiểm** (chưa kiểm chứng).

| Mục đặc tả | Hiện có ở 1.18.0 | Phân loại | Việc cần làm | Giai đoạn |
|---|---|---|---|---|
| 6.1 Ma trận giáo trình | `MA-TRAN-N5.csv`: mã, loại, cấp, bài, chủ đề, điều kiện, nguồn, trạng thái, phiên bản | Tối ưu | Thêm phân loại, mục tiêu, kỹ năng, bài luyện | A |
| 6.2 Cốt lõi / bổ trợ / tự chọn / vượt cấp | Chưa phân loại; 414 từ chủ đề đều tự chọn | Bổ sung | Phân loại; đưa từ cốt lõi N5 vào kế hoạch ngày | A, B |
| 6.3 Kiểm định ngôn ngữ | Phiếu 1.188 dòng; thiếu nghĩa Kanji, bộ thủ, chia từ, đề viết | Tối ưu, Chờ kiểm | Mở rộng phiếu; cần người rà | A |
| 7 Smart Learning Coach | Mốc 4 phần theo phút + thẻ "Hôm nay nên làm" (hai nơi gợi ý) | Hợp nhất, Tối ưu | Một kế hoạch có nhiệm vụ cụ thể, thời lượng, lý do | B |
| 8 Memory Lab | SRS SM-2 theo từng mục; đã ghi dạng trả lời (nhận diện, tự nhớ, vận dụng, gợi ý) | Bổ sung trên dữ liệu có sẵn | Chiều năng lực, mức thành thạo, ôn theo bộ lọc | B |
| 9 Error Intelligence | Sổ lỗi: cần sửa, đang sửa, đã khắc phục, ẩn; lọc loại, nguồn | Tối ưu | Nhóm lỗi, tái xuất hiện, tần suất, luyện theo nhóm | B |
| 10 Learning Recovery | Không có chế độ quay lại | Bổ sung (trong Coach) | Mức nghỉ, kiểm tra nhanh, trần số mục ôn | B |
| 11 Kana | Bảng, nét, âm, ví dụ, chữ dễ nhầm, luyện | Giữ | Tự nhớ không romaji đã có tùy chọn; chờ kiểm thiết bị | C |
| 12 Kanji | Nghĩa, On/Kun, Hán Việt, bộ thủ, nét, từ ví dụ, chữ dễ nhầm, viết | Tối ưu | Câu ví dụ theo ngữ cảnh | C |
| 13 Từ vựng | Danh sách + thẻ, 10 từ/lượt, romaji, hình, SRS | Giữ, Tối ưu | Từ liên quan; hiện trạng thái ghi nhớ nhiều chiều | B, C |
| 14.1 Ngữ pháp | 66 mẫu: nghĩa, cấu trúc, giải thích, ví dụ, lưu ý, câu hỏi, 11 mục phân biệt | Tối ưu | Mức lịch sự, hội thoại liên quan trên từng mẫu | C |
| 14.2 Sentence Lab | Chỉ có ghép mảnh câu ví dụ và chia từ rời | Bổ sung | Mẫu câu có quy tắc, đổi thành phần, giải thích | B |
| 15 Nghe | Nghe từ, câu, hội thoại, chọn hình, chép chính tả, tốc độ, ẩn lời | Tối ưu | Phát từng đoạn, lưu từ lạ; âm người bản ngữ (Chờ điều kiện) | C |
| 16 Nói | Shadowing, ghi âm, nghe lại, đóng vai; nhận dạng giọng tách khỏi chấm phát âm | Giữ, Chờ kiểm | Bài luyện mora, âm dài; micro thật | C |
| 17 Đọc | 41 bài: furigana, từ chạm tra, dịch ẩn, câu hỏi dẫn chứng | Tối ưu | Dịch theo câu, thông báo, lịch trình | C |
| 18 Viết | Nét Kana/Kanji, ghép câu, dịch (nhận nhiều cách), 6 đề viết tự đối chiếu | Giữ | Viết lời nhắn thêm đề | C |
| 19 Hội thoại | 21 tình huống, đóng vai tự đánh giá | Tối ưu | Nhánh phản hồi | C |
| 20 Từ điển | Tra từ, Kanji, ngữ pháp, Kana trong app | Tích hợp | Tra tại chỗ từ mọi màn hình | C |
| 21 Knowledge Map | Thống kê và phần trăm theo mảng | Bổ sung | Bản đồ phân cấp, tách 3 chỉ số | C |
| 22 Real-life Challenge | Chưa có | Bổ sung | Nhiệm vụ nhiều bước từ hội thoại, đọc, nghe có sẵn | C |
| 23 Immersion Mode | Chưa có | Bổ sung | Sau khi có tài nguyên hình | E |
| 24 Piggy World | Chưa có; đang có hơn 10 trò luyện tập | Bổ sung, giữ trò cũ | Prototype trước; cần duyệt phong cách đồ họa | D, E |
| 25 Adaptive Game Engine | `games-core.js` chọn nội dung theo phạm vi, ghi bằng chứng | Tích hợp, Tối ưu | Tỷ lệ cũ/yếu/mới, hai độ khó | D |
| 26 AI Tutor | Prompt theo ngữ cảnh, kèm lỗi gần đây, sao chép; không API | Giữ | | |
| 27 JLPT | Kiểm tra đầu vào, theo chương, 5 đề đủ dạng chính | Tối ưu, Chờ kiểm | Đề xuất học bù sau thi; đối chiếu tài liệu chính thức | C, F |
| 28 UI/UX | Sidebar; thanh dưới 5 nhóm; pastel; Mochi | Giữ, Tối ưu | Liên kết mục mới vào đúng nhóm; trình đọc màn hình | B, C, F |
| 29.3 Learning Event | eid, mục, kỹ năng, nguồn, dạng, kết quả, gợi ý, thời điểm | Tối ưu | Thêm phiên bản nội dung, mã phiên học | B |
| 29.4 Phân tích | Quét toàn bộ lịch sử mỗi lần | Tối ưu | Chỉ mục tăng dần, dựng lại được | B |
| 29.5 Phiên bản nội dung | Có cho từng mục | Giữ | | |
| 30 Offline/PWA | Cache trước, 176 tệp, tải âm thanh, nâng cấp đã kiểm trong Edge | Tối ưu, Chờ kiểm | Hiện dung lượng gói, kiểm đủ tệp; thiết bị thật | C, F |
| 31 Sync, backup | Giao dịch, gộp không trùng, hoàn tác nhập | Chờ kiểm | Hai thiết bị thật | A, F |
| 32 Bảo mật | CSP, chống XSS có kiểm thử | Chờ kiểm | Rules trên Console, đăng nhập thật | A, F |
| 33 Hiệu năng | Chưa đo có hệ thống | Bổ sung | Đo trước và sau, ghi điều kiện đo | A, F |
| 34 Kiểm thử người dùng, giáo dục | Chưa có | Chờ điều kiện | Người học thật, thời gian đủ dài | F |
| 37 Bàn giao | Có changelog, kiểm thử, ngôn ngữ, ZIP | Tối ưu | Kiến trúc, dữ liệu, hiệu năng, bảo mật, hướng dẫn | A, F |

## Kế hoạch
1. **Đợt này (1.19.0):** phần làm được của A, và B (kế hoạch ngày + học trở lại, Memory Lab, phân tích lỗi, Sentence Lab).
2. **Đợt sau:** C.
3. **D, E:** làm prototype từng game một, đo hiệu năng rồi mới làm nội dung. Cần chốt phong cách đồ họa trước khi vẽ (thay đổi định hướng giao diện, theo mục 36).
4. **F:** cần người rà tiếng Nhật, thiết bị thật, người học thử.

**Kết quả đợt 1.19.0:** xem `BAO-CAO-1.19.0.md`. **Giai đoạn C (1.20.0):** `BAO-CAO-1.20.0.md`.

## Quyết định kỹ thuật
- Không đổi cấu trúc IndexedDB; chiều năng lực và nhóm lỗi **tính ra từ lịch sử trả lời**, nên dữ liệu cũ dùng được ngay và dựng lại được.
- Không thêm thư viện, không gọi AI API.
