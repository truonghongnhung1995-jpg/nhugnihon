# Nhugnihon

App học tiếng Nhật miễn phí cho người Việt, từ con số 0 đến JLPT. Chạy trên trình duyệt, cài được như app trên điện thoại, dùng được offline. Không quảng cáo, không đăng nhập, không API trả phí. Dữ liệu học tập chỉ lưu trên thiết bị của bạn.

Phiên bản hiện tại: **1.0.3** (Giai đoạn triển khai A + B).

---

## 1. Chạy app trên máy tính

App là các tệp web tĩnh, không cần cài thêm gì. Cần chạy qua một máy chủ web nhỏ để chế độ offline hoạt động. Mở thẳng `index.html` vẫn học được, nhưng không có offline.

Trên Windows (PowerShell, không cần cài Python hay Node):

```powershell
powershell -ExecutionPolicy Bypass -File tools\serve.ps1 -Port 8080
```

Sau đó mở trình duyệt tới `http://localhost:8080`. Dùng Chrome hoặc Edge để có đủ tính năng (kể cả nhận diện giọng nói).

## 2. Đưa lên mạng miễn phí (để học trên điện thoại)

Cách đơn giản nhất là **GitHub Pages** (miễn phí):

1. Tạo tài khoản GitHub, tạo một repository mới (ví dụ `nihongo`).
2. Tải toàn bộ thư mục `nihongo-app` lên repository (kéo thả trên web GitHub cũng được).
3. Vào **Settings → Pages**, chọn nhánh `main`, thư mục `/ (root)`, bấm Save.
4. Sau 1–2 phút, app có địa chỉ dạng `https://<tên-bạn>.github.io/nihongo/`.
5. Mở địa chỉ đó trên điện thoại → menu trình duyệt → **Thêm vào màn hình chính**. Từ đó app mở như ứng dụng và chạy offline.

Các dịch vụ miễn phí khác cũng dùng được: Netlify, Cloudflare Pages (chỉ cần kéo thả thư mục).

## 3. Offline và đồng bộ

- **Lần đầu mở khi có mạng**, app tải sẵn toàn bộ bài học, bài tập, dữ liệu thứ tự nét. Sau đó học được khi không có Internet.
- **Khi có bản mới**, app hiện thanh "Đã có phiên bản mới" → bấm Cập nhật. Tiến độ học không bị ảnh hưởng.
- **Tính năng cần Internet** được ghi rõ và tự tắt khi mất mạng:
  - nhận diện giọng nói trong Luyện nói,
  - mở chatbot AI bên ngoài,
  - giọng đọc trực tuyến,
  - tải gói nội dung mới.
- **Học trên nhiều máy:** không có máy chủ nên không tự đồng bộ. Vào *Hồ sơ → Dữ liệu & offline → Xuất dữ liệu*, rồi nhập tệp đó ở máy kia. Có thể chọn *Gộp* hoặc *Thay thế*.
- App **không bao giờ tự xóa** dữ liệu học tập.

## 4. Giọng đọc tiếng Nhật

Thứ tự ưu tiên:
1. **Tệp thu âm của người Nhật bản ngữ**, khai báo trong `data/audio-index.js`. Hiện chưa có tệp nào, vì chưa có nguồn có giấy phép miễn phí phù hợp.
2. **Giọng đọc tiếng Nhật tự nhiên nhất trên thiết bị**, ví dụ Microsoft Nanami, Google 日本語, Apple Kyoko. App luôn ghi rõ đang dùng giọng máy.

Hướng dẫn cài giọng tiếng Nhật miễn phí cho Windows, Android, iPhone và macOS có trong *Hồ sơ → Âm thanh*.

## 5. Cấu trúc thư mục

