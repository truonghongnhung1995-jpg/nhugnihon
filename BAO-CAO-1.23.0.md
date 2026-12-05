# Báo cáo bản 1.23.0: Hiragana Forest – Rừng chữ cái (2026-12-05)

**Trạng thái: đã đẩy lên link ngày 2026-12-05, CHƯA nghiệm thu.** Trên link: `tools/test.html` 97/97 (Edge không giao diện); trong trình duyệt của app Claude nâng cấp 1.22.0 → 1.23.0 giữ nguyên dữ liệu mẫu, 198 tệp offline, khu rừng mở và vào chơi được. Mọi lượt chơi trọn dưới đây do chương trình tự điều khiển; chưa có người chơi và chưa thử điện thoại thật.

Đợt này chỉ làm một khu vực. Chưa làm 5 khu vực còn lại, Guardian Challenge hay màn tiếp theo.

## 1. Có trong khu rừng
- Đường chính viết tay: đoạn xuất phát an toàn, bậc gỗ cao thấp, bệ đá, hai bệ trôi ngang, một bệ lên xuống, nấm bật, các vực nước, tàn tích, bàn đá, cầu ánh sáng ba đoạn, cổng đích.
- Đường bí mật sau thác nước dẫn đến rương; mở rương không cần trả lời gì.
- Ba viên đá ngôn ngữ ở ba đoạn thử thách điều khiển khác nhau; mang đá về bàn đá, đặt từng viên theo âm được yêu cầu để mở từng đoạn cầu.
- Chọn sai: đọc chữ vừa chọn, nhắc lại yêu cầu, thêm gợi ý khi cần; không mất xu, không chơi lại.
- Điều khiển: bàn phím A D / mũi tên, Space, E, Esc; nút chạm nhiều ngón; nhớ lệnh nhảy, nhảy trễ nhẹ, nhảy cao theo độ giữ; đèn lưu điểm; trợ giúp khi rơi nhiều; chế độ thư giãn; giảm hiệu ứng.
- Chữ: mặc định あ い う; người đã học thì ưu tiên chữ đến hạn, chữ yếu và chữ dễ nhầm. Chơi lại đổi vị trí đá, một số xu và thứ tự đặt cầu.

## 2. Checklist nghiệm thu (mục 18)
Ký hiệu: **Máy** = đã kiểm bằng chương trình; **Bạn** = cần người đánh giá; **Chưa** = chưa kiểm.

| Tiêu chuẩn | Kết quả | Ghi chú |
|---|---|---|
| Khu rừng hoàn chỉnh, chơi từ đầu đến cuối | Máy: đạt | Chạy tự động qua cả 3 mức điều khiển, nhiều hạt ngẫu nhiên |
| Thời lượng 3–5 phút | Chưa | Chương trình đi đường tối ưu mất khoảng 45–60 giây; chưa đo người chơi |
| Mochi có sprite và hoạt ảnh chất lượng | Máy: có đủ đứng, chạy, nhảy, rơi, tiếp đất, nhặt, ăn mừng | Chất lượng: Bạn đánh giá |
| Đồ họa đẹp, đồng bộ, có sức sống | Bạn đánh giá | Có nền nhiều lớp, cây, hoa, bướm, nước, đom đóm, hạt; hình vẽ bằng mã, không phải tranh vẽ tay |
| Điều khiển chạy nhảy mượt | Máy: đạt về tốc độ khung hình | Cảm giác tay: Chưa |
| Địa hình và thử thách thật | Máy: có vực, bệ di chuyển, nấm bật, rơi và quay lại đèn | Độ khó: Bạn đánh giá |
| Đường bí mật và kho báu | Máy: đạt | |
| Thu thập đá ngôn ngữ | Máy: đạt | |
| Khôi phục cây cầu | Máy: đạt | |
| Người mới chơi được | Chưa | Có chỉ dẫn bằng hình, bia đá giới thiệu chữ; chưa cho người mới thử |
| Tiếng Nhật tích hợp tự nhiên, không trắc nghiệm | Máy: không có bảng chọn đáp án | Mức tự nhiên: Bạn đánh giá. Nội dung chưa được người bản ngữ rà |
| Cá nhân hóa và chơi lại | Máy: đạt (kiểm thử chọn chữ, đổi vị trí) | |
| Ghi đúng dữ liệu học | Máy: đạt | Phân biệt giới thiệu, nhận chữ, nghe, có gợi ý, sai; mỗi sự kiện một mã; hoàn thành màn không tự tăng thành thạo |
| Không mất dữ liệu cũ | Máy: đạt | Nâng cấp 1.22.0 → 1.23.0 với dữ liệu mẫu |
| Chạy trên máy tính và điện thoại | Máy: đạt trên Edge giả lập 1366×768 và 390×844 | Điện thoại thật, iPhone/Safari, Android: Chưa |
| Offline | Máy: đạt | Xem mục 4 |
| Có số đo dung lượng và FPS | Đạt | Mục 5 |
| Không ảnh hưởng chức năng khác | Máy: 97/97 kiểm thử, mở lại các màn khi mất mạng không lỗi | |

