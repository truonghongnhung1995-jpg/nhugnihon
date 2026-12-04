# Changelog

## 1.18.0 (2026-12-04, nhánh `n5-master`, chưa đẩy)
Đợt "hoàn thiện chất lượng và chuẩn bị nghiệm thu N5". Gồm cả bản 1.17.1.

### Thêm
- 15 chủ đề từ vựng (`#topic`): mọi từ chưa thuộc bài học (414 từ, gồm 7 từ mới) được xếp vào một chủ đề, mỗi chủ đề nối với một bài nên học trước, kèm Kanji, ngữ pháp, hội thoại liên quan. Bài học có thêm mục "Từ mở rộng theo chủ đề" (không bắt buộc, không đổi yêu cầu hoàn thành).
- 7 từ N5 còn thiếu (`n5x-415` đến `n5x-421`): おじいさん, おじさん, する, なる, コピーする, 練習する, ラジカセ. Tổng 835 từ.
- Thi thử: thêm 6 dạng câu (nói cách khác, ghép câu ★, ngữ pháp trong đoạn văn, tìm thông tin, nói trong tình huống, đáp nhanh), 100 câu soạn mới. Không thêm bộ đề.
- Phiên bản từng mục nội dung (`data/content-versions.js`); phiếu rà soát cho chuyên gia (`PHIEU-RA-SOAT-CHUYEN-GIA.csv`); công cụ xuất nội dung (`tools/export.html`).
- Chính sách bảo mật nội dung (Content-Security-Policy) trong `index.html`.

### Sửa
- Trắc nghiệm từ vựng có thể đưa từ cùng nghĩa làm đáp án nhiễu (ví dụ 大きい và 大きな): nay loại mọi từ dùng chung một nghĩa; câu đọc, viết Kanji loại từ cùng chữ hoặc cùng cách đọc. Trò chơi gõ từ nhận cả từ đồng nghĩa.
- Dịch Việt–Nhật nhận thêm: trộn chữ Hán và kana từng từ, ありません = ないです, ぼくは, あんまり, romaji "wo".
- Nút "Để sau" ở thanh cập nhật dùng mã chèn thẳng (bị CSP chặn): chuyển sang `js/app.js`.
- 1.17.1: khối bị dạt trái trên màn hình rộng.

### Dữ liệu
Không đổi mã, nội dung 828 từ đã có; không đổi cấu trúc dữ liệu học, không đổi IndexedDB, tệp sao lưu vẫn `schema: 1`.
Thi thử: bài đang làm dở từ bản trước vẫn làm tiếp được (đề đã lưu cùng bài).

### Không đổi
Font, biểu tượng Kanji, thương hiệu, màu pastel, chú heo Mochi.
