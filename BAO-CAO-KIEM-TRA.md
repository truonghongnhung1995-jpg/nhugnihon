# Báo cáo kiểm tra ứng dụng Nhugnihon 1.4.0

Ngày 2026-12-03. Đợt này **chỉ kiểm tra, chưa sửa mã, chưa mở rộng nội dung**.

Môi trường kiểm tra: Windows 11, trình duyệt Chromium trong ứng dụng Claude (máy chủ `tools/serve.ps1` và link GitHub Pages). Giọng đọc trong các bài thử là **giả lập**. Đồng bộ được thử bằng **Firebase giả lập**.

## Kết quả khắc phục (bản 1.4.1)

Cả 11 lỗi đã sửa và thử trên trình duyệt máy tính (giọng đọc, Firebase giả lập). Các bảng bên dưới mô tả tình trạng **trước khi sửa**.

| Mã | Cách đã sửa | Kết quả thử |
|---|---|---|
| L1 | Điền từ luôn hiện nghĩa câu | Đạt |
| L2 | `風邪だからです。` | Đạt |
| L3 | Ghi dấu bỏ yêu thích và ghi chú đã xóa, gộp theo thời điểm | Đạt; bản sao lưu cũ vẫn nhập được |
| L4 | Đổi tài khoản thì dừng và hỏi: chỉ dùng dữ liệu tài khoản (có tải sao lưu) hoặc gộp | Đạt. Trong lúc thử đã phát hiện và sửa thêm lỗi chọn "Gộp" có thể ghi đè bản online |
| L5 | Cảnh báo tệp trống; xác nhận thay thế thì tải sao lưu trước | Đạt |
| L6 | Câu đảo thứ tự: người học chọn "Câu của tôi cũng đúng" (tự đánh giá, không giãn lịch ôn) | Đạt |
| L7 | Chấp nhận từ cùng nghĩa; trắc nghiệm không đưa từ cùng nghĩa làm đáp án sai | Đạt |
| L8 | Viết lại README, TIEN-DO; ghi chú KE-HOACH | Đã cập nhật |
| L9 | Lật thẻ bỏ mục thời lượng; đồng hồ hiện ngay | Đạt |
| L10 | Rời trang giữa lượt vẫn ghi lượt dở dang | Đạt |
| L11 | Thêm ゲーム, ゾーン, ヴァイオリン; ヲ ヂ ヅ có ghi chú "hiếm dùng" | Đạt |
| Cấp độ | 僕 → N4?, 虫 → N4?, 授業 → N5? | Đã đổi |

Các mục "chưa kiểm được" ở cuối báo cáo vẫn còn nguyên.

## 1–5. Lỗi đã xác nhận

Mức độ: **Cao** = học sai hoặc không trả lời được · **Trung bình** = có thể chấm sai, mất hoặc lẫn dữ liệu · **Thấp** = bất tiện, tài liệu.

