# Báo cáo bản 1.26.0: Katakana Island đổi hình, camera và cách chọn chữ (2026-12-06)

**Trạng thái: đã đẩy lên link ngày 2026-12-06, CHƯA nghiệm thu.** Trên link: đảo 20/20, rừng 17/17 (phần còn lại không chạy lại); trong trình duyệt của app Claude nâng cấp 1.25.0 → 1.26.0 giữ nguyên dữ liệu mẫu, đủ 210 tệp offline, mở tiếp được lượt đảo đang dở. Mọi lượt chơi, ảnh và video đều do chương trình tự điều khiển trên máy tính (khung điện thoại 390×844 và máy tính 1366×768); chưa có người chơi, chưa thử điện thoại thật.

Chỉ sửa Katakana Island. Không đổi bản đồ, luật và hình của Hiragana Forest; không đổi phông chữ Nhật, biểu tượng thương hiệu; chưa làm Kanji Mountain.

## 1. Hình ảnh
- Vẽ lại toàn bộ cảnh đảo theo tông xanh ngọc, xanh biển, cát, kem, san hô, cam hoàng hôn: trời đổi màu theo đoạn, mặt trời, mây, đảo xa, vách đá, cọ đung đưa, thuyền buồm, hải âu, cá, rong, san hô, sóng nhiều lớp, bọt, gió, cuộn nền theo chiều sâu.
- Địa hình riêng, không tô lại bệ của rừng: bãi cát, cầu gỗ, thùng, thùng tròn, mảnh tàu đắm, bậc đá cổ, gờ hang, rạn đá, mũi đá, bè, phao. Vật đứng được có mép sáng ở mặt trên.
- Năm đoạn khác nhau: bãi biển hoàng hôn; vịnh bè; di tích (cột, vòm, bích họa, dây leo); hang thủy triều (vách đá, pha lê, vũng nước, ánh phản chiếu, bong bóng, gợn khi đổi mực nước); hải đăng (tháp lớn trên mỏm đá, tia quét, vòng sáng, pháo hoa, cầu vồng).
- Mochi giữ khuôn mặt, mặc đồ thủy thủ; thêm dáng đứng bè, chào sau khi xong nhiệm vụ, vòng đánh dấu chỗ sắp đáp khi nhảy.
- Rùa Kai, cua Kani, hải âu Sora vẽ lại, mỗi nhân vật ba khung hoạt ảnh. Rương, cần gạt, biển, chai thư, mảnh năng lượng, máy hải đăng đổi sang đồ đi biển.
- Hình vẽ bằng mã (Canvas 2D), không có tệp ảnh. Ảnh chữ Nhật vẫn nằm trên nền sáng; kiểm thử "không đồng xu hay món đồ nào che chữ" vẫn đạt.

## 2. Camera và bố cục điện thoại
- Camera đặt mặt đất ở khoảng 73% chiều cao khung, nhìn trước theo hướng đi, hạ xuống khi Mochi rơi, và quay về hải đăng khi đèn sáng.
- Thông báo chuyển lên đầu khung, ô gõ không che Mochi, nút chạm to hơn, ô câu hỏi tự thu chữ khi dài.
- Rừng không dùng các tùy chỉnh này (đã so khung, camera, hình Mochi giữa 1.25.0 và 1.26.0: giống hệt).
- **Còn lại:** ở điện thoại dọc, trời vẫn chiếm khoảng nửa khung ở bãi biển; giữa khung chơi và hàng nút còn một khoảng trống. Chưa làm bố cục ngang riêng.

## 3. Sửa học thích ứng (lỗi lặp lại カメラ)
**Nguyên nhân:** bản 1.25.0 chỉ coi một chữ là "đã biết" khi có thẻ ôn hoặc bậc học trên 0. Người chơi mới trả lời khi còn thấy chữ mẫu chỉ được ghi "làm quen", nên dưới ba chữ "đã biết" thì lượt nào cũng quay lại カ メ ラ và từ カメラ.

**Cách chọn mới** (`js/kana-path.js`):
- Chuyến đầu: カ メ ラ, カメラ.
- Từ chuyến sau: chữ đã được giới thiệu (kể cả mới làm quen) được tính. Ưu tiên chữ đến hạn, hay sai, kèm chữ dễ nhầm; chữ chưa gặp lấy đúng thứ tự giáo trình chính.
- Mỗi chuyến tối đa 2 chữ mới khi đã có ít nhất 3 chữ; còn từ 6 chữ chưa vững thì không thêm chữ mới. Người mới biết 1–2 chữ được bù cho đủ 3.
- Từ đã học và đến hạn được chọn trước; tránh 3 từ vừa chơi; từ chưa học vẫn được giới thiệu ở bích họa trước khi hỏi.
- Cách ghi bằng chứng học (Learning Evidence) không đổi.

**Phạm vi chữ:** âm đục, bán đục mở từ bài L1-21; trường âm từ L1-20; âm ghép và âm ngắt từ L1-22; âm mở rộng từ L1-23; hoặc sớm hơn nếu người học đã có thẻ ôn thuộc nhóm đó. Từ chỉ được dùng khi mọi nhóm âm trong từ đã mở (hoặc từ đã học). Mục đố chữ đơn gồm chữ cơ bản, âm đục, bán đục; âm ghép, âm ngắt, trường âm mới đi theo từ, **chưa có kiểu đố riêng cho chúng**.