```
index.html              Khung app, thanh điều hướng
manifest.webmanifest    Thông tin để cài như app
sw.js                   Service worker: tải sẵn để dùng offline (CACHE_VERSION)
css/app.css             Giao diện pastel, sáng/tối, di động
icons/                  Biểu tượng app
js/
  core.js               Tiện ích, trạng thái mạng, giọng đọc, nhận diện giọng nói
  content.js            Chuẩn hóa dữ liệu giáo trình thành đối tượng dùng trong app
  store.js              Lưu trữ IndexedDB, tiến độ, ôn tập ngắt quãng (SRS), sao lưu
  exercises.js          Sinh câu hỏi và chạy bài tập/kiểm tra
  writing.js            Thứ tự nét (KanjiVG) và khung luyện viết
  validate.js           Kiểm tra dữ liệu giáo trình
  ui.js                 Thành phần giao diện dùng chung
  views-*.js            Các màn hình
  app.js                Định tuyến, khởi động, cập nhật
data/
  kana.js               Bảng chữ, âm ghép, nhóm chữ dễ nhầm
  vocab-kana.js         Từ vựng giai đoạn kana
  curriculum.js         Giai đoạn, chương, bài học, bài tập soạn sẵn
  strokes-kana.js       Dữ liệu nét chữ (tạo từ KanjiVG bằng tools/build-strokes.ps1)
  tutor-prompts.js      Thư viện prompt cho Gia sư AI
  packs.js              Danh sách gói nội dung offline
  audio-index.js        Chỉ mục tệp thu âm người bản ngữ
tools/
  serve.ps1             Máy chủ web nhỏ để chạy thử
  build-strokes.ps1     Tạo data/strokes-kana.js từ tệp SVG của KanjiVG
```

## 6. Thêm nội dung

- **Từ vựng:** thêm một dòng vào `data/vocab-kana.js`, đúng 12 trường, phân cách bằng `|`:
  `id|chữ Nhật|kana|romaji|nghĩa|từ loại|cấp độ|câu ví dụ|romaji câu|nghĩa câu|cách dùng|từ liên quan`.
  Nếu chưa chắc cấp độ, thêm `?` sau cấp độ (ví dụ `N5?`). App sẽ hiển thị "cần kiểm chứng".
- **Bài học:** thêm vào `JP.data.lessons` trong `data/curriculum.js` và khai báo trong chương tương ứng của `JP.data.stages`. Mỗi câu hỏi soạn sẵn cần có `q`, `opts`, `a` (đáp án) và `why` (giải thích).
- **Audio thu âm:** đặt tệp vào thư mục `audio/`, rồi khai báo trong `data/audio-index.js` kèm người đọc, giấy phép và nguồn.
- Sau khi sửa dữ liệu: mở *Hồ sơ → Dữ liệu & offline → Chạy kiểm tra* để tìm lỗi. Sau đó tăng `CACHE_VERSION` trong `sw.js` để người dùng nhận bản mới.

## 7. Giấy phép và nguồn

- Dữ liệu thứ tự nét: **KanjiVG** (kanjivg.tagaini.net), © Ulrich Apel, giấy phép **CC BY-SA 3.0**.
- Bài học, giải thích, ví dụ: soạn riêng cho app.
- JLPT không công bố danh sách từ vựng chính thức. Cấp độ trong app dựa trên danh sách tham khảo phổ biến.
- Điểm trong app là điểm luyện tập, không phải điểm thi JLPT.

---

## Báo cáo giai đoạn A + B

### Đã hoàn thành
- **Nền tảng:**
  - app web chạy offline, cài được như app;
  - lưu trên thiết bị (IndexedDB), tự lưu;
  - xuất/nhập sao lưu (gộp hoặc thay thế);
  - tự cập nhật khi có mạng;
  - giao diện pastel sáng/tối, ưu tiên điện thoại.
- **Giai đoạn 0 – Nhập môn:** 5 bài (chữ viết, phát âm, câu đầu tiên, giao tiếp cơ bản).
- **Giai đoạn 1 – Hiragana/Katakana:** 26 bài, gồm:
  - âm cơ bản, âm đục, bán đục, âm ghép, âm ngắt っ, trường âm, âm mở rộng của Katakana;
  - các bài ôn chữ dễ nhầm;
  - 3 bài kiểm tra tổng hợp (cần đạt 85%).
