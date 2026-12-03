# Báo cáo hoàn thiện – bản 1.5.0

Ngày 2026-12-03. Thử trên Windows, trình duyệt Chromium trong ứng dụng Claude, giọng đọc giả lập. **Chưa đẩy lên GitHub.**

## Tóm tắt

| Yêu cầu | Trạng thái |
|---|---|
| I. Ba hạn chế của trò chơi và bài luyện | Xong, đã thử |
| II. Native Audio | **Chưa xong:** đã có khung phát, nhãn nguồn, tải offline; **chưa có tệp thu âm nào** |
| III. Kiểm chứng dữ liệu | **Một phần:** đã đối chiếu cấp độ 26 Kanji và 2 từ; chưa rà toàn bộ cách đọc, nghĩa với từ điển |

## I. Trò chơi và bài luyện

- **Xếp chữ, Điền từ:** từ được hỏi chỉ gồm chữ đã học; từ bổ sung (khi bài quá ít từ) cũng vậy. Mới học あいうえお: 6 từ xếp chữ (あう, いい, いう, うえ, いいえ, おおい). Khi chỉ có 0–1 từ, app báo và gợi ý học thêm (Katakana lúc mới học thường rơi vào trường hợp này).
- **Điền từ:** phần còn lại của câu vẫn có thể có chữ chưa học. Chế độ Người mới hiện thêm romaji (che từ cần điền); Thử thách không hiện.
- **Cách đọc thay thế (Thử thách Kanji):** 何, 四 (thêm よ), 七, 九, 十 (thêm とお), 日本, 日本人 (にっぽんじん), 今日 (こんにち), 毎年 (まいねん). Phần thêm mới đối chiếu Jisho; 十=とお lấy từ âm Kun trong dữ liệu app; 九 và 日本 giữ như bản trước (lần này Jisho từ chối do giới hạn truy cập). Chưa rà hết mọi từ ví dụ.
- **Bài luyện Kanji (mục Luyện tập):** đáp án chỉ là nghĩa tiếng Việt; âm Hán Việt ghi riêng trong lời giải như mẹo nhớ. Áp dụng cho câu hỏi nghĩa, chọn chữ, viết chữ và thẻ ghi nhớ.

## II. Native Audio

Đã làm:
- Sau mỗi lần phát có thẻ nhỏ ghi rõ **"Giọng máy (không phải người bản xứ)"** hoặc **"Người bản xứ thu âm · nguồn (giấy phép)"**, kèm nút **Nghe lại**.
- Tệp thu âm lỗi thì chuyển sang giọng máy và nói rõ.
- Hồ sơ → Âm thanh: danh sách nguồn, giấy phép; nút tải để nghe offline và xóa. Bộ nhớ âm thanh giữ qua các lần cập nhật app.
- Chạy kiểm tra dữ liệu báo lỗi nếu tệp thu âm thiếu nguồn hoặc giấy phép.

Chưa làm: **chưa tải tệp nào**, nên hiện toàn bộ âm thanh vẫn là giọng máy.

Nguồn tìm được: **Kanji alive** (github.com/kanjialive/kanji-data-media), CC BY 4.0, người bản ngữ đọc từ ghép. Tải: `audio-mp3.zip` 130 417 315 byte (khoảng 124 MB) và `ka_data.csv` 765 727 byte. Chỉ chép vào app những từ khớp; **chưa biết khớp bao nhiêu từ**, cần tải mới đếm được. Nguồn này không có âm Kana đơn, câu ví dụ hay hội thoại; chưa tìm được gói phù hợp cho các phần đó (Tatoeba và Wikimedia Commons cấp phép theo từng tệp, cần xét riêng).

## III. Kiểm chứng dữ liệu

- **26 Kanji:** đối chiếu trường cấp độ của KANJIDIC2 (tra qua kanjiapi.dev bằng công cụ đọc web). Đây là thang **JLPT cũ trước 2010**, không phải N5 hiện nay. 24 chữ thuộc cấp 4 cũ; 耳 cấp 3 cũ; 分 không ghi cấp. **Cả 26 vẫn giữ dấu "cần kiểm chứng"**, trang chi tiết có thêm dòng tham khảo.
- **りんご, ゼロ:** Jisho không gắn cấp độ. Đổi từ "N5?" thành "Chưa xác định cấp độ".
- **Kana khớp romaji:** so 941 cặp (từ, câu ví dụ, mẫu ngữ pháp, bài học). 29 chỗ lệch: 28 do bộ đổi romaji dùng để kiểm không xử lý âm ngoại lai (ファ, ディ, シェ…), 1 do câu ở bài L0-02 có chữ Kanji không kèm furigana. Phép so này chỉ phát hiện kana và romaji mâu thuẫn, **không chứng minh từ, nghĩa là đúng**.
- **Chưa làm:** rà cách đọc và nghĩa toàn bộ N5 với JMdict, KANJIDIC2 (`jmdict-eng-common` 1 457 555 byte, `kanjidic2-en` khoảng 1,25 MB, giấy phép CC BY-SA 4.0, chỉ dùng để đối chiếu). Hội thoại và ví dụ chưa được người bản ngữ rà.

## Kiểm thử

| Việc | Kết quả |
|---|---|
| Kiểm tra dữ liệu | 0 lỗi, 14 cảnh báo cấp độ |
| Sinh 1 260 câu hỏi nghĩa / chọn chữ Kanji | Không trùng phương án, không còn dạng "HÁN VIỆT – nghĩa" |
| Sinh bài luyện cho mọi bài học; mở 26 trang | Không lỗi |
| Xếp chữ, Điền từ với người mới và người học xong Hiragana | Đúng phạm vi; romaji hỗ trợ hiện đúng chỗ |
| Nhãn giọng máy / người bản xứ, nghe lại, đóng, tệp hỏng | Đạt, **bằng giọng giả lập và tệp im lặng tạo thử** |
| Tải và xóa âm thanh offline | Đạt với tệp thử |
| Trả từng đoạn (Range) cho Safari | Hàm trả đúng 206/416, **chạy thử trong trang, chưa chạy trong service worker thật** |
| Màn hình 375 px | Không tràn ngang; đã chuyển thẻ âm thanh lên đầu vì che nút "Câu tiếp" |

## Chưa kiểm được

Android, iPhone/Safari; giọng đọc, micro và tệp thu âm thật; mất mạng thật; nâng cấp từ 1.4.2 trên máy đang có dữ liệu.
