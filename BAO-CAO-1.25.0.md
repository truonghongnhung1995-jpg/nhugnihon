# Báo cáo bản 1.25.0: Katakana Island (2026-12-05)

**Trạng thái: đã đẩy lên link ngày 2026-12-05, CHƯA nghiệm thu.** Trên link: `tools/test.html` đảo 17/17, rừng 17/17, phần còn lại 88/88 (Edge không giao diện, chạy ba đợt, sau mọi chỉnh sửa); trong trình duyệt của app Claude nâng cấp 1.24.0 → 1.25.0 giữ nguyên dữ liệu mẫu, đủ 209 tệp offline, đảo vào chơi được, không ghi nhận lỗi trang. Mọi lượt chơi do chương trình tự điều khiển; chưa có người chơi, chưa thử điện thoại thật. Theo yêu cầu, đợt này bỏ phần ảnh, video và ZIP bàn giao.

Chỉ làm Katakana Island. Chưa làm Kanji Mountain hay khu tiếp theo.

## 1. Có trong đảo
- Một bản đồ liền, năm đoạn: Sunset Beach, Floating Bay, Ancient Ruins, Hidden Tide Cave (tùy chọn), Star Lighthouse.
- Bè trôi theo dòng, bệ dập dềnh, bè đổi bến bằng cần đổi dòng nước (đường cao có thêm đồ).
- Hang thủy triều: tự đổi mực nước; nước lên thì tới được rương, nước rút thì hiện lối thấp. Không đếm giờ.
- Ba mảnh năng lượng: ở vịnh (nghe, nhận chữ); cổng di tích (theo âm, ghép Hiragana với Katakana, hoặc chữ dễ nhầm), giải đúng thì cổng mở; cơ quan chữ (ghép từ, chữ còn thiếu, biển chỉ dẫn).
- Hải đăng: đặt năng lượng, ba nấc đèn theo trình độ (chữ vững thì tự gõ cách đọc), ánh sáng quét, trời đổi màu, NPC ăn mừng.
- Rùa Kai, cua Kani, hải âu Sora; sáu mẫu nhiệm vụ, người mới một, người đã học hai.
- Bộ sưu tập 15 món, hải âu vàng dẫn đường, bốn kiểu thời tiết, thỉnh thoảng cá heo.
- Ba sao: hải đăng, kho báu trong hang, nhiệm vụ phụ (ít nhất một). Trả lời sai không trừ sao, xu.

## 2. Dùng lại và làm mới
**Dùng lại:** điều khiển nhân vật và vật lý (`platformer.js`), nhiệm vụ và sưu tập (`quest.js`), học thích ứng và bằng chứng (`learn.js`), ví xu, hiệu ứng, âm thanh (thêm chủ đề biển), Mochi và vài hình chung, lưu dở.
**Tách ra để dùng chung:** `area.js` (cách hỏi, ghi, thưởng), `area-view.js` (khung màn chơi, nút chạm, tạm dừng, kết quả, sưu tập). Rừng chữ cái nay chạy trên hai phần này, bản đồ và luật không đổi.
**Mới:** `water.js` (bè, thủy triều), `island.js`, `island-art.js`, `island-view.js`, `data/island.js`.

## 3. Học tập
- Người mới: カ メ ラ và từ カメラ. Người đã học: ưu tiên chữ đến hạn, hay sai, kèm chữ dễ nhầm với nó (シツ, ソン, クケ, ワウフ, アマ, スヌ); khoảng 30% lượt thêm một chữ mới.
- Từ vựng lấy đúng mã trong kho: カメラ, ドア, バス, ラジオ, テレビ, ホテル, タクシー, コーヒー. **バナナ và ボート chưa có trong kho từ nên chưa dùng làm từ học**; muốn dùng cần thêm vào giáo trình.
- Từ chưa học được giới thiệu ở bích họa trước; giải lúc còn thấy đáp án chỉ ghi "làm quen".
- Ghi lần chọn đầu, số lần thử, mức hỗ trợ; nghe chỉ ghi khi âm phát được; tự nhớ chỉ khi tự gõ.
- Chưa mở âm đục, âm ghép, âm ngắt, trường âm thành mục tiêu riêng (chữ trong đố chỉ lấy hàng cơ bản).
- Tỷ lệ 60/30/10 là cách xếp ưu tiên, chưa đo được tỷ lệ thực tế.

