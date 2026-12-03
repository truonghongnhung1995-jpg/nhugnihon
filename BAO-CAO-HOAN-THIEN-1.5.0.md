# Báo cáo hoàn thiện – bản 1.5.0

Ngày 2026-12-03. Thử trên Windows, trình duyệt Chromium trong ứng dụng Claude. **Đã đẩy lên GitHub.** Trên link thật: trang đang giữ bản cũ nâng lên 1.5.0 được (chưa có dữ liệu học), kiểm tra dữ liệu 0 lỗi, service worker thật trả đúng từng đoạn (206) và lưu tệp âm thanh đã nghe.

## Tóm tắt

| Yêu cầu | Trạng thái |
|---|---|
| I. Ba hạn chế của trò chơi và bài luyện | Xong, đã thử |
| II. Native Audio | **Một phần:** 283 tệp người bản xứ cho từ vựng và từ ví dụ Kanji. Chưa có Kana đơn, câu ví dụ, hội thoại |
| III. Kiểm chứng dữ liệu | Đã đối chiếu cấp độ, cách đọc với JMdict và KANJIDIC2. Chưa được người bản ngữ rà |

## I. Trò chơi và bài luyện

- **Xếp chữ, Điền từ:** từ được hỏi chỉ gồm chữ đã học; từ bổ sung (khi bài quá ít từ) cũng vậy. Mới học あいうえお: 6 từ xếp chữ (あう, いい, いう, うえ, いいえ, おおい). Khi chỉ có 0–1 từ, app báo và gợi ý học thêm (Katakana lúc mới học thường rơi vào trường hợp này).
- **Điền từ:** phần còn lại của câu vẫn có thể có chữ chưa học. Chế độ Người mới hiện thêm romaji (che từ cần điền); Thử thách không hiện.
- **Cách đọc thay thế (Thử thách Kanji):** 何, 四 (thêm よ), 七, 九, 十 (thêm とお), 日本, 日本人 (にっぽんじん), 今日 (こんにち), 毎年 (まいねん). Chưa rà hết mọi từ ví dụ.
- **Bài luyện Kanji (mục Luyện tập):** đáp án chỉ là nghĩa tiếng Việt; âm Hán Việt ghi riêng trong lời giải như mẹo nhớ. Áp dụng cho câu hỏi nghĩa, chọn chữ, viết chữ và thẻ ghi nhớ.

## II. Native Audio

**Nguồn:** Kanji alive (github.com/kanjialive/kanji-data-media), giấy phép CC BY 4.0, người Nhật bản ngữ đọc. Tệp được đổi tên, âm thanh giữ nguyên. Ghi nguồn tại Hồ sơ → Âm thanh và Giới thiệu.

**Độ phủ** (chỉ lấy khi trùng cả chữ viết lẫn cách đọc):

| Nội dung | Có giọng người bản xứ |
|---|---|
| Từ vựng | 229 / 414 (riêng N5: 168 / 241) |
| Từ ví dụ của Kanji | 200 / 259 |
| Kana đơn | 0 |
| Câu ví dụ, hội thoại | 0 |

Phần còn lại vẫn là **giọng máy** và được ghi rõ. 283 tệp, khoảng 3 MB. Cách đọc chỉ có 1 âm hoặc dễ lẫn giữa nhiều cách viết thì không gán.

**Chức năng:** sau mỗi lần phát có thẻ ghi "Người bản xứ thu âm · Kanji alive (CC BY 4.0)" hoặc "Giọng máy (không phải người bản xứ)", kèm nút Nghe lại; nút tải toàn bộ âm thanh để nghe offline và nút xóa; bộ nhớ âm thanh giữ qua các lần cập nhật.

**Cách kiểm việc ghép tệp với từ:** cả 1 235 chữ trong bảng của nguồn đều có số tệp bằng số từ ví dụ; trên 10 132 tệp, dung lượng tệp tương quan với độ dài cách đọc 0,85 khi ghép đúng thứ tự, gần 0 khi xáo trộn. **Mình không nghe được âm thanh**, nên bạn hãy nghe thử vài từ để xác nhận.

