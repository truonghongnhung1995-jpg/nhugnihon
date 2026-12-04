> **2026-12-04:** người dùng cho bỏ qua việc rà soát bằng người. Phiếu rà soát vẫn giữ để dùng khi cần; không có nội dung nào được đánh dấu đã rà.

# Báo cáo rà soát ngôn ngữ (bản 1.19.0)

**Bản 1.19.0:** phiếu rà soát tăng lên 1.752 dòng: thêm 105 nghĩa Kanji, 105 bộ thủ, 28 động từ, 17 tính từ, 6 đề viết, 300 câu mẫu của Sentence Lab (60 câu mỗi mẫu), đủ 41 bài đọc. Mẫu Sentence Lab được người làm app đọc một phần và bỏ vài tổ hợp gượng (đến Nhật bằng xe, "くる うち"); **chưa được người bản ngữ rà**. Phần dưới là kết quả kiểm tự động của 1.18.0.

## Kết luận
**Chưa có nội dung nào được người bản ngữ hoặc giáo viên tiếng Nhật rà soát.** Mục "rà soát độ chính xác": **chưa đạt**.
Đợt này là kiểm tự động và người làm app tự đọc.

## Kiểm tự động (đối chiếu JMdict, KANJIDIC2 bản tải 2026-12-04)
| Kiểm tra | Phạm vi | Kết quả |
|---|---|---|
| Cặp chữ – cách đọc có trong JMdict | 835 từ | 829 khớp. 6 không có mục riêng vì là dạng ghép hoặc dạng chia: 勉強する, 歩いて, 結婚する, 心配する, コピーする, 練習する |
| Câu ví dụ có chứa từ cần học | 835 từ | Công cụ báo vài động từ する do ví dụ dùng dạng します; đọc lại: đúng |
| Chữ Hán trong câu có cách đọc | Mọi ví dụ, bài đọc, nghe, hội thoại | Không thiếu |
| Cách đọc từng đoạn furigana giải thích được | 703 cặp khác nhau | 701 khớp; 2 còn lại hợp lệ khi đọc lại (dạng ghi 分 ふん／ぷん; âm đục ぐち trong 入り口) |
| Romaji khớp cách đọc | 835 từ | 4 chênh lệch là từ ngoại lai ghi đúng (harowin, webu, wookingu, vaiorin) |
| Đáp án nhiễu cùng nghĩa | Trắc nghiệm từ vựng | Đã sửa lỗi, có kiểm thử |
| Đối chiếu danh sách N5 cộng đồng (700 dòng, J. Waller CC BY, bản chuyển đổi gián tiếp) | | 692 dòng có trong app (khớp theo chữ **hoặc** cách đọc, nên từ đồng âm có thể được tính). 8 dòng còn lại: biến thể じゃ, そうして, ゆっくりと, ラジオカセット; より và ほう đã dạy ở phần ngữ pháp |

Danh sách cộng đồng **không phải** danh sách chính thức: JLPT không công bố danh sách từ, Kanji, ngữ pháp theo cấp.

## Cấp độ từ vựng
N5: 766. N4: 7 (giữ nhãn, không mở rộng N4). Khác: 62 (phần lớn là từ dùng để học bảng chữ, gồm từ ngoại lai); giữ nguyên, không tính vào độ phủ N5.

## Cần chuyên gia tiếng Nhật
Phiếu `PHIEU-RA-SOAT-CHUYEN-GIA.csv`: 1.188 dòng, mỗi dòng có mã, **phiên bản nội dung**, tiếng Nhật, tiếng Việt, cột kết quả, góp ý, người rà, ngày. Cột `uu_tien`:
1. Câu thi thử (100 câu dạng mới, 50 câu điền từ): mỗi câu chỉ được có một đáp án đúng.
2. Ngữ pháp (66 mẫu: giải thích, ví dụ, câu hỏi).
3. Từ vựng bổ sung (421 từ). 4. Từ vựng gốc.
5. Bài đọc. 6. Hội thoại. 7. Bài nghe.

Điểm nên hỏi thêm: câu ghép ★ có trật tự khác cũng đúng không; câu "nói cách khác" và "đáp nhanh" có đáp án nhiễu nào chấp nhận được không; việc xếp 414 từ vào chủ đề.

Quy tắc: kết quả rà chỉ áp dụng cho đúng phiên bản ghi trên dòng. Sửa nội dung thì phiên bản tăng và mục đó cần rà lại.

Chưa được rà và không có trong phiếu: nghĩa Kanji, tên bộ thủ tiếng Việt, bảng chia động từ, tính từ, đề viết (xem `MA-TRAN-N5.csv`).