## 3. Kiểm thử tự động
- `tools/test.html` (Edge không giao diện): **97/97**, gồm 11 kiểm thử của khu rừng.
- Lượt chơi đầy đủ qua giao diện, có bấm phím E: nhặt đủ 3 đá, mở rương, cầu 3/3, đến đích; ghi 3 lượt giới thiệu và 6 lượt trả lời, lượt chọn sai chỉ ghi một lần; không lỗi trang, không vi phạm CSP.

## 4. Nâng cấp và offline
Từ bản 1.22.0 (nhánh `main`) lên 1.23.0 trên máy chủ tại máy, rồi tắt máy chủ:
- Giữ tên, sự kiện, thẻ ôn, mục yêu thích mẫu. Gói offline 198/198 tệp, 1,61 MB.
- Mở lại hơn 30 màn và các trò khác khi mất mạng: không lỗi, không thiếu ảnh.
- Chơi trọn khu rừng khi mất mạng; tải lại trang vẫn còn xu (47), 12 sự kiện, 2 sao, không sự kiện trùng.
- Rời giữa màn (đã có 1 đá), tải lại khi mất mạng, chơi tiếp: còn đá, quay về đèn gần nhất.

## 5. Dung lượng và hiệu năng
Đo trên máy Windows này bằng Edge không giao diện; **không phải số đo điện thoại.**

| Khung | Chế độ | Khung hình/giây | 95% khung dưới | Khung trên 50 ms | Vẽ trung bình / tệ nhất |
|---|---|---|---|---|---|
| 390×844 (mật độ 2) | thường | 59,3–59,9 | khoảng 18 ms | 0 và 8 (hai lần đo) | 0,6 / 7–16 ms |
| 390×844 | giảm hiệu ứng | 29,9 | 18,6 ms | 0 | 1,0 / 24 ms |
| 1366×768 | thường | 60 | 17,9–19,7 ms | 0 | 0,7–1 / 12–23 ms |
| 1366×768 | giảm hiệu ứng | 30 | 18,4 ms | 0 | 1,1 / 19 ms |

- Mã khu rừng (kể cả khung chung Piggy) khoảng 97 KB, chỉ tải khi mở. Gói offline tăng khoảng 0,09 MB (ngân sách 1–2 MB).
- Bộ nhớ JavaScript khoảng 5,3 MB, không tăng sau 8 lượt mở lại. Chưa đo bộ nhớ đồ họa.

## 6. Khác với đặc tả
- Không có tệp WebP hay sprite atlas đóng sẵn: hình được vẽ bằng mã và gộp thành atlas lúc mở màn. Bù lại dung lượng rất nhỏ.
- Địa hình là dữ liệu bản đồ viết tay, không dùng tilemap ô vuông.
- Nhạc, tiếng rừng và hiệu ứng tổng hợp bằng Web Audio, đơn giản hơn nhạc thu thật.
- Video là cảnh chương trình tự chơi, ghép khung chơi với dòng yêu cầu và lời nhắn; không phải quay nguyên màn hình (không thấy nút bấm) và **không có tiếng**.

## 7. Chưa xử lý hoặc chưa kiểm chứng
- Điện thoại thật: FPS, pin, cảm ứng nhiều ngón, tai thỏ, xoay ngang.
- Âm thanh nghe thật: cân bằng nhạc và giọng, giọng tiếng Nhật trên từng máy. Máy không có giọng Nhật thì chuyển sang hiện romaji.
- Người chơi thật: thời lượng, độ khó, có vui và muốn chơi lại không.
- Hiệu quả học: chưa có dữ liệu.

## 8. Quay lại 1.22.0
Đưa mã 1.22.0 lên lại; dữ liệu cũ không đổi, bản cũ bỏ qua sự kiện `expose` và cài đặt mới. Nên xuất dữ liệu (.json) trước khi cập nhật.
