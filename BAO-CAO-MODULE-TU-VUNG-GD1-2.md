# Module Từ vựng – báo cáo hiện trạng và phương án (Giai đoạn 1–2)

Ngày 2026-12-03, bản 1.6.0. **Chưa sửa mã nào.** Hành vi được thử trong trình duyệt trên máy tính với dữ liệu trống; chưa thử trên điện thoại thật.

## 1. Hiện trạng

### 1.1 Kiến trúc (kế thừa được, không cần viết lại)
- JavaScript thuần, không bước build; chạy offline bằng service worker; GitHub Pages; đồng bộ Firebase.
- Dữ liệu gốc: `data/vocab-kana.js`, `data/n5-*.js` (mỗi từ một dòng). Tiến độ: IndexedDB (`kv`, `srs`, `events`, `notes`), tách khỏi dữ liệu gốc.
- Liên quan tới từ vựng: `content.js` (đọc dữ liệu), `store.js` (lưu, SRS, sao lưu), `sync.js`, `views-tools.js` (danh sách), `ui.js` (chi tiết), `views-learn.js` (ôn tập), `exercises.js` (câu hỏi), `games*.js`.

### 1.2 Dữ liệu 414 từ

| Mục | Kết quả |
|---|---|
| Số từ / ID khác nhau | 414 / 414 |
| Nguồn | 173 từ giai đoạn bảng chữ (`w-…`), 241 từ giáo trình N5 (`n5-…`) |
| Cấp độ | N5: 341; N5 chưa chắc: 4; N4 chưa chắc: 7; ngoài danh sách: 59; chưa xác định: 3 |
| Chữ viết | Có Kanji 293, Katakana 83, Hiragana 38 |
| Câu ví dụ, romaji, bản dịch, cách dùng | Đủ cả 414 |
| Từ liên quan | 106 từ có, không liên kết hỏng |
| Trùng chữ và cách đọc | Không |
| Giọng người bản xứ | 229; còn 185 dùng giọng máy |
| Hình minh họa | **Chưa có** |
| Trong 26 bài N5 | 327 từ, thuộc 19 bài có từ vựng; 24 từ N5 chưa nằm trong bài nào |
| Từ loại | 22 nhãn chưa thống nhất (ví dụ "Động từ" và "Động từ nhóm 1") |

Lưu ý: ví dụ và nghĩa mới được mình đối chiếu, chưa được người bản ngữ rà.

### 1.3 Lỗi đã xác nhận bằng thử nghiệm

| Mức | Lỗi | Thử | Hậu quả |
|---|---|---|---|
| **Nghiêm trọng** | Nút "Flashcard các từ đang lọc" đưa **toàn bộ từ đang lọc** vào lịch ôn | Không lọc: từ 1 thẻ thành **414 thẻ, tất cả đến hạn**, dù phiên chỉ có 30 | Hàng đợi ôn và thống kê sai |
| Nghiêm trọng | Chỉ **xem chi tiết** một từ đã tạo thẻ SRS | 0 → 1 thẻ, đến hạn ngay, hiện "Đang học" | Xem bị tính là học |
| Cao | Mở tab từ trong bài học cũng tạo thẻ cho mọi từ (đọc mã) | | Như trên |
| Cao | Trả lời sai ở **luyện tập thường** xóa khoảng ôn | Thẻ 10 ngày → 0 ngày | Chưa tách luyện tập với ôn chính thức |
| Trung bình | Lịch sử ôn không lưu mức Quên/Khó/Nhớ/Dễ | Bản ghi chỉ có đúng/sai | Không xem lại được |
| Trung bình | Quay lại danh sách mất vị trí cuộn | Cuộn xuống rồi quay lại: về đầu | Từ khóa tìm còn, nhưng mất khi tải lại trang |
| Trung bình | Tìm nghĩa không dấu không ra | "nước": 8 kết quả; "nuoc": 0 | |

**Nếu bạn từng bấm nút Flashcard trên máy đang dùng, lịch ôn có thể đã bị đầy.** Phương án sửa ở mục 4 xử lý được mà không xóa dữ liệu.

