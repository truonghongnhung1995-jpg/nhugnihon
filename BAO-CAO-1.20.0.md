# Báo cáo bản 1.20.0: giai đoạn C (2026-12-04)

**Đặc tả tối ưu sản phẩm chưa hoàn thành.** Bảng đầy đủ theo mục ở `BAO-CAO-1.19.0.md`; dưới đây là các mục thay đổi.

| Mục | Trạng thái | Ghi chú |
|---|---|---|
| 12 Kanji | Đạt một phần | Thêm câu ví dụ lấy từ kho từ vựng (chữ không có câu thì không hiện) |
| 13 Từ vựng | Đạt một phần | Thêm từ liên quan theo chữ Hán, chủ đề, bài |
| 14.1 Ngữ pháp | Đạt một phần | Thêm liên kết hội thoại cùng bài; chưa ghi mức lịch sự cho từng mẫu |
| 15 Nghe | Đạt một phần | Hiện chữ từng câu, lưu từ; giọng máy; chưa có âm người bản ngữ |
| 17 Đọc | Đạt một phần | Dịch từng câu cho bài khớp số câu; chưa thêm thể loại lịch trình mới |
| 18 Viết | Đạt một phần | Thêm 3 đề lời nhắn, tự đối chiếu |
| 19 Hội thoại | Đạt một phần | Chọn câu phản hồi trong nhiệm vụ; **chưa có hội thoại phân nhánh thật** |
| 20 Từ điển | Đạt trong phạm vi app | Tra tại chỗ; không phải từ điển đầy đủ; chưa có trong lúc chơi trò chơi |
| 21 Knowledge Map | Đạt trong kiểm thử | Phân cấp dạng danh sách mở rộng; ngưỡng "sẵn sàng" (3 bộ đề, 60%) là lựa chọn của app |
| 22 Real-life Challenge | Đạt một phần | 7 nhiệm vụ, mỗi nhiệm vụ 3 đến 5 bước; không có bước nói được chấm; nội dung chưa được rà |
| 30 Offline | Đạt trong Edge không giao diện | Kiểm gói trong app; thiết bị thật chưa |
| 28 UI/UX | Đạt một phần | Chưa chuẩn hóa lại cấu trúc màn hình bài học; chưa thử trình đọc màn hình |

## Kiểm thử
| Việc | Kết quả |
|---|---|
| `tools/test.html` | 68/68 |
| Nâng cấp **1.18.0 (đang trên mạng) → 1.20.0** rồi tắt máy chủ (Edge không giao diện) | Giữ lịch sử, thẻ ôn, tên, yêu thích; 35 trang mở được khi mất mạng; kiểm gói trong app: đủ 184/184 tệp, 1,43 MB |
| 15 trang mới hoặc đổi ở 375 px | Không tràn ngang, nút có tên, không lỗi mở trang |

## Hiệu năng (cùng máy và điều kiện như 1.19.0)
Bản đồ kiến thức: 22 ms khi chưa có lịch sử; 35–83 ms với 30.000 lượt học giả. Tải khi mở: 75 tệp, 1.147 KB giải nén (1.18.0: 67 tệp, 1.059 KB).

## Chưa làm
Giai đoạn D (trò chơi), E, F; hội thoại phân nhánh; kéo thả trong Sentence Lab; chuẩn hóa màn hình bài học. Chưa thử thiết bị thật, giọng đọc, micro, đăng nhập thật.