## 4. Kiểm thử
- Tổng 122 kiểm thử, chạy thành ba đợt: đảo **17/17**, rừng **17/17**, phần còn lại **88/88** (trước hai chỉnh bố cục cuối: dòng gợi ý từ dài, vị trí một cờ lưu, vách hang).
- Chơi tự động trọn lượt: 6 nhiệm vụ × 3 mức điều khiển: đủ ba mảnh, rương, đồ ẩn, 3 sao.
- Kiểm riêng: từ mọi bệ trong hang ở hai mực nước đều đi tiếp được; sang bờ bên kia vẫn quay lại bãi biển được; không đồng xu hay món đồ nào che chữ.
- Lỗi tìm được và đã sửa: người mới hoàn toàn bấm "Ra đảo" không vào được; không quay lại vịnh được khi bè ở bến cao.

## 5. Dung lượng, tốc độ, bộ nhớ
- Mã riêng của đảo (kể cả bè, thủy triều) khoảng 88 KB; cùng phần dùng chung khoảng 191 KB. Chỉ tải khi mở. Gói offline 1,67 → 1,77 MB (tăng khoảng 0,1 MB, dưới mục tiêu 2 MB). Không có tệp ảnh; vẽ hình lúc mở khoảng 0,1 giây.
- Bộ nhớ JavaScript: 5,1 → 5,6 MB sau 8 lượt mở lại; tăng chậm dần, chưa kiểm với số lượt lớn hơn.
- **FPS: chưa đo được con số hợp lệ**, vì máy đang chạy pin (khoảng 19%) nên bị hạn chế. So chi phí vẽ một khung trong cùng điều kiện đó (vẽ bằng CPU, khung 390×844): đảo 45 ms, rừng 49 ms ở giữa; tức đảo không nặng hơn rừng. Rừng từng đạt 59,7 khung/giây khi cắm sạc và bật tăng tốc đồ họa (bản 1.24.0, trước khi chuyển sang khung chung).

## 5b. Nâng cấp và offline
Từ 1.24.0 lên 1.25.0 trên máy chủ tại máy rồi tắt máy chủ: giữ dữ liệu mẫu; 209/209 tệp; chơi trọn đảo khi mất mạng (3 sao); tải lại còn ví 91 xu, 5 món sưu tập, không sự kiện trùng; chơi dở rồi chơi tiếp được; rừng vẫn mở. Lượt thử dài có báo Piggy Adventure và Kana Bubble không chạy; thử lại riêng khi mất mạng với thời gian chờ dài hơn thì cả hai chạy, nên đó là do máy chậm.

## 6. Chưa xong hoặc chưa kiểm chứng
- Thời lượng 5–8 phút: chương trình tự chơi theo đường ngắn mất khoảng 1–2 phút; **bản đồ có thể ngắn hơn mục tiêu**, cần người chơi thử.
- Điện thoại thật, cảm ứng nhiều ngón, bàn phím ảo khi gõ, âm thanh và giọng Nhật.
- Có vui, có đẹp, học có hiệu quả: chưa có người đánh giá.
- Nội dung tiếng Nhật chưa được người bản ngữ rà (giữ nhãn trong app).
- Ảnh, video, ZIP: bỏ theo yêu cầu.

## 7. Quay lại 1.24.0
Đưa mã cũ lên; dữ liệu học không đổi. Nên xuất dữ liệu (.json) trước khi cập nhật.
