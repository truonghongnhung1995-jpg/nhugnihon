# Báo cáo bản 1.21.0: Piggy Adventure, bản chơi thử (2026-12-04)

**Mới là prototype của một trong ba trò ưu tiên.** Piggy Café, Piggy Detective, Kana Bubble, Little Japan chưa làm.
Đồ họa theo kiểu B (2D có chiều sâu nhẹ) đã được người dùng chọn.

## Đối chiếu mục 24.3, 25
| Yêu cầu | Trạng thái | Ghi chú |
|---|---|---|
| Di chuyển, nhảy, vượt chỗ hở, thu thập, tìm kho báu, nhiệm vụ | Đạt trong kiểm thử | |
| Khám phá bản đồ | Đạt một phần | Bản đồ là danh sách ba màn; chưa có đường đi trên bản đồ |
| Tiếng Nhật ở biển, vật phẩm, lời thoại, câu đố | Đạt một phần | Chưa có câu dài, Kanji, ngữ pháp cho trình độ cao hơn |
| Một khu vực, một bộ điều khiển, màn dùng lại được | Đạt | Thêm màn bằng dữ liệu `data/adventure.js` |
| Cảm ứng và bàn phím | Đạt trong trình duyệt | **Chưa thử trên điện thoại thật** (nhiều ngón cùng lúc) |
| Hướng dẫn, tạm dừng, tiếp tục, không mất tiến độ | Đạt trong kiểm thử | |
| Không liên tục ngắt game bằng câu hỏi | Đạt | Không có hộp câu hỏi; nhiệm vụ nằm trong màn |
| Độ khó tiếng Nhật và điều khiển độc lập | Đạt một phần | Tỷ lệ 60/30/10 chỉ áp dụng cho từ ở màn 1; màn 2, 3 dùng nhóm từ cố định ("Chỉ từ đã học" thì lọc theo từ đã học); chưa lấy chủ đề yêu thích |
| Chỉ ghi bằng chứng khi kiểm tra kỹ năng; không ghi trùng | Đạt trong kiểm thử | Chọn ghi là nhận diện; chạm nhầm chữ một lần không ghi (có thể do điều khiển) |
| Offline | Đạt trong Edge không giao diện | |
| Không làm chậm phần học | Đạt trong phép đo dưới | |
| Thật sự thú vị, muốn chơi lại | **Chưa kiểm thử** | Cần người chơi thật |

## Kiểm thử
| Việc | Kết quả |
|---|---|
| `tools/test.html` | 77/77: mọi bục và vật với tới được ở ba mức; đi hết màn bằng vật lý; luật ghi bằng chứng ba màn; chế độ chỉ từ đã học; lưu, chơi tiếp, tắt vòng lặp |
| Edge không giao diện, 390×844: bot bấm phím chơi cả ba màn | Hoàn thành cả ba (màn 2 gồm hướng "lên trên"); không lỗi, không vi phạm CSP |
| Nâng cấp 1.18.0 (đang trên mạng) → 1.21.0, tắt máy chủ | Giữ dữ liệu mẫu; trò chơi mở và chạy khi mất mạng, rời trang thì dừng; 187/187 tệp |

**Sau khi đẩy, trên link thật** (trình duyệt trong app Claude): nâng cấp 1.18.0 → 1.21.0 giữ nguyên dữ liệu mẫu (3 sự kiện, 3 thẻ ôn), 835 từ, 187 tệp offline, trò chơi mở được và rời trang thì dừng, không vi phạm CSP, `tools/test.html` 77/77.

## Hiệu năng
Đo trên máy Windows này bằng Edge không giao diện, **không phải điện thoại**.
| Đo | Kết quả |
|---|---|
| Tốc độ khung hình khi chơi | 58–60 khung/giây |
| Thời gian xử lý một khung | trung bình 0,6–1,2 ms; chậm nhất 37 ms |
| Mã và dữ liệu trò chơi | khoảng 33 KB (ngân sách đặc tả 8 MB); không có tệp ảnh, âm thanh mới |
| Thêm lúc khởi động app | chỉ dữ liệu màn khoảng 2 KB |
| Bộ nhớ JavaScript sau khi thoát trò chơi | khoảng 6–7 MB (cả app) |

Chưa đo: máy cấu hình thấp, pin, bộ nhớ đồ họa.

## Giới hạn
- Âm thanh: chỉ giọng đọc máy cho lời nhiệm vụ; chưa có hiệu ứng âm, nhạc.
- Người dùng trình đọc màn hình đọc được nhiệm vụ và thông báo, nhưng không chơi được phần chạy nhảy.
- Tiếng Nhật trong màn chưa được người bản ngữ rà soát.