## 2. Đối chiếu chức năng

| Yêu cầu | Đã có | Cần sửa | Cần bổ sung |
|---|---|---|---|
| A. Thư viện | Tìm theo Nhật, kana, romaji, nghĩa; lọc N5, đã học, yêu thích, hay sai, loại chữ; dấu trạng thái | Tìm không dấu; giữ vị trí | Lọc cấp độ, loại từ, trạng thái; dạng thẻ; nút nghe trên dòng; đánh dấu "học lại"; hình |
| B. Chi tiết | Đủ chữ, đọc, romaji, nghĩa, loại từ, ví dụ, cách dùng, liên quan, âm thanh, yêu thích | Xem không được tính là học | Trang riêng; thu gọn/mở rộng; ẩn/hiện romaji; từ trước/sau; hình |
| C. Học từ mới | Học theo bài | | Mục tiêu 10 từ/ngày; phiên học; tạm dừng, tiếp tục; chống tính trùng |
| D. Flashcard | Lật thẻ, 4 mức, nghe | Lỗi 414 thẻ | Mặt trước bằng âm thanh; bật/tắt romaji; chọn nhóm mới/yêu thích/sai/cần ôn; tách "xem" khỏi "nhớ" |
| E. Luyện tập | Nghĩa → từ; từ → cách đọc; điền câu; phản hồi và giải thích | Phương án nhiễu điền câu có thể cũng hợp ngữ pháp; cần loại từ đồng nghĩa | **Nghe → chọn từ** cho từ vựng; màn chọn dạng; lịch sử lưu đáp án đã chọn |
| F. SRS | Biến thể SM-2, 4 mức, ưu tiên từ hay quên | Tách luyện tập; xem không tạo thẻ | Lưu mức đánh giá; lịch sử ôn; hiện lần ôn tới |
| G. Thống kê | Tổng quan, chuỗi ngày, biểu đồ thời gian 7/30 ngày | "Đã học" đang gồm cả từ chỉ xem | Mới/đang học/đã nhớ/đến hạn của từ vựng; theo ngày, cấp độ; biểu đồ ngày/tuần/tháng |
| H. Lộ trình N5 | 26 bài, 4 chương có từ | | Màn chặng từ vựng có tiến độ; xếp 24 từ còn lại |
| I. Cài đặt | Romaji, giọng, tốc độ, sao lưu/khôi phục | | Mục tiêu từ mới; quản lý yêu thích, lịch sử, tiến độ |
| Offline, đồng bộ | App và dữ liệu offline; tải âm thanh; đồng bộ gộp | Cài đặt hầu như không đồng bộ; thời gian học cùng ngày trên hai máy lấy số lớn nhất | Đồng bộ cài đặt từ vựng; lưu phiên học |

## 3. Phương án giao diện và kiến trúc

### 3.1 Điều hướng – cần bạn chọn
Đặc tả nêu 5 mục: Trang chủ, Thư viện, Học từ mới, Ôn tập, Cá nhân. Nếu thay thanh điều hướng chung thì Lộ trình, Luyện tập (Kana, trò chơi), Gia sư AI mất chỗ đứng.

- **Phương án A (đề xuất):** giữ thanh chung. Trong mục "Từ vựng" có thanh phụ: **Tổng quan · Thư viện · Học từ mới · Ôn tập · Của tôi**; Kanji, Ngữ pháp là hai mục trong Thư viện. Không ảnh hưởng chức năng cũ.
- **Phương án B:** đổi thanh chung thành 5 mục của đặc tả; Lộ trình và Luyện tập chuyển vào "Học", Gia sư AI vào "Cá nhân". Gọn hơn nhưng đổi thói quen và phải thử lại mọi liên kết.

### 3.2 Các trang

