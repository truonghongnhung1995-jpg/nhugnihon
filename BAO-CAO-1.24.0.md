# Báo cáo bản 1.24.0: nâng cấp Hiragana Forest (2026-12-05)

**Trạng thái: đã đẩy lên link ngày 2026-12-05, CHƯA nghiệm thu.** Trên link: `tools/test.html` 105/105 (Edge không giao diện); trong trình duyệt của app Claude (hồ sơ mới) khu rừng mở và vào chơi được, tải đủ 202 tệp offline, không ghi nhận lỗi trang. Nâng cấp giữ dữ liệu chỉ thử trên máy chủ tại máy, chưa thử lại trên link. Mọi lượt chơi dưới đây do chương trình tự điều khiển; chưa có người chơi, chưa thử điện thoại thật. Chỉ làm Hiragana Forest.

## 1. Đã nâng cấp
- **Công tắc bí mật (2):** một cái hiện đường lá súng qua sông, một cái dựng dây leo lên hốc cây. Có nét mờ và đốm sáng dẫn đường, hoạt ảnh và âm thanh.
- **Đường nhánh:** biển chỉ đường; đường dễ và đường trên cao nhiều đồ hơn. Không bắt buộc đi đường khó.
- **Bất ngờ:** bướm vàng bay trước, đậu đợi, dẫn tới món đặc biệt; pha lê ở chỗ khác nhau; thời tiết đổi (nắng, cánh hoa, mưa và cầu vồng, đom đóm). Không đếm giờ.
- **Bộ sưu tập 15 món:** 5 mảnh ký ức, 6 cuộn giấy (từ lấy trong kho từ sẵn có), 4 vật phẩm; có trang theo dõi.
- **Thỏ Momo, sóc Kuri; 6 nhiệm vụ phụ,** mỗi lượt một nhiệm vụ, không lặp lượt trước: cà rốt, đưa thư, khám phá thác, tìm ký hiệu, đọc biển từ (cần đã học từ 3 từ), hiểu lời nhờ 「〜を ください。」 (cần đã học từ 3 món).
- **Sao:** thắp cầu, tìm kho báu, xong nhiệm vụ phụ. Trả lời sai không trừ sao, không trừ xu.
- **Đồ họa:** Mochi thêm balô, khăn quàng, hoạt ảnh mở rương; cổ thụ, dây leo, cỏ lay, tàn tích, mép vực có đá và rễ, bệ gỗ có vân, bệ đá rêu; vòng sáng và hoa nở khi cầu liền.
- **Âm thanh:** bước chân, tiếng nước và mưa, pha lê, nhặt đồ, công tắc, bí mật, trò chuyện, xong nhiệm vụ, mở rương. Bia đá ghi rõ đang nghe giọng máy hay bản thu.

## 2. Học tập: Adaptive Engine và Learning Evidence
Dùng lại JP.GC (ưu tiên), Memory Lab, SRS; không có kho đánh giá riêng.

| Bậc | Khi nào | Cách hỏi | Ghi gì |
|---|---|---|---|
| 1 làm quen | chữ mới | thấy chữ mẫu, romaji, nghe | sự kiện `match`, không tính là nhận ra |
| 2 nhận diện | đã làm quen / đã vững | romaji, hoặc chỉ nghe | `answer` kỹ năng recog hoặc listen |
| 3 tự nhớ | đã vững | ở cầu: gõ cách đọc bằng chữ Latinh | `answer` recall |
| 4 đọc từ | đã học từ 3 từ | tìm biển ghi đúng từ | `answer` theo nghĩa |
| 5 vận dụng | đã học từ 3 món | hiểu lời nhờ, lấy đúng món | `answer`, nghe nếu chỉ phát âm |

- Chọn chữ: đến hạn, hay sai, từng bị nhầm, rồi tới phần còn lại; đổi giữa các lượt.
- Chọn sai: thêm romaji, rồi chữ mẫu; hai lượt gần nhất sai thì lần sau hỏi dễ hơn.
- Mỗi yêu cầu: lần chọn đầu có mã sự kiện cố định; bản tóm tắt `trace` ghi số lần thử, các lựa chọn, mức hỗ trợ, loại câu; kèm mã nội dung và mã phiên.
- Chỉ ghi phần nghe khi âm đã bắt đầu phát và không hiện chữ mẫu. Không phát được thì chuyển romaji, không ghi sai.
- Nhặt đồ, chạy nhảy không tạo bằng chứng. Cuộn giấy chỉ là tiếp xúc.