**Công cụ nhập lại:** `tools/import-audio.ps1`.

Khi máy chưa có giọng Nhật, từ có tệp thu âm vẫn phát được, nhưng các trò nghe vẫn yêu cầu cài giọng đọc.

## III. Kiểm chứng dữ liệu

Nguồn: JMdict (bản từ thông dụng) và KANJIDIC2 của EDRDG, CC BY-SA 4.0, qua jmdict-simplified 3.6.2+20261201004531. Chỉ dùng để đối chiếu; app chỉ giữ cấp độ cũ của 26 chữ.

| Việc | Kết quả |
|---|---|
| Âm On, Kun của 105 Kanji | Tất cả đều có trong KANJIDIC2 (app không liệt kê hết mọi âm) |
| Cách đọc từ vựng | 404 mục khớp, 10 mục không có trong bản từ thông dụng |
| Cách đọc từ ví dụ Kanji | 105 mục khớp, 13 mục không khớp trực tiếp |
| Nghĩa | Mình đọc so nghĩa tiếng Việt với nghĩa tiếng Anh của các mục khớp, không thấy chỗ sai rõ ràng |
| Kana khớp romaji | 941 cặp; chỗ lệch do bộ đổi romaji dùng để kiểm, và một câu L0-02 thiếu furigana |

(Số mục trùng nhau giữa từ vựng và ví dụ Kanji chỉ đếm một lần.)

**Chưa đối chiếu được** (không có trong bản từ thông dụng, chưa phải là sai): ぬいぐるみ, 伯母さん・叔母さん, ウォーキング, ベトナム, ベトナム人, 勉強する, 歩いて, 結婚する, 心配する, 後で; 山本, 田中, 山田 (họ người); 六百, 八百, 百円, 一万円, 三時半, 何曜日, 何語, 一つ目. Riêng 五分 từ điển ghi ごぶ (một nửa, 5%); cách đọc ごふん trong app là "năm phút" (số đếm phút).

**Cấp độ 26 Kanji** (thang JLPT cũ trước 2010, không phải N5 hiện nay): 24 chữ thuộc cấp 4; **曜 và 田 thuộc cấp 3**. Cả 26 vẫn giữ dấu "cần kiểm chứng", trang chi tiết có dòng tham khảo. 79 chữ không đánh dấu đều thuộc cấp 4 cũ.

> Đính chính: báo cáo trước ghi 耳 cấp 3 và 分 không có cấp (tra qua kanjiapi.dev bằng công cụ đọc web). Tệp KANJIDIC2 gốc cho cả hai là cấp 4. Số liệu trên đây lấy từ tệp gốc.

**りんご, ゼロ:** từ điển có mục từ, không cho căn cứ cấp N5. Giữ "Chưa xác định cấp độ".

## Kiểm thử

| Việc | Kết quả |
|---|---|
| Kiểm tra dữ liệu | 0 lỗi, 14 cảnh báo cấp độ |
| Sinh 1 260 câu hỏi nghĩa / chọn chữ Kanji | Không trùng phương án, không còn dạng "HÁN VIỆT – nghĩa" |
| Sinh bài luyện cho mọi bài học; mở 26 trang | Không lỗi |
| Xếp chữ, Điền từ | Đúng phạm vi chữ đã học |
| 283 tệp âm thanh | Tệp nào cũng giải mã được (0,5–1,4 giây) |
| Phát, nghe lại, nhãn nguồn | Đạt với tệp thật; nhãn giọng máy thử bằng giọng giả lập |
| Tải offline | Lưu đủ 283/283 |
| Trả từng đoạn (Range) cho Safari | Đúng 206/416 khi chạy thử hàm trong trang, **chưa chạy trong service worker thật** |
| Màn hình 375 px | Không tràn ngang |

## Chưa kiểm được

Nghe bằng tai; Android, iPhone/Safari; giọng máy và micro thật; mất mạng thật; nâng cấp từ 1.4.2 trên máy đang có dữ liệu.
