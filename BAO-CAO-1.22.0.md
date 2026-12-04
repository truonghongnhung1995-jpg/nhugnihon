# Báo cáo bản 1.22.0 và tổng hợp việc còn lại (2026-12-04)

**Đặc tả tối ưu sản phẩm chưa hoàn thành toàn bộ.** Các trò chơi mới là bản chơi thử; phần nghiệm thu cần người và thiết bị thật.

## 1. Trò chơi (mục 23, 24)
| Trò | Trạng thái | Có | Chưa có |
|---|---|---|---|
| Piggy Adventure | Đạt một phần | 3 màn | Xem BAO-CAO-1.21.0.md |
| Piggy Café | Đạt một phần | Nhận đơn, khay, bưng, tính tiền, nâng cấp trang trí, thư giãn không đếm giờ | Chế biến nhiều bước, nói với khách bằng micro, quản lý nhiều đơn cùng lúc |
| Piggy Detective | Đạt một phần | 2 vụ, đủ thông tin để suy luận | Thêm vụ, nhiều phòng |
| Kana Bubble | Đạt một phần | Ngắm, bắn, ghép, combo, cầu vồng, qua màn | Nội dung Kanji, từ, âm thanh; thêm vật phẩm |
| Little Japan | Đạt một phần (thu gọn) | 4 nơi, 4 nhân vật hội thoại phân nhánh, tìm đồ | Di chuyển nhân vật, mua sắm bằng tiền, viết lời nhắn, văn phòng, bưu điện, nông trại |
| Immersion Mode | Đạt một phần (gộp vào Khu phố) | Tên, âm, câu ví dụ, nhiệm vụ tìm đồ, ẩn dần nghĩa | Phòng ngủ, nhà bếp, văn phòng, siêu thị riêng |
| Adaptive Game Engine | Đạt một phần | Hai độ khó tách biệt, chọn từ theo đã học, yếu, mới; không ghi hành động bắn, chạy | Chủ đề yêu thích; tỷ lệ chưa áp dụng cho mọi nhiệm vụ cố định |

## 2. Kiểm thử
| Việc | Kết quả |
|---|---|
| `tools/test.html` (Edge không giao diện) | 86/86 |
| Chơi tự động ở 390 px: một ca Café đủ 3 khách, một vụ Detective, bắn bóng, hội thoại ở cửa hàng, kéo thả bằng chuột thật | Chạy được; không lỗi, không tràn ngang, không vi phạm CSP |
| Nâng cấp **1.21.0 (đang trên mạng) → 1.22.0** rồi tắt máy chủ | Giữ dữ liệu mẫu; mọi trò mở được khi mất mạng; 193/193 tệp, 1,52 MB |

Dung lượng: mã bốn trò mới khoảng 40 KB (chỉ tải khi mở), dữ liệu khoảng 9 KB (nạp cùng app); ngân sách đặc tả cho mỗi trò là 3 đến 15 MB.
Sửa thêm: một kiểm thử đồng bộ chờ thời gian cố định nên lỗi thất thường khi tab chạy nền.

**Chưa kiểm:** điện thoại thật, cảm ứng nhiều ngón, giọng đọc thật, người chơi thật (có vui không, có muốn chơi lại không).

**Sau khi đẩy:** trên link thật `tools/test.html` 86/86 (Edge không giao diện); trong trình duyệt của app Claude nâng cấp 1.21.0 → 1.22.0 giữ nguyên dữ liệu mẫu, 193 tệp offline, các trò mở được, không vi phạm CSP.

## 3. Còn lại của toàn bộ đặc tả
Mình làm được nhưng **chưa làm**:
- Kana Bubble nội dung Kanji, từ, nghe; thêm màn, vụ án, địa điểm.
- Ghi mức lịch sự cho từng mẫu ngữ pháp; chuẩn hóa cấu trúc màn hình bài học; hội thoại tình huống phân nhánh ngoài Khu phố.
- Chủ đề yêu thích trong kế hoạch và trò chơi; mã thiết bị trong sự kiện.
- Hiệu ứng âm thanh, nhạc cho trò chơi.

**Rà tiếng Nhật bằng người: người dùng cho bỏ qua (2026-12-04).** Nội dung chưa được rà vẫn giữ nhãn trong app.

**Cần người, thiết bị hoặc nguồn bên ngoài** (xem `CAN-NGUOI-HOAC-THIET-BI.md`):
- Thử điện thoại thật, đồng bộ và đăng nhập thật, Rules trên Firebase.
- Âm thanh người bản ngữ.
- Học thử, chơi thử, đánh giá hiệu quả; đối chiếu số câu đề thi chính thức.
Vì vậy **chưa thể nghiệm thu N5**, và chưa mở rộng N4.
