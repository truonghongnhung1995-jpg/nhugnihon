# Báo cáo khắc phục trò chơi – bản 1.4.2

Ngày 2026-12-03. Thử trên Windows, trình duyệt Chromium trong ứng dụng Claude, **giọng đọc giả lập**. Chỉ sửa các lỗi được nêu, không viết lại hệ thống.

## Đã sửa

| # | Mức | Lỗi | Cách sửa | Tệp |
|---|---|---|---|---|
| 1 | P0 | Kanji: câu hỏi nghĩa có phương án "HÁN VIỆT – nghĩa" | Phương án chỉ là nghĩa tiếng Việt, 4 nghĩa khác nhau | `js/games-more.js` |
| 2 | P0 | Kanji: gõ lại chữ Kanji cũng được tính đúng | Câu cách đọc chỉ nhận romaji hoặc kana; gõ Kanji thì nhắc, không chấm. Nhận cách đọc thứ hai: 何 (なに/なん), 四 (よん/し), 七 (なな/しち), 九 (きゅう/く), 日本 (にほん/にっぽん) | `js/games-core.js`, `js/games.js` |
| 3 | P1 | Xếp chữ: ô nhiễu lấy cả chữ chưa học | Chỉ lấy chữ của bài đã bắt đầu hoặc đã có thẻ ôn | `js/games.js` |
| 4 | P1 | Nghe nhanh: phương án nhiễu lấy từ toàn kho | Chỉ lấy trong phạm vi và bài đã học; thiếu thì ít phương án hơn hoặc chuyển sang tự gõ. Phạm vi "Âm dễ nhầm" chỉ đưa cặp gồm chữ đã học | `js/games.js` |
| 5 | P1 | Hội thoại không có mã, không vào thống kê | Mã cố định `dlg:…`, ghi kỹ năng Nghe hiểu | `data/dialogs.js`, `js/games-more.js` |
| 6 | P1 | Phản xạ không có mã | Mã cố định `rep:…`, thêm kỹ năng "Phản xạ giao tiếp"; Thống kê có mục "Hội thoại và phản xạ" | như trên |
| 7 | P1 | Nghe và nhắc lại không có đồng hồ | Hiện đồng hồ, hết giờ tự kết thúc | `js/games-extra.js` |
| 8 | P2 | Lật thẻ đứng yên khi không đủ cặp | Báo "Chưa đủ thẻ để chơi", có nút quay lại | `js/games-extra.js` |
| 9 | P2 | Nghe và nhắc lại lặp một từ liên tiếp | Không lặp khi còn từ khác | `js/games-extra.js` |

Hội thoại và phản xạ chỉ ghi lịch sử, **không tạo thẻ ôn SRS**. Các lượt chơi trước 1.4.2 không có mã nên không hiện trong mục mới.

## Nghiệm thu

| Yêu cầu | Cách thử | Kết quả |
|---|---|---|
| 8 trò dạng câu hỏi × Người mới và Thử thách | Mỗi lượt 10 câu: trả lời đúng và sai xen kẽ | Đạt: chấm đúng 6/6 câu đúng, 4/4 câu sai; có kết quả, ghi lượt, chơi lại |
| Điểm | 3 câu đúng liên tiếp ở Thử thách | Đạt: 36 điểm (11+12+13) |
| Đồng hồ, hết giờ | Giả lập thời gian trôi | Đạt: Mưa chữ (khung chung) và Nghe và nhắc lại |
| Lật thẻ × 2 chế độ | Chơi hết | Đạt: 4/4 và 8/8, 125 điểm, chơi lại |
| Nghe và nhắc lại × 2 chế độ | 10 và 40 lượt; phạm vi 2 từ | Đạt: 0 lần lặp liên tiếp |
| Kanji (lỗi 1, 2) | Sinh 855 câu nghĩa, 762 câu đọc trên 105 chữ | Đạt |
| Giới hạn theo bài (mới học あいうえお) | 36 ô nhiễu, 60 phương án nghe | Đạt: không có chữ hay từ ngoài phạm vi |
| Thống kê, lịch sử, sao lưu | Sau khi chơi; xuất và gộp lại | Đạt |
| Cỡ điện thoại (375px, giả lập) | 10 trò và trang thống kê | Đạt: không tràn ngang |
| Mất mạng | Tắt máy chủ sau khi app đã tải, chơi đủ 10 trò | Đạt: chơi được, 34 lượt trả lời đều được lưu |
| Dữ liệu | Kiểm tra dữ liệu; mở các trang và bài | 0 lỗi, 14 cảnh báo cấp độ (có từ trước) |

## Chưa kiểm được

- **Mở app từ đầu khi mất mạng (offline thật)** và **nâng cấp trên máy đang giữ dữ liệu cũ**: công cụ xem thử không đăng ký được service worker cho thư mục này. Cần thử trên link thật sau khi phát hành.
- **Điện thoại thật** (Android, iPhone), **giọng đọc và micro thật**.

## Hạn chế còn lại (ngoài phạm vi đợt này)

- Giới hạn theo bài áp dụng cho **phương án nhiễu**. Từ được hỏi là từ ví dụ của bài (và vài từ bổ sung khi bài quá ít từ), nên có thể chứa chữ chưa học.
- Bài luyện "Kanji N5" ở mục Luyện tập vẫn hiển thị "HÁN VIỆT – nghĩa" (không thuộc trò Thử thách Kanji).
- Danh sách cách đọc thứ hai mới có 5 từ.