| Mã | Lỗi và cách xác nhận | Vị trí | Nguyên nhân | Hướng khắc phục | Ưu tiên |
|---|---|---|---|---|---|
| L1 | Điền từ chế độ **Thử thách** không hiện nghĩa, nhiều câu có nhiều đáp án hợp lý. Ví dụ `＿＿＿が すきです。` đúng với いぬ, すし, えび… nhưng chỉ nhận một. *Đã chạy thử.* | `js/games.js` – `fillQ` (dòng 186) | `vi` chỉ truyền ở chế độ Người mới | Luôn hiện nghĩa câu; Thử thách chỉ ẩn nghĩa của riêng từ và gợi ý | **Cao** |
| L2 | Câu ví dụ ngữ pháp sai tiếng Nhật: `風邪ですからです。` | `data/n5-c3.js` dòng 130 | Lỗi soạn nội dung | Sửa thành `風邪だからです。` (kaze da kara desu); nhờ người rành tiếng Nhật rà lại toàn bộ N5 | **Cao** |
| L3 | Bỏ yêu thích rồi đồng bộ thì mục **hiện lại**. *Đã thử với Firebase giả lập.* Ghi chú đã xóa có cùng cơ chế (*chỉ đọc mã*). | `js/store.js` dòng 176, 185 | Phép gộp chỉ hợp thêm, không ghi nhận thao tác xóa | Lưu "dấu đã xóa" kèm thời điểm và gộp theo thời điểm mới nhất | Trung bình |
| L4 | Đăng nhập tài khoản Google khác trên cùng máy: tiến độ đang có trên máy được gộp vào tài khoản mới. *Chỉ đọc mã, chưa thử.* | `js/sync.js` – `syncNow` (dòng 151) | Dữ liệu trên máy không gắn với tài khoản | Nhớ tài khoản đã đồng bộ; khi đổi, hỏi người dùng gộp hay tải riêng (không tự xóa) | Trung bình |
| L5 | Bản sao lưu **đúng khung nhưng trống** vẫn được nhận; chọn "Thay thế toàn bộ" sẽ làm trống dữ liệu (có hỏi xác nhận). *Đã thử bước nhận tệp.* | `js/store.js` – `findBad` (dòng 152), `js/views-profile.js` | Chỉ kiểm tra định dạng, không kiểm tra tệp có nội dung | Cảnh báo rõ "tệp không có tiến độ nào", đề nghị xuất bản hiện tại trước khi thay | Trung bình |
| L6 | **Sắp xếp câu** chỉ nhận đúng thứ tự câu mẫu; nhiều câu có thứ tự khác vẫn đúng (vd. câu có まいばん). *Đọc mã và dữ liệu.* | `js/games-more.js` – `orderQ` (dòng 45) | So khớp một chuỗi duy nhất | Cho khai báo thứ tự thay thế, hoặc nút "Câu của tôi cũng đúng" (tính là tự đánh giá) | Trung bình |
| L7 | Câu "viết bằng tiếng Nhật" có thể từ chối đáp án đúng khi hai từ cùng nghĩa Việt: `quán cà phê` = きっさてん và カフェ. Vài cặp khác gần giống (phim, bữa tối). *Đã dò dữ liệu.* | `js/games.js` – `rainQ` (dòng 194) | Mỗi câu chỉ có một đáp án | Chấp nhận mọi từ cùng nghĩa, hoặc ghi thêm gợi ý phân biệt trong nghĩa | Trung bình |
| L8 | `README.md` ghi 1.0.3, "chưa có N5", "không đồng bộ"; đầu `TIEN-DO.md` ghi bản 1.0.3 và danh sách "Còn lại" cũ; `KE-HOACH-TRO-CHOI.md` ghi "chưa sửa mã". | 3 tệp tài liệu | Không cập nhật khi tăng phiên bản | Viết lại theo 1.4.0; mỗi lần phát hành cập nhật cùng mã | Trung bình |
| L9 | Lật thẻ cho chọn "Thời lượng" nhưng không dùng; đồng hồ chế độ Thử thách trống trong giây đầu. *Đã chạy thử.* | `js/games-extra.js` – `flipGame` (dòng 20), `js/games.js` – `setup` | Dùng chung màn chọn | Ẩn mục thời lượng ở Lật thẻ; hiện "0 giây" ngay | Thấp |
| L10 | Rời trang giữa lượt chơi thì không ghi kết quả lượt (từng câu trả lời vẫn được lưu). *Đã chạy thử.* | `js/games.js` – `stop` (dòng 23) | Chỉ ghi khi bấm Kết thúc hoặc hết lượt | Ghi lượt dở dang, không tính kỷ lục | Thấp |
| L11 | 6 chữ kana chưa có từ ví dụ: **ヲ ゲ ゾ ヂ ヅ ヴ** | `data/kana.js` (examples) | Chưa soạn (ヲ, ヂ, ヅ hiếm gặp trong từ Katakana) | Thêm ゲーム (đã có trong kho) cho ゲ; tìm từ cho ゾ, ヴ; với ヲ, ヂ, ヅ ghi chú "hiếm dùng" thay vì bịa từ | Thấp |

## Mục 1 của yêu cầu: 5 lỗi cũ

| Lỗi | Kết quả kiểm lại |
|---|---|
| Chuẩn hóa dấu ー | **Đạt** (カレー ≠ カレ) |
| SRS lần đúng đầu tiên | **Đạt** (ghi 1 lượt đúng, hẹn ôn sau khoảng 15 giờ, không nằm trong mục đến hạn) |
| Hoàn thành hết vẫn hiện bài cuối | **Đạt** ("Đã hoàn thành các bài hiện có") |
| Backup rỗng/null | **Đạt** với chuỗi rỗng, `null`, `{}`, `kv` rỗng, bản ghi null. Còn trường hợp L5 |
| Ranh giới đường dẫn `serve.ps1` | **Đạt về logic** (dòng 8, 26). Chưa kích hoạt được qua HTTP vì Windows chặn đường dẫn thử trước (mã 403) |

## Mục 2: Từ điển