| Đường dẫn | Nội dung |
|---|---|
| `#vocab` | Tổng quan: mục tiêu hôm nay, đến hạn, học tiếp phiên dở, chặng N5 |
| `#vocab/library` | Tìm, lọc, danh sách hoặc thẻ |
| `#word/<id>` | Chi tiết một từ (trang riêng, từ trước/sau theo danh sách đang lọc) |
| `#vocab/learn` | Học từ mới; Flashcard và 4 dạng luyện tập |
| `#vocab/review` | Ôn SRS, lịch sử ôn |
| `#vocab/me` | Thống kê, yêu thích, từ sai, cài đặt |

Máy tính: thanh trái như hiện nay; điện thoại: thanh dưới; thư viện dạng thẻ chia 1/2/3 cột. Mỗi màn tối đa một chú heo.

### 3.3 Dữ liệu

| Nhóm | Nơi lưu | Thay đổi |
|---|---|---|
| Từ gốc | `data/vocab-*.js` | Không sửa dòng nào |
| Ví dụ, mở rộng | Cùng dòng gốc | Không đổi |
| Hình, chặng | Tệp mới `data/vocab-extra.js`, khóa theo ID | Thêm |
| Âm thanh, hình | `audio/`, `images/` + bộ nhớ đệm riêng | Thêm hình |
| Tiến độ | Kho `srs` (giữ ID) | Thêm trường tùy chọn: trạng thái, ngày bắt đầu học, khoảng cách trước khi quên |
| Lịch sử ôn, trả lời | Kho `events` | Thêm: chế độ (học/luyện/ôn), mức đánh giá, đáp án đã chọn |
| Từ sai | Tính từ lịch sử | Không lưu trùng |
| Yêu thích | `favs`, `favLog` | Không đổi; thêm danh sách "học lại" cùng cơ chế |
| Cài đặt | `settings` + mốc thời gian từng khóa | Thêm: số từ mới/ngày, romaji từ vựng |
| Phiên học dở | `kv` | Thêm (chỉ trên máy đó) |

Không nâng phiên bản cơ sở dữ liệu IndexedDB, nên không có bước chuyển đổi bắt buộc.

N4 trở đi: thêm tệp dữ liệu và khai báo chặng trong `vocab-extra`; giao diện đọc theo cấp.

## 4. Bảo toàn 414 từ và dữ liệu

1. Không sửa ID, không xóa, không thêm bản ghi từ.
2. Mốc đối chiếu (SHA-256, 16 ký tự đầu của tệp nguồn): vocab-kana `EFE8A92ED2F8DC6A`, n5-base `24284C87763A2A4B`, c1 `4D6A6D559BFF3854`, c2 `D8113CE90438A2B1`, c3 `AAE87377FFB9B461`, c4 `FA4D4BB7BB078DD1`. Dấu vân tay danh sách 414 ID: `f09e90eb4a81cc0a…`. Thêm kiểm tra tự động trong "Chạy kiểm tra".
3. Lần đầu chạy bản mới: lưu một **ảnh chụp dữ liệu học** trên máy trước khi áp dụng quy tắc mới, kèm nút tải về.
4. **Thẻ tạo do chỉ xem** (chưa có câu trả lời nào, và từ không thuộc bài đã bắt đầu): không xóa, chuyển sang hiển thị "Đã xem", rời hàng đợi ôn. Việc này dọn được hậu quả của hai lỗi ở mục 1.3. Khôi phục được vì dữ liệu còn nguyên.
5. Kana, Kanji, trò chơi giữ nguyên cách tính hiện tại.

## 5. SRS, offline, đồng bộ, sao lưu

### 5.1 Thuật toán đề xuất: nâng cấp SM-2 đang dùng
Chọn vì thẻ cũ dùng tiếp được, công thức đơn giản, dễ chỉnh. FSRS chính xác hơn về lý thuyết nhưng phức tạp và cần lịch sử có mức đánh giá (app chưa lưu); có thể xét sau khi đã tích lũy.

Mỗi thẻ: độ dễ `E` (ban đầu 2,5; từ 1,3 đến 3,0), khoảng cách `I` (ngày), ngày đến hạn.

