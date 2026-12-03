# Tiến độ – Giai đoạn C (JLPT N5)

Cập nhật: 2026-12-03. Bản đang chạy: v1.0.3 (giai đoạn A+B đã xong và đã kiểm thử).

## Trò chơi (v1.1.0, 2026-12-03; theo KE-HOACH-TRO-CHOI.md)
- Xong G0 + G1: `js/games-core.js`, `js/games.js`, `css/games.css`; trang `#games` (vào từ Luyện tập); Mưa chữ, Xếp chữ thành từ.
- SRS: đúng nhờ gợi ý/chọn không giãn lịch (`S.answer` thêm tham số `extra`). Gộp đồng bộ chỉ ghi thêm bản ghi mới.
- Đã thử trên trình duyệt máy tính (kể cả cỡ điện thoại, giao diện tối). **Chưa thử:** offline với tệp mới, iPhone thật, giọng đọc trong câu nghe.
- Hạn chế: chỉ phạm vi Hiragana/Katakana/hay sai; bản xem trước kana khi gõ "ji/zu" ra じ/ず (đáp án romaji theo dữ liệu vẫn được nhận); chuỗi và kỷ lục chỉ tính ở chế độ Thử thách.
- v1.2.0 xong G2 + G3: Nghe nhanh (kèm `data/pairs.js`, 17 cặp âm), Lật thẻ, Điền từ, Nghe và nhắc lại (`js/games-extra.js`). Điền từ và Nghe–nhắc lại mở sau bài L1-15 hoặc ở chế độ Học tự do.
- Mới thử bằng giọng đọc và micro giả lập (trình duyệt thử không có giọng Nhật). **Chưa thử:** âm thanh, ghi âm thật, offline, iPhone. Chưa có luyện hội thoại.
- v1.3.0 xong G4 + G5: Thử thách Kanji (105 chữ đã nạp vào app), Sắp xếp câu, Nghe hội thoại (12 đoạn), Phản xạ trả lời (14 câu), trang `#games/stats`, "Gợi ý hôm nay" (`js/games-more.js`, `data/dialogs.js`). Hội thoại và câu phản xạ soạn riêng, nên có người rành tiếng Nhật rà lại.
- Kanji, hội thoại mở sau bài L1-26 hoặc ở chế độ Học tự do.
- Hạn chế: chưa có giọng người bản ngữ, hình cho thẻ, chấm phát âm; bài học N5 (từ vựng theo bài, ngữ pháp) vẫn chưa soạn; N4–N1 chưa có. Chưa thử offline thật, giọng và micro thật, iPhone.

## Nội dung N5 (v1.4.0, 2026-12-03)
- Xong: `data/n5-base.js`, `data/n5-c1.js`…`n5-c4.js`: 26 bài (L2-01…L2-26), 241 từ mới, 51 mẫu ngữ pháp, bài đọc, bài nghe, 4 kiểm tra chương, thi thử 50 câu. Trò chơi có thêm phạm vi N5. Mục "Còn lại" 1–7 bên dưới đã hoàn tất.
- Kiểm tra dữ liệu: 0 lỗi. Đã thử mọi bài và bài thi thử trên trình duyệt máy tính. **Chưa thử** iPhone, offline, giọng thật.
- Hạn chế: từ vựng còn ít hơn mức N5 thường nêu (khoảng 800); bài đọc 3 đoạn, bài nghe 8 câu; nội dung soạn riêng, chưa được người bản ngữ rà.

## Làm việc trên máy khác (không dùng chung OneDrive)
- GitHub là bản chung. Gốc của kho chính là nội dung thư mục `nihongo-app`.
- Máy mới: cài Git, `git clone https://github.com/truonghongnhung1995-jpg/nhugnihon`, người dùng tự đăng nhập GitHub khi đẩy lần đầu.
- Trước khi sửa: luôn lấy bản mới nhất từ GitHub (`git pull`). Sửa xong và người dùng đồng ý thì đẩy lên ngay.
- Máy cũ (git dir `C:\Users\hr01\nhugnihon-repo.git`, thư mục làm việc trên OneDrive) cũng phải `pull` trước khi sửa.

## Đã đưa lên mạng (2026-12-03)
- Link app: https://truonghongnhung1995-jpg.github.io/nhugnihon/
- Kho: https://github.com/truonghongnhung1995-jpg/nhugnihon (công khai, nhánh main, GitHub Pages từ thư mục gốc).
- Kho git trên máy nằm ngoài OneDrive: `C:\Users\hr01\nhugnihon-repo.git` (thư mục làm việc là `nihongo-app`).
- Đẩy cập nhật (chỉ khi người dùng đồng ý): tăng phiên bản; `git --git-dir=C:\Users\hr01\nhugnihon-repo.git --work-tree=<nihongo-app> add -A` và `commit`; rồi `push` trong Terminal.
- Firebase đã cấu hình (v1.0.6): dự án `nhugnihon`, đăng nhập Google, domain github.io, Firestore ở asia-southeast1, Rules chỉ cho chủ tài khoản. Truy cập ẩn danh bị từ chối (403).
- v1.0.7 đã lên mạng (bỏ signInWithRedirect). Người dùng xác nhận đăng nhập được trên máy tính và điện thoại.
- **Chưa xác nhận:** tiến độ đồng bộ đúng giữa hai máy.
- v1.0.8 (sửa đồng bộ): hẹn giờ gửi không bị lùi mãi khi đang học; cờ "chưa gửi" được lưu lại; không ghi đè bản online khi đọc lỗi; tự kiểm tra mỗi phút và khi quay lại cửa sổ; không gửi qua gửi lại khi hai bên giống nhau. Đã thử bằng Firebase giả lập. Người dùng xác nhận đã đồng bộ giữa điện thoại và máy tính (2026-12-03).
- **Việc tiếp theo:** nội dung N5 (bước 1 ở mục "Còn lại").