- **412 từ**: 347 ghi N5 (6 mục có dấu "?"), 6 ghi "N4?", 59 ngoài N5/N4. 105 Kanji N5, 51 mẫu ngữ pháp. N4–N1 chưa có.
- **Mức đầy đủ:** khoảng 43% so với mốc 800 từ N5. Chưa phải từ điển đầy đủ.
- **Cấu trúc đã có** cho cả 412 từ: chữ viết (293 từ có Kanji), Kana, Romaji, nghĩa, từ loại, ví dụ, cấp độ. **Còn thiếu: phát âm** (tệp thu âm, cao độ).
- Đề xuất: không đổi cấu trúc hiện tại; âm thanh khai báo qua `audio-index.js`, cao độ (nếu có nguồn tin cậy) thêm thành bảng phụ.

### 14 mục JLPT đang cảnh báo
Đối chiếu với nhãn của Jisho.org (danh sách **không chính thức**; JLPT không công bố danh sách).

| Từ | App ghi | Jisho | Đề xuất |
|---|---|---|---|
| 塩 | N5? | N1, N5 | Giữ N5 |
| 冷蔵庫 | N5? | N5 | Giữ N5 |
| フィルム | N5? | N5 | Giữ N5 |
| 留守, 続く, 空気, 受付, 会議 | N4? | N4 | Giữ N4 |
| 僕 | N5? | N4 | Đổi N4 |
| 虫 | Khác? | N4 | Đổi N4 |
| 授業 | N4? | N5 | Đổi N5 |
| ヌードル | Khác? | không có nhãn | Giữ "Khác" |
| りんご | N5? | không có nhãn | **Chưa xác nhận được** |
| ゼロ | N5? | không tra được (bị giới hạn lượt) | **Chưa kiểm** |

Ngoài ra còn 26 Kanji đánh dấu cần kiểm chứng, **chưa đối chiếu** trong đợt này: 分曜週駅道飲買魚会社店安新古多少言田花空手足目耳口立.

## Mục 3: Âm thanh

| Hạng mục | Hiện trạng |
|---|---|
| `audio-index.js` | **Rỗng**, 0 tệp |
| Native Audio | Có đường phát tệp thu âm và tự lùi về giọng máy (`js/core.js` dòng 100–126). **Chưa thử được vì không có tệp** |
| Còn thiếu để hoàn thiện | Tệp có giấy phép; gói tải offline cho audio (nay chỉ lưu sau lần phát đầu); nhãn nguồn âm thanh mới hiện ở thẻ ôn, chưa ở trò chơi |
| Giọng máy trên máy Windows này | Chỉ thấy giọng en-US, **chưa cài giọng Nhật**. Cần cài trong Cài đặt Windows, hoặc dùng giọng trực tuyến của Edge (cần mạng, chưa thử) |
| Phát lại, tốc độ | Logic gọi đúng (thử bằng giả lập). **Chưa nghe thật** |

## Mục 4: Online / Offline

| Kiểm tra | Kết quả |
|---|---|
| Link thật: service worker, bộ đệm | **Đạt**: bản 1.4.0, 42 tệp; cả 36 tệp trang cần đều có trong bộ đệm |
| Giữ tiến độ sau khi tải lại | **Đạt** (số câu trả lời, thẻ ôn, yêu thích, bài học không đổi) |
| Mất mạng (giả lập): đồng bộ | **Đạt**: không gửi, giữ cờ "chưa gửi"; có mạng lại thì gửi |
| Mất mạng (giả lập): luyện nói, gia sư, tải gói, trò chơi | **Đạt**: phần cần Internet bị tắt và ghi rõ; trò chơi vẫn mở |
| Tắt mạng **thật** | **Chưa thử trong đợt này** (lần thử thật gần nhất ở bản 1.0.3) |
| Nâng cấp từ bản cũ còn dữ liệu | **Chưa thử được**: công cụ xem thử vẫn phục vụ thư mục cũ |

## Mục 5: Trò chơi