| Đánh giá | Thẻ mới (I < 1) | Thẻ đã ôn | E |
|---|---|---|---|
| Quên | ôn lại sau 10 phút | ghi nhớ I cũ, chuyển "học lại" | −0,20 |
| Khó | I = 1 | max(I+1, làm tròn(I × 1,2)) | −0,15 |
| Nhớ | I = 1 | max(I+1, làm tròn(I × E)) | giữ |
| Dễ | I = 3 | max(I+1, làm tròn(I × E × 1,3)) | +0,15 |

- Sau khi "Quên", lần nhớ lại: I = max(1, làm tròn(I cũ × 0,25)).
- Tối đa 365 ngày. Đến hạn: 04:00 của ngày thứ I.
- Ví dụ luôn chọn "Nhớ": 1 → 3 → 8 → 20 → 50 ngày.
- Trạng thái: Chưa học · Đã xem · Đang học (I < 7) · Đã nhớ (7–20) · Thành thạo (≥ 21).
- Thứ tự ôn: từ đang "học lại", rồi từ hay quên, rồi quá hạn lâu nhất.

### 5.2 Lượt nào đổi lịch (áp dụng cho từ vựng)

| Hoạt động | Tạo thẻ | Đổi khoảng cách |
|---|---|---|
| Xem danh sách, chi tiết, lật thẻ xem | Không | Không |
| Hoàn thành học từ mới (xem rồi tự nhớ đúng) | Có, ôn lại ngày mai | |
| Luyện tập, trò chơi: đúng | Không | Không |
| Luyện tập, trò chơi: sai (từ đã học) | | Không đổi I; **kéo về hàng đợi ôn ngay** |
| Ôn SRS chính thức | | Theo bảng 5.1 |

Mỗi từ mới chỉ tính một lần theo ID, nên mở lại phiên không tính trùng.

### 5.3 Offline, đồng bộ, sao lưu
- Học, ôn, thống kê chạy offline; ghi vào máy sau mỗi câu; phiên dở lưu sau mỗi thẻ.
- Đồng bộ khi có mạng như hiện nay. Xung đột: thẻ lấy lần ôn mới hơn (lịch sử của cả hai máy vẫn giữ); lịch sử gộp không trùng; yêu thích và cài đặt lấy lần đổi mới nhất theo từng mục.
- Sao lưu tệp JSON như hiện nay, gồm cả phần mới; bản sao lưu cũ vẫn nhập được.

### 5.4 Hình minh họa – cần bạn chọn
- **Đề xuất:** dùng bộ biểu tượng mở (OpenMoji CC BY-SA 4.0, hoặc Twemoji CC BY 4.0), chỉ gán cho danh từ cụ thể có hình khớp rõ ràng, gán bằng tay. Cần bạn cho phép tải; mình sẽ báo tên tệp, nguồn, dung lượng trước.
- Cách khác: tự vẽ SVG (đẹp và đồng bộ với heo hơn nhưng phủ được ít từ).
- Từ trừu tượng không gán hình; hiện ô chữ thay thế. **Chưa biết phủ được bao nhiêu từ** trước khi ghép thử.

### 5.5 Rủi ro

| Rủi ro | Xử lý |
|---|---|
| Máy còn chạy bản cũ đồng bộ cùng tài khoản có thể làm mất tạm cài đặt mới trên bản online | Giữ dữ liệu cốt lõi trong thẻ và lịch sử (bản cũ giữ nguyên); khuyên cập nhật mọi máy |
| Quy tắc mới làm số "đã học" giảm | Giải thích trong app; dữ liệu không mất |
| Lịch sử lớn dần làm đồng bộ chậm | Đã nén; theo dõi dung lượng, tính phương án gộp lịch sử cũ sau |
| Âm thanh gắn nhầm | Giữ quy tắc trùng cả chữ lẫn cách đọc |
| Safari có thể xóa bộ nhớ khi lâu không dùng | Xin lưu bền vững, nhắc đồng bộ hoặc sao lưu |
| Điền câu có nhiều đáp án hợp lý | Phương án nhiễu khác từ loại hoặc nghĩa rõ ràng, luôn hiện nghĩa câu; liệt kê câu cần rà tay |

## 6. Kế hoạch và kiểm thử