## Sửa lỗi (v1.0.5, ngày 2026-12-03)
- So sánh giọng nói giữ dấu trường âm ー (カレー khác カレ).
- Mục trả lời đúng lần đầu được ghi lượt đúng và hẹn ôn ngày mai.
- Khi xong mọi bài, `nextLesson()` trả `null`; trang chủ hiện "Đã hoàn tất".
- `parseImport` kiểm tra sâu từng phần của bản sao lưu.
- `tools/serve.ps1` kiểm tra đường dẫn theo ranh giới thư mục.

Còn hạn chế (chưa làm): từ điển mới có 171 từ; chưa có audio người bản ngữ; chưa thử trên điện thoại thật; chế độ offline chưa thử lại sau v1.0.3.

## Đồng bộ online (v1.0.4, thêm ngày 2026-12-03)
- Đã viết `js/sync.js` (Firebase: đăng nhập Google, Firestore, nén gzip, gộp dữ liệu) và `js/sync-config.js` (còn để `null`).
- Đã thêm thẻ "Đồng bộ online" vào Hồ sơ → Đồng bộ & dữ liệu.
- Đã sửa phép gộp: số lần làm bài (`attempts`) lấy giá trị lớn nhất, nên gộp nhiều lần không bị cộng dồn.
- **Chờ người dùng:** tạo GitHub Pages và dự án Firebase theo `HUONG-DAN-ONLINE.md`, rồi gửi `firebaseConfig` để điền vào `js/sync-config.js`.
- **Chưa kiểm thử với Firebase thật**, cần thử đăng nhập và đồng bộ giữa hai máy sau khi có cấu hình.

## Đã xong (giai đoạn C)
- Mã hỗ trợ N5:
  - `js/core.js`: furigana `{漢字:かな}` qua `u.plain`/`u.yomi`/`u.ruby`.
  - `js/content.js`: đọc từ vựng N5, Kanji và ngữ pháp.
  - `js/exercises.js`: các dạng bài Kanji/ngữ pháp, `n5Practice`/`n5Quiz`/`n5Test`.
  - `js/ui.js`: chi tiết Kanji, thẻ ngữ pháp, khối `reading`/`listen`.
  - `js/views-learn.js`, `js/views-tools.js` (tab Kanji/Ngữ pháp, luyện tập N5), `js/app.js`, `css/app.css`.
- `data/strokes-n5.js`: nét viết cho 105 Kanji (KanjiVG, CC BY-SA 3.0).
- `data/n5-kanji.js`: 105 Kanji, xếp theo bài L2-01…L2-19. Bài có dấu `?` là "cần kiểm chứng".

## Còn lại
1. **`data/n5-grammar.js`**: `JP.data.grammarN5 = [{id, lesson, title, meaning, form, explain, ex:[{jp,ro,vi}], note?, quiz:[{q, show?, opts, a, why, keep?, listen?, say?, skill?}]}]`. Khoảng 45 điểm ngữ pháp cho bài L2-01…L2-22.
2. **`data/n5-vocab.js`**:
   - Dạng `JP.data.vocabN5 = ["#L2-01 @w-sensei ...", "n5-...|jp|kana|romaji|vi|pos|N5|exJp|exRo|exVi|use|rel", ...]`.
   - Khoảng 15–20 từ mỗi bài. Câu ví dụ có furigana và khoảng trắng giữa các cụm.
3. **`data/curriculum.js`**: chuyển giai đoạn s2 sang `ready`, thêm các chương:
   - c2-1: L2-01…L2-06
   - c2-2: L2-07…L2-11
   - c2-3: L2-12…L2-17
   - c2-4: L2-18…L2-23
   - c2-5: L2-24 đọc hiểu, L2-25 nghe hiểu, L2-26 thi thử
   - Bài kiểm tra chương dùng `kind:"test"` với `test:{lessons:[...]}`.
4. **Nối tệp:**
   - `index.html`: thêm strokes-n5, n5-kanji, n5-grammar, n5-vocab (đặt trước content.js).
   - `sw.js`: thêm vào APP_FILES.
   - `packs.js`: gói n5 chuyển sang `ready`.
   - Nâng phiên bản lên 1.1.0 (`CACHE_VERSION` và `JP.VERSION`).
5. **`js/validate.js`:** chấp nhận khối `reading`/`listen`, các kind `n5`/`reading`/`listening` và `test.lessons`. Kiểm tra dữ liệu Kanji, ngữ pháp, từ vựng.
6. **`js/views-profile.js`:** thẻ thống kê Kanji và ngữ pháp phải hiện số thật.
7. **Kiểm thử và báo cáo:**
   - Chạy máy chủ `tools\serve.ps1`, cổng 8765.
   - Gỡ service worker và xóa cache trước khi thử.
   - Thử tất cả trang, bài N5, bài kiểm tra, chi tiết Kanji, furigana, giao diện điện thoại.
   - Cập nhật README.

## Quy ước
- Không bịa từ hoặc cách đọc. Mục chưa chắc ghi "cần kiểm chứng".
- Romaji Hepburn: sensei, gakkou; katakana viết dạng koohii.