## 3. Ví xu Piggy chung
Số dư cũ giữ nguyên làm gốc; giao dịch mới là sự kiện `coin` mã cố định nên tải lại, gộp dữ liệu không cộng hai lần. Café và rừng dùng chung. Hạn chế: quay về 1.23.0 sẽ chỉ thấy số dư gốc; hai máy đã có số dư gốc khác nhau trước nâng cấp thì mỗi máy giữ gốc của mình.

## 4. Kiểm thử
- `tools/test.html` (Edge không giao diện): **105/105**, chạy lại sau chỉnh cuối.
- Chơi tự động trọn lượt: 6 nhiệm vụ × 3 cấu hình bệ, thêm các mức thư giãn và thử thách: đủ đá, cầu, rương, công tắc, đồ ẩn, 3 sao. Trong lúc làm có lỗi của trình chơi tự động ở đường trên cao, đã sửa và chạy lại các ca lỗi.
- Một lượt trên khung 390×844 qua giao diện: 3 sao, không lỗi trang.
- Nâng cấp **1.23.0 → 1.24.0** rồi tắt máy chủ: giữ dữ liệu mẫu; ví 25 xu → 93 sau một lượt; tải lại vẫn 93, 4 món sưu tập, không sự kiện trùng; chơi dở rồi chơi tiếp được; gói offline 202/202 tệp.

## 5. Dung lượng, tốc độ, bộ nhớ
- Mã rừng và phần dùng chung: khoảng 132 KB, chỉ tải khi mở. Gói offline 1,61 → 1,67 MB (tăng khoảng 0,06 MB, trong ngân sách).
- Không có tệp ảnh: hình vẽ lúc mở (khoảng 0,1 giây trên máy này), chiếm khoảng 16–17 MB bộ nhớ điểm ảnh.
- Bộ nhớ JavaScript: 5,3 → 5,6 MB sau 10 lượt mở lại; tăng nhẹ rồi đi ngang, chưa kiểm với số lượt lớn hơn.

**Tốc độ, khung 390×844 trên máy Windows này (không phải điện thoại).** Đi qua lại ở 10 điểm trên bản đồ, cắm sạc, bật tăng tốc đồ họa:

| Bản | Khung hình/giây | 95% khung dưới | Khung trên 50 ms | Độ phân giải khung vẽ |
|---|---|---|---|---|
| 1.23.0 | 59,7 và 59,8 | khoảng 18 ms | 1 và 3 | 716×1360, không hạ |
| 1.24.0 | 59,7 (một lần đo hợp lệ) | 17,7 ms | 2 | 716×1276, không hạ |

- Khi không có tăng tốc đồ họa (vẽ bằng CPU): chạy ổn định hai bản ngang nhau (khoảng 13 ms mỗi khung), nhưng khoảng 8 giây đầu bản mới nặng hơn (khoảng 25 so với 19 ms), có thể hạ độ nét. Đã sửa để chỉ hạ khi chậm kéo dài sau 10 giây đầu. Đo kiểu này dao động nhiều giữa các lần (47–57 khung/giây).
- Sạc của máy ngắt quãng và pin yếu trong lúc đo; hễ chạy pin thì mọi trang bị giới hạn khoảng 30 khung/giây. Vì vậy **chưa có số đo hợp lệ cho cả lượt chơi trọn, chế độ mưa, chế độ giảm hiệu ứng và khung máy tính khi bật tăng tốc.** Chế độ giảm hiệu ứng giữ được khoảng 30 khung/giây trong các lần đo bằng CPU khi cắm sạc.

## 6. Còn tồn tại, chưa kiểm chứng
- Điện thoại thật: FPS, cảm ứng nhiều ngón, bàn phím ảo khi gõ cách đọc, âm thanh, giọng Nhật.
- Người chơi thật: thời lượng, độ khó, có vui, học có hiệu quả không.
- Bệ di chuyển vẫn lướt phía trên đường lá súng (rơi khỏi bệ thì có lá đỡ).
- Hình vẽ bằng mã, đơn giản hơn ảnh concept; không có WebP hay tilemap.
- Nội dung tiếng Nhật chưa được người bản ngữ rà (giữ nhãn trong app).
- Video là cảnh máy tự chơi, ghép khung chơi với dòng yêu cầu, nhiệm vụ và lời nhắn; không thấy nút bấm, **không có tiếng**.

## 7. Quay lại 1.23.0
Đưa mã cũ lên; dữ liệu học không đổi, bản cũ bỏ qua sự kiện mới. Nên xuất dữ liệu (.json) trước khi cập nhật.