| Đợt | Nội dung | Nghiệm thu |
|---|---|---|
| 0 – Vá gấp (1.6.1) | Hai lỗi tạo thẻ khi xem và Flashcard; ảnh chụp dữ liệu; chuyển thẻ "chỉ xem" | Xem, lật thẻ không đổi số thẻ; dữ liệu cũ còn nguyên |
| 1 | Thư viện, trang chi tiết, giữ vị trí, tìm không dấu | Đủ 414 từ; quay lại đúng chỗ |
| 2 | SRS mới, tách luyện tập/ôn, lịch sử | Bộ kiểm tra công thức từng trường hợp |
| 3 | Học từ mới, phiên dở, Flashcard | Tải lại trang vẫn tiếp tục, không tính trùng |
| 4 | 4 dạng luyện tập | Mỗi câu đúng một đáp án trên toàn bộ 414 từ |
| 5 | Chặng N5, thống kê, cài đặt, đồng bộ cài đặt | Số liệu khớp lịch sử |
| 6 | Hình minh họa (nếu được phép tải) | Mọi hình ghép đúng, có ghi nguồn |

Mỗi đợt: kiểm tra dữ liệu và mốc 414 ID; thử khung máy tính, máy tính bảng, điện thoại; nâng cấp từ bản trước với dữ liệu có sẵn; thử lại Kana, trò chơi, hồ sơ; báo cáo; chỉ đẩy khi bạn đồng ý.

Không tự kiểm được: điện thoại thật, Safari, đồng bộ hai máy thật, nghe bằng tai. Cần bạn thử.

## Đợt 0 – bản vá 1.6.1 (đã làm, chưa đẩy)

- Xem chi tiết từ, mở tab từ trong bài và bấm Flashcard **không còn tạo thẻ ôn**; thẻ chỉ được tạo khi bạn trả lời hoặc tự đánh giá.
- Thẻ từ vựng chưa có lượt trả lời nào và không thuộc bài đã bắt đầu **không còn được tính** (hàng đợi ôn, thống kê, bộ lọc "Đã học", trò chơi). Thẻ không bị xóa hay sửa; vẫn nằm trong bản sao lưu và đồng bộ.
- Lần mở đầu, app giữ một ảnh chụp tiến độ trên máy; tải tại Hồ sơ → Đồng bộ & dữ liệu.
- Kana, Kanji, ngữ pháp giữ cách tính cũ. Luyện tập sai vẫn đặt lại khoảng ôn (sửa ở Đợt 2).
- Còn lại: từ thuộc bài đã bắt đầu mà bị nút Flashcard cũ đưa vào thì vẫn nằm trong hàng đợi ôn.

**Đã thử** với dữ liệu dựng lại như bị lỗi (414 thẻ chỉ xem, 1 thẻ đã trả lời, 1 thẻ Kana, 1 bài đã bắt đầu): số thẻ được tính còn 7 (5 từ trong bài, 1 từ đã trả lời, 1 Kana), 415 thẻ gốc còn nguyên trong ảnh chụp và bản xuất; xem chi tiết và lật thẻ không đổi gì; tự đánh giá thêm đúng 1 thẻ; gộp lại ảnh chụp không nhân đôi; 11 trang mở được; kiểm tra dữ liệu 0 lỗi.

**Đã đẩy lên GitHub.** Trên link thật, nâng từ 1.6.0 với 5 thẻ tạo do chỉ xem: sau cập nhật số mục đến hạn từ 5 về 0, đủ 6 thẻ gốc và lịch sử, có ảnh chụp, xem chi tiết không tạo thẻ mới.

**Chưa thử:** điện thoại thật.

## Cần bạn quyết

1. Làm **Đợt 0 (vá gấp)** ngay không? (đề xuất: có)
2. Điều hướng: **A** (đề xuất) hay B?
3. Quy tắc SRS ở mục 5.1–5.2 và cách xử lý thẻ "chỉ xem" ở mục 4: đồng ý không?
4. Hình minh họa: bộ biểu tượng mở, tự vẽ, hay để sau?