| Kiểm tra | Kết quả |
|---|---|
| Mưa chữ, Xếp chữ, Nghe nhanh, Điền từ, Sắp xếp câu, Kanji, Hội thoại, Phản xạ: cả hai chế độ | **Đạt** luồng chơi: có phản hồi, kết thúc, màn kết quả, chơi lại. Không thấy chữ lỗi |
| Hết giờ chế độ Thử thách, đổi chế độ giữa chừng | **Đạt** |
| Lật thẻ, Nghe và nhắc lại | Đạt ở đợt phát triển (micro giả lập). **Đợt này chỉ xem lại Lật thẻ một phần** (L9) |
| Cách tính điểm, độ khó tự điều chỉnh | **Chưa kiểm từng công thức** trong đợt này |
| Đáp án gõ (ー, âm ngắt) | **Đạt** với các mẫu thử |
| Nội dung tiếng Nhật | Kiểm cấu trúc: 0 lỗi. **Chưa có người bản ngữ rà**; đã thấy ít nhất 1 lỗi (L2), 1 điểm yêu cầu sửa cách chơi (L1) |
| Giao diện điện thoại | Đạt ở các đợt trước (giả lập 375px); **không chạy lại cho mọi trò** |
| Offline | Tệp đã nằm trong bộ đệm; **chưa chơi khi tắt mạng thật** |

## Mục 6: Nội dung đã đạt (đợt này)
- Mở 74 màn hình (17 trang và 57 bài, tab mặc định): không có trang lỗi.
- Kiểm tra dữ liệu: **0 lỗi**, 20 cảnh báo (6 kana, 14 cấp độ).
- 5 lỗi cũ: như bảng trên.
- Mọi tệp `index.html` gọi đều có trên đĩa và trong danh sách offline.

## Mục 7: Chưa kiểm được hoặc cần bổ sung

| Việc | Lý do | Cần gì |
|---|---|---|
| Android | Không có thiết bị | Bạn thử theo danh sách dưới |
| iPhone, Safari bản 1.4.0 | Không có thiết bị. Bạn đã xác nhận đăng nhập và đồng bộ ở bản cũ hơn | Thử lại |
| Chrome/Edge thật trên Windows | Chỉ thử Chromium nhúng | Thử lại |
| `Mo-app.bat` bấm đúp | Chưa thử | Bấm đúp một lần |
| Âm thanh, ghi âm, nhận diện giọng nói thật | Môi trường thử không có giọng Nhật | Thiết bị có giọng Nhật |
| Đăng nhập, đồng bộ Firebase thật với bản 1.4.0 | Cần tài khoản của bạn trên hai máy | Thử lại |
| Rà tiếng Nhật toàn bộ N5, hội thoại | Cần người rành tiếng Nhật | Người rà |

**Danh sách thử trên mỗi điện thoại:** mở link → Cập nhật → vào Giới thiệu thấy 1.4.0 → nghe một chữ → chơi Mưa chữ (xem bàn phím có che câu hỏi) → ghi âm ở Nghe và nhắc lại → bật chế độ máy bay, đóng mở app, học một câu → tắt máy bay, bấm Đồng bộ ngay → kiểm trên máy kia.

## Quản lý phiên bản: ZIP và GitHub Pages

| Bản | Tình trạng |
|---|---|
| GitHub Pages | **1.4.0**, trùng mã trong thư mục làm việc tại lần đẩy gần nhất (sau đó chỉ thêm báo cáo này) |
| `claude/Nhật/nihongo-app.zip` (13:05 ngày 2026-12-03) | 49 tệp, **giống hệt từng byte** với thư mục hiện tại trước khi thêm báo cáo; tài liệu bên trong cũng cũ (L8). Là ảnh chụp, không tự cập nhật, không chứa tiến độ học |
| `claude/Nhật/nihongo.html` (08:37) | Một trang rời tên "Nihongo Mỗi Ngày", tải phông từ Google, **không thuộc app hiện tại**. Mình giữ nguyên; bạn quyết định có cất đi không |

Đề xuất: GitHub Pages là bản chính; nếu cần ZIP thì đặt tên kèm phiên bản (`nhugnihon-1.4.0.zip`) và tạo lại sau mỗi lần phát hành.

## Kế hoạch mở rộng N5 lên khoảng 800 từ (ghi nhận, chưa làm)
- Cần thêm khoảng 450 từ, chia 3–4 đợt theo chủ đề, gắn vào bài L2 hiện có hoặc bài từ vựng bổ sung.
- Giữ định dạng 12 trường; không trùng mã; mục chưa chắc ghi "?".
- Mỗi đợt: kiểm tra dữ liệu, người rành tiếng Nhật rà mẫu, rồi mới phát hành.

## Thứ tự khắc phục đề xuất
1. L1, L2.
2. L3, L4, L5 (an toàn dữ liệu).
3. L6, L7, L8, cập nhật cấp độ 3 từ.
4. L9, L10, L11.
5. Thử trên thiết bị thật, rồi mới đến âm thanh bản ngữ và mở rộng N5.
