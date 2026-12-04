# Báo cáo kiểm thử bản 1.18.0 (2026-12-04)

Môi trường: Windows 11, Chromium trong ứng dụng Claude và Edge không giao diện, máy chủ tại máy. **Không có thiết bị thật.**

| Việc | Kết quả |
|---|---|
| `tools/test.html` | 54/54 đạt |
| Chủ đề từ vựng: không từ nào bị bỏ rơi, không từ nào ở hai chủ đề, mở 15 chủ đề và tạo câu hỏi | Đạt |
| Trắc nghiệm của cả 835 từ: không có đáp án nhiễu cùng nghĩa | Đạt |
| 5 bộ đề: đủ dạng câu, đáp án có trong lựa chọn, câu nghe đọc đúng số của đáp án, không trùng câu giữa các bộ, luyện lại được từ sổ lỗi sai | Đạt |
| Lộ trình: 60 bài, mọi điều kiện tiên quyết nằm trước bài cần nó; 105/105 Kanji và 66/66 mẫu ngữ pháp nằm trong bài | Đạt |
| Bài nghe, hội thoại: mọi câu dẫn chứng có trong lời thoại | Đạt |
| CSP: mở 23 trang, tải thư viện Firebase, bấm nút đăng nhập Google (khung đăng nhập tải được, cửa sổ bật lên do khung thử chặn) | Không có vi phạm do chức năng của app; mã chèn thẳng và kết nối lạ bị chặn đúng |
| Nâng cấp service worker **1.17.0 (đúng mã đang chạy trên mạng) → 1.18.0**, tắt máy chủ | Dữ liệu mẫu (lịch sử, thẻ ôn, tên, yêu thích) còn nguyên; 26 trang mở được khi mất mạng; học và tải lại vẫn lưu; 176 tệp offline |
| Trợ năng tự động, 40 trang: nút, liên kết có tên; ô nhập có nhãn; ảnh có mô tả; mã không trùng | Không thấy lỗi |
| Tràn ngang ở 375 px (9 trang mới hoặc đổi); canh giữa ở 1440 px (trang chủ đề) | Đạt |
| Sao lưu, khôi phục, hoàn tác nhập, gộp hai máy, xung đột đồng bộ | Đạt với **Firebase giả trong bộ nhớ** |

**Sau khi đẩy, trên link thật** (trình duyệt trong app Claude): nâng cấp 1.17.0 → 1.18.0 giữ nguyên dữ liệu mẫu (3 sự kiện, 3 thẻ ôn), 835 từ, 176 tệp offline, thư viện đồng bộ tải được (trạng thái chưa đăng nhập), `tools/test.html` 54/54.

**Chưa kiểm:** đăng nhập và đồng bộ thật dưới CSP mới; iPhone, Android, máy tính bảng; trình đọc màn hình; giọng đọc Nhật thật; micro và shadowing; Rules trên Firebase.
(Đăng nhập và đồng bộ thật đã được người dùng xác nhận ở bản 1.0.8, trước khi có cách gộp hiện nay và CSP.)