**Từ vựng:** 14 từ, đều dùng mã có sẵn trong kho (thêm トイレ, ナイフ, ミルク, マスク, クラス, タイヤ). Không tạo dữ liệu mới. **バナナ, ボート chưa có trong giáo trình nên chưa dùng.**

## 4. Chiều sâu thêm trên bản đồ cũ
- Lối bí mật trên di tích: gạt cần sau dây leo thì hiện hai bệ.
- Con trai ngọc trong hang: chỉ mở khi nước rút **và** dòng nước đã bẻ sang bến cao (+8 xu).
- Kho báu chôn ở bãi biển: hiện khi đã gom đủ 3 mảnh bản đồ qua các chuyến; nhận một lần.
- Bộ sưu tập 15 → 16 món.

## 5. Âm thanh
Nhạc đảo riêng (nhịp mộc cầm, bè trầm, tiếng sóng, hải âu). Khi đang đọc tiếng Nhật, nhạc và hiệu ứng đều nhỏ lại. Chế độ giảm hiệu ứng bớt chuyển động và vẽ 30 khung/giây. **Chưa ai nghe thử trên loa thật.**

## 6. Dung lượng, tốc độ, bộ nhớ
Đo trên laptop đang cắm sạc, Edge không giao diện có tăng tốc đồ họa; chín chỗ trên bản đồ, mỗi chỗ 3 giây.

| Đo | 1.25.0 | 1.26.0 |
|---|---|---|
| Khung điện thoại, thường (khung/giây) | 58,9 | 59,5 |
| Khung điện thoại, giảm hiệu ứng | 30,0 | 30,0 |
| Khung máy tính 1366×768, thường / giảm | — | 58,5 / 29,6 |
| 95% khung hình dưới (điện thoại) | 18,6 ms | 17,6 ms |
| Mã riêng của đảo | ~88 KB | ~129 KB |
| Gói offline | ~1,76 MB, 209 tệp trên link | ~1,81 MB, 210 tệp |
| Bộ nhớ JavaScript sau 40 lượt mở lại | 5,24 MB | 5,64 MB, tăng chậm rồi gần như đứng |

Vẽ hình đảo lúc mở khoảng 25 ms; điểm ảnh của các hình đã vẽ sẵn khoảng 22 MB (chỉ đo ở 1.26.0). Tăng gói offline khoảng 45 KB, dưới giới hạn 2 MB. Con số trên laptop **không thay được** đo trên điện thoại.

## 7. Kiểm thử
- Đảo: **20/20** đạt sau chỉnh sửa cuối (3 kiểm thử mới: lộ trình chữ; điều kiện mở âm đục, trường âm, âm ngắt; lối bí mật, con trai ngọc, kho báu chôn).
- Rừng: 17/17 đạt sau khi đổi phần dùng chung (trước chỉnh bố cục cuối, chỉ đụng tệp của đảo). Phần còn lại của ứng dụng **không chạy lại** ở bản này theo yêu cầu chỉ kiểm phần mới, sửa, bị ảnh hưởng.
- Chơi trọn bằng chương trình trên cả hai khung: 3 sao, không ghi nhận lỗi trang.
- Nâng cấp 1.25.0 → 1.26.0 (máy chủ tại máy): dữ liệu mẫu và lượt chơi đảo cũ giữ nguyên (ví 95 xu, 5 món, 28 sự kiện, không trùng). Tắt máy chủ: 210/210 tệp, các màn đã dò mở được, chơi trọn đảo (3 sao), tải lại còn nguyên ví và sưu tập, không sự kiện trùng, chơi dở rồi chơi tiếp được, rừng vẫn mở.

## 8. Ảnh và video
- `thiet-ke-game/anh-1.26.0/mobile` và `desktop`: 01–02 mở khu, 03 bãi biển, 04–06 vịnh bè, 07–09 di tích, 10–11 hang thủy triều, 12–14 hải đăng, 15 kết quả, 16 sưu tập.
- `thiet-ke-game/anh-1.25.0`: ảnh bản trước để so.
- `thiet-ke-game/katakana-island-1.26.0.webm`: khoảng 107 giây, khung điện thoại, **không có tiếng**.

## 9. Chưa xong hoặc chưa kiểm chứng
- Đẹp, vui, "ra thế giới mới" hay chưa: cần bạn đánh giá. Hình vẫn là vẽ bằng mã, chưa phải tranh vẽ tay.
- Hang: có một trụ đá cao trông hơi giống bia; ở khung máy tính hang còn khá sáng.
- Thời lượng: chương trình chơi theo đường ngắn khoảng 1,5–2 phút, có thể dưới mục tiêu 5–8 phút; cần người chơi thử.
- Điện thoại thật, cảm ứng nhiều ngón, bàn phím ảo, xoay ngang, âm thanh và giọng Nhật.
- Hiệu quả học và tỷ lệ chữ mới/ôn qua nhiều ngày thật.
- バナナ, ボート; kiểu đố riêng cho âm ghép, âm ngắt, trường âm.
- Nội dung tiếng Nhật chưa được người bản ngữ rà (giữ nhãn trong app).

## 10. Quay lại 1.25.0
Đưa mã cũ lên; dữ liệu học không đổi. Nên xuất dữ liệu (.json) trước khi cập nhật.
