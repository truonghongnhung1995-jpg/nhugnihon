# Báo cáo rà soát ngôn ngữ (bản 1.17.0)

## Kết luận
**Chưa có nội dung nào được người bản ngữ hoặc giáo viên tiếng Nhật rà soát.** Mục “rà soát độ chính xác” của đặc tả: **chưa đạt**.

## Những gì đã kiểm (tự động hoặc người làm app tự đọc)
| Kiểm tra | Phạm vi | Kết quả |
|---|---|---|
| Cặp chữ – cách đọc khớp JMdict | 326 từ lấy từ danh sách N5 (trừ 明るい, sửa lỗi ghi của danh sách) | Khớp |
| Cách đọc có trong JMdict | 88 từ bổ sung đợt 5 | Khớp theo cách đọc (từ có tiền tố お kiểm theo cách đọc) |
| Đối chiếu bản 1.5.0 | 414 từ gốc, Kanji | Còn mục không khớp, xem `BAO-CAO-HOAN-THIEN-1.5.0.md` |
| Mọi chữ Hán trong bài đọc, nghe, hội thoại, ví dụ từ mới có cách đọc | Tự động | Đạt |
| Mỗi câu hỏi đủ lựa chọn khác nhau, có dẫn chứng trong bài | Tự động | Đạt |
| Đọc lại danh sách cặp furigana của nội dung mới | 511 cặp, người làm app đọc | Không thấy cặp sai; đây không phải rà bản ngữ |

## Những gì máy không kiểm được
Độ tự nhiên của câu, nghĩa tiếng Việt, mức độ phù hợp N5, độ khó câu thi, đáp án nhiễu có vô tình đúng, giải thích ngữ pháp, tên bộ thủ tiếng Việt.

## Cần rà theo thứ tự ưu tiên
1. `data/exam-n5.js` (50 câu điền từ trong đề thi: mỗi câu chỉ được có một đáp án đúng).
2. `data/grammar-extra.js` (15 mẫu mới và 11 mục phân biệt).
3. `data/skills-n5.js`, `data/skills-n5b.js` (bài đọc, hội thoại).
4. `data/practice-n5.js`, `data/listening-n5b.js` (bài nghe, chia từ, đề viết).
5. `data/vocab-extra-*.js` (414 từ mới).
6. `data/kanji-radicals.js`, dữ liệu gốc.

`MA-TRAN-N5.csv` liệt kê từng mục kèm trạng thái để người rà đánh dấu.