- **Bảng chữ:** đủ 221 chữ, chữ nào cũng có thứ tự nét hoạt hình và khung luyện viết.
- **Luyện tập 12 dạng:**
  - nhận diện chữ, chữ dễ nhầm, gõ romaji, nghe;
  - từ vựng, ghép chữ, sắp xếp câu, điền từ;
  - viết, nói;
  - ôn mục hay sai, kiểm tra nhanh, kiểm tra đầu vào.
- **Ôn tập ngắt quãng (SRS)** với flashcard 4 mức, danh sách mục hay sai.
- **Kế hoạch 30 phút mỗi ngày** (5 ôn, 10 học, 10 luyện, 5 kiểm tra). Có thể chỉnh số phút; không bắt buộc đủ phút mới được học tiếp.
- **Hai chế độ học:** theo lộ trình (bài sau mở khi xong bài trước) và học tự do (có cảnh báo kiến thức nền).
- **Hồ sơ học tập:**
  - thống kê thật, biểu đồ 7 và 30 ngày;
  - mức ghi nhớ, kỹ năng mạnh và yếu;
  - lịch sử, kết quả kiểm tra.
- **Gia sư AI:** 10 loại prompt dùng với ChatGPT/Gemini/Claude bên ngoài, lưu câu trả lời để xem offline.
- **Kiểm tra dữ liệu:** 0 lỗi; 18 cảnh báo (6 chữ kana chưa có từ ví dụ, 12 từ cần kiểm chứng cấp độ).

### Đã kiểm thử
- Mở 180 màn hình và tab: không lỗi.
- Làm hết 11 dạng bài luyện tập và các bài kiểm tra cuối bài:
  - trượt thì không đánh dấu hoàn thành;
  - đạt thì mở bài tiếp theo.
- Tải lại trang: tiến độ còn nguyên.
- Sao lưu → xóa dữ liệu → khôi phục: khôi phục đủ.
- Tệp sai định dạng: bị từ chối, có thông báo.
- Tắt hẳn máy chủ: app vẫn mở và học được.
- Giả lập mất mạng: nhận diện giọng nói, liên kết chatbot và tải gói tự tắt, có ghi lý do.
- Cập nhật phiên bản: thanh thông báo hiện ra, bấm Cập nhật thì cài bản mới, dữ liệu học còn nguyên.
- Giao diện điện thoại và máy tính, chế độ sáng và tối.

### Lỗi đã sửa trong lúc kiểm thử
- Nhãn Online/Offline đè lên mục Hồ sơ trên điện thoại.
- Luyện nói bị khóa cả thẻ khi offline hoặc khi thiếu giọng đọc. Nay vẫn luyện được bằng cách đọc to rồi tự đánh giá; app ghi rõ phần nào không dùng được.
- Khi mở app, thông báo "Đã có Internet trở lại" hiện ra sai lúc.

### Giới hạn hiện tại (nói rõ, không che giấu)
- **Chưa có audio thu âm của người bản ngữ.** App đang dùng giọng máy của thiết bị.
- **Chưa kiểm thử trên điện thoại thật hay Safari.** Mới thử trên trình duyệt Chromium.
- **Nhận diện giọng nói:**
  - cần Internet và Chrome/Edge;
  - chỉ cho biết máy có nghe ra đúng từ hay không, không chấm phát âm.
- **Luyện viết:** chỉ tự kiểm tra số nét. Hình dạng chữ do người học tự so với mẫu.
- **Chưa có nội dung N5 → N1** (từ vựng, Kanji, ngữ pháp, đọc, nghe, hội thoại, đề thi thử). Các phần này hiện rõ "chưa có nội dung".
- **Không đồng bộ tự động giữa các máy.** Dùng xuất/nhập tệp sao lưu.

### Bước tiếp theo đề xuất (Giai đoạn C – JLPT N5)
1. Từ vựng N5 (~800 từ) có ví dụ.
2. Kanji N5 (~100 chữ) kèm thứ tự nét KanjiVG.
3. Ngữ pháp N5 theo chủ đề.
4. Bài nghe, bài đọc, hội thoại.
5. Đề thi thử N5.
6. Tìm nguồn audio thu âm người bản ngữ có giấy phép miễn phí (Wikimedia Commons, Tatoeba). Kiểm tra giấy phép từng tệp trước khi đưa vào app.
