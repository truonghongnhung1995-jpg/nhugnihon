# Đối chiếu đặc tả N5 Master – bản 1.18.0

## Đợt 7 – bản 1.18.0 (2026-12-04, đã đẩy lên link) – bản đối chiếu hiện hành

Trên link thật: nâng cấp 1.17.0 → 1.18.0 giữ dữ liệu mẫu, 176 tệp offline, `tools/test.html` 54/54.

**Chưa đủ điều kiện nghiệm thu N5.** Còn thiếu: rà soát tiếng Nhật, thiết bị thật, Firebase thật, âm người bản ngữ cho câu, đối chiếu số câu đề thi. Điều kiện từng mục: `CAN-NGUOI-HOAC-THIET-BI.md`.

Chi tiết: `CHANGELOG.md`, `BAO-CAO-KIEM-THU-1.18.0.md`, `BAO-CAO-RA-SOAT-NGON-NGU.md`, `MA-TRAN-N5.csv` (1.341 dòng, không còn từ vựng chưa gắn bài hoặc chủ đề; bảng chia động từ, tính từ vẫn chưa gắn).

| Mục | Trạng thái | Còn thiếu |
|---|---|---|
| IV Vòng học | Đã nâng cấp một phần | Chưa tách đủ 8 mức nắm kiến thức |
| V Giáo trình | Đạt phần liên kết (kiểm tự động) | 421 từ trong bài bắt buộc, 414 từ ở chủ đề tự chọn: học hết lộ trình **chưa** buộc học đủ 835 từ; phân chủ đề chưa được giáo viên duyệt; bảng chia từ chưa gắn bài |
| VI Kana | Đã có, đạt (bản trước) | |
| VII Kanji | Đã nâng cấp | Chưa rà |
| VIII Từ vựng | Đạt số lượng (835), phủ 692/700 dòng danh sách tham khảo | Chưa rà; hình cho từ mới |
| IX Ngữ pháp | Đã nâng cấp | Chưa rà |
| X Nghe | Đạt số lượng | Chất lượng: giọng máy, nhiều bài theo mẫu; đợt này chỉ thêm dạng câu nghe trong đề thi |
| XI Nói | Đã nâng cấp | **Micro thật chưa kiểm** |
| XII Đọc | Đạt số lượng (41) | Chưa rà |
| XIII Viết | Đã nâng cấp (thêm đáp án tương đương) | Không chấm được mọi cách nói; người học tự đối chiếu |
| XIV Hội thoại | Đạt số lượng (21) | Chưa rà |
| XV SRS, XVI Lỗi sai | Đạt trong kiểm thử | Lọc lỗi theo chủ đề |
| XVII Trò chơi | Đạt (bản trước) | |
| XVIII Thi thử | Đã đủ dạng câu chính; 5 bộ, 91–95 câu, 20 + 40 + 30 phút; điểm là điểm luyện tập, không quy đổi điểm JLPT | **Chưa đạt**: số câu từng dạng chưa đối chiếu chính thức; câu nghe không có tranh, giọng máy; độ khó, đáp án chưa rà |
| XIX–XXII | Đạt trong kiểm thử | |
| XXIII UI/UX | Đạt kiểm tự động | Người dùng thật, trình đọc màn hình, thiết bị thật |
| XXIV Dữ liệu | Đạt: có phiên bản từng mục, giữ nguyên mã và tiến độ | |
| XXV Offline | Đạt trong Edge không giao diện (nâng cấp 1.17.0 → 1.18.0) | Thiết bị thật |
| XXV Đồng bộ | Đạt với Firebase giả | **Chưa kiểm Firebase thật, hai thiết bị** |
| XXVI Bảo mật | Đã thêm CSP, kiểm hồi quy đạt | Đăng nhập thật dưới CSP; Rules chưa đối chiếu |
| XXVII Kiểm định | Đạt phần tự động | **Rà ngôn ngữ: chưa đạt** |
| Âm người bản ngữ cho câu, hội thoại | **Chưa đạt** | Giấy phép, cho phép tải, hoặc người thu âm |
| XXX Bàn giao | Có ZIP, changelog, ma trận, báo cáo | Chưa đủ điều kiện nghiệm thu |

---

# Lịch sử (bản 1.17.0 trở về trước)
## Đợt 6 – bản 1.17.0 (2026-12-04)

Đã đẩy lên mạng. Trên link thật: nâng cấp từ 1.14.0 giữ nguyên dữ liệu mẫu, 171 tệp offline, `tools/test.html` 47/47.

**Chưa đủ điều kiện nghiệm thu N5**: còn các mục cần người rà, thiết bị thật và âm thanh người thật.

### Thêm
- Đọc **41** bài; nghe **111** bài có câu hỏi (21 tình huống, 78 bài nghe, trong đó 62 theo mẫu câu, 12 hội thoại trò chơi) và 23 hội thoại trong bài học; **21** tình huống hội thoại.
- Từ vựng **828**; ngữ pháp **66** mẫu (thêm 15, ba bài L2-27 đến L2-29), 11 mục phân biệt mẫu dễ nhầm và lỗi hay mắc.
- Thi thử: 5 bộ, 20 + 40 + 30 phút, khoảng 80 câu mỗi bộ, 50 câu điền từ đáp án nhiễu cố định.
- Điều hướng điện thoại: Trang chủ, Học, Luyện tập, Ôn tập, Tôi; máy tính giữ thanh bên, thêm Ôn tập.
- Sửa lỗi phát hiện khi kiểm: trang Ngữ pháp hỏng do công thức mẫu mới khai báo sai (chưa từng lên mạng).

### Kiểm thử
| Việc | Kết quả |
|---|---|
| `tools/test.html` | 47/47, gồm mở mọi trang, mọi bài học, mọi bài đọc, nghe, hội thoại |
| 27 trang × sáng, tối × 375, 768, 1280 px | Không tràn ngang, không lỗi mở trang |
| Tên cho nút và liên kết, nhãn ô nhập, ảnh có mô tả, tương phản chữ (31 trang ở 375 px) | Không thấy lỗi (tương phản đo lại khi tắt hiệu ứng chuyển màu) |
| Nâng cấp service worker **1.14.0 → 1.17.0** trong Edge không giao diện, rồi tắt máy chủ | Dữ liệu mẫu còn nguyên, 21 trang mở được, học và tải lại vẫn lưu, 171 tệp |
| Nhập dữ liệu chứa mã độc | Không chạy |

**Chưa kiểm:** iPhone, Android, máy tính bảng thật, trình đọc màn hình, giọng đọc thật, micro thật, Firebase thật, hai thiết bị, Rules trên Firebase.

### Trạng thái theo mục
| Mục | Trạng thái | Còn thiếu |
|---|---|---|
| IV Vòng học | Đã nâng cấp một phần | Chưa tách đủ 8 mức nắm kiến thức |
| V Giáo trình | Chưa đạt | Rà ngôn ngữ; 407 từ và bảng chia từ chưa gắn bài, chủ đề; đối chiếu độ bao phủ chỉ theo danh sách tham khảo |
| VI Kana | Đã có, đạt (bản trước) | |
| VII Kanji | Đã nâng cấp | Bộ thủ, chữ dễ nhầm đã có; chưa rà |
| VIII Từ vựng | Đạt số lượng (828) | Chưa rà; chủ đề, hình cho từ mới |
| IX Ngữ pháp | Đã nâng cấp | Chưa rà; bài sửa lỗi sai, tự đặt câu chấm tự động |
| X Nghe | Đạt số lượng (111) | Phần lớn theo mẫu; giọng máy; nghe chọn hình chỉ ở mức từ |
| XI Nói | Đã nâng cấp, chưa kiểm micro thật | |
| XII Đọc | Đạt số lượng (41) | Chưa rà |
| XIII Viết | Đã nâng cấp một phần | Đáp án tương đương chỉ một số dạng |
| XIV Hội thoại | Đạt số lượng (21) | Chưa rà |
| XV SRS | Đạt trong kiểm thử | |
| XVI Lỗi sai | Đạt trong kiểm thử | Lọc theo chủ đề |
| XVII Trò chơi | Đạt (bản trước), thêm hai dạng hình | |
| XVIII Thi thử | **Chưa đạt** | Chưa đối chiếu số câu từng dạng (trang jlpt.jp đang bảo trì); chưa đủ mọi dạng câu; chưa rà độ khó, đáp án |
| XIX Từ điển | Đạt phạm vi trong app | Không phải từ điển đầy đủ |
| XX Gia sư | Đạt (bản trước, thêm lỗi sai) | |
| XXI, XXII Trang chủ, thống kê | Đạt trong kiểm thử | |
| XXIII UI/UX | Đã nâng cấp, đạt kiểm tự động | Chưa thử người dùng, trình đọc màn hình, thiết bị thật |
| XXIV Dữ liệu | Đạt một phần | Phiên bản nội dung từng mục |
| XXV Offline | Đạt trong Edge không giao diện | Thiết bị thật |
| XXV Đồng bộ | Đạt với Firebase giả | **Chưa kiểm Firebase thật** |
| XXVI Bảo mật | Đạt một phần | Chưa có Content-Security-Policy; Rules chưa đối chiếu |
| XXVII Kiểm định | Đạt phần tự động | Rà ngôn ngữ: chưa đạt |
| Âm thanh người bản xứ cho câu, hội thoại | **Chưa đạt** | Cần cho phép tải TALPCo hoặc người thu âm |
| XXX Bàn giao | Chưa đủ điều kiện | Có ZIP, ma trận, changelog, kiểm thử, `BAO-CAO-RA-SOAT-NGON-NGU.md`, `PHIEU-THU.md` |

---

# Lịch sử (bản 1.16.0 trở về trước)

## Đợt 5 – bản 1.16.0 (2026-12-04, nhánh `n5-master`, **chưa đẩy**)
- Thêm **326 từ** (mã `n5x-001` đến `n5x-326`) sau khi người dùng duyệt mẫu 20 từ: tổng **740 từ**. 414 từ gốc, mã và nội dung giữ nguyên.
- Chọn từ danh sách N5 cộng đồng (700 dòng); mọi cặp chữ – cách đọc khớp danh sách và JMdict, trừ 明るい (danh sách ghi sai là 明い, mình sửa). Bỏ các dòng trùng, ghi sai hoặc nghĩa không rõ.
- Nghĩa tiếng Việt, câu ví dụ: soạn cho app, **chưa được người bản ngữ rà soát**. Romaji tạo tự động; trợ từ đứng sau chữ kana đôi khi viết dính (ví dụ `tomodachini`).
- Từ mới **chưa gắn vào bài học** (để không đổi nội dung bài đã có): 328/740 từ chưa có bài, chủ đề. Chưa có hình, chưa kiểm tệp thu âm cho từ mới (không có tệp thì đọc giọng máy).
- Mục tiêu 800–1.000 từ: **chưa đạt** (740).
- Kiểm thử: `tools/test.html` 45/45 (mã không trùng, không trùng chữ + cách đọc, ví dụ có cách đọc cho mọi chữ Hán, romaji mẫu). Thư viện 740 từ mở khoảng 0,2 giây trên máy thử; 167 tệp offline tải được. Chưa kiểm trên điện thoại.

## Đợt 4 – bản 1.15.0 (2026-12-04, nhánh `n5-master`, **chưa đẩy**; link đang chạy 1.14.0)

Theo phương án đã duyệt (`PHUONG-AN-HOAN-THIEN-N5.md`). **Đặc tả vẫn chưa hoàn thành.**

| Mã | Việc | Trạng thái |
|---|---|---|
| A1 | Thi thử thiếu phần nghe không còn bị tính đạt | Đã sửa, đạt |
| A2 | Bỏ nghĩa tiếng Việt trong câu điền từ; 40 câu đáp án nhiễu soạn sẵn | Đạt tự động; **chưa được rà ngôn ngữ** |
| A3 | Số lần đúng, sai, quên tính đủ từ lịch sử hai máy | Đạt trong kiểm thử |
| A4 | Ghi đè bản online khi xác nhận (tải bản cũ trước) | Đạt với Firebase giả; chưa thử thật |
| A5 | Ghi và thống kê dạng trả lời (nhận diện, ghép, tự nhớ, vận dụng, tự đánh giá, có gợi ý) | Đạt |
| A6 | Kế hoạch ngày đổi theo mục đến hạn, lỗi sai | Đạt |
| A7 | Nhìn hình đoán từ, nghe chọn hình | Đạt (giọng giả lập) |
| A8 | Shadowing: nghe, ghi âm, nghe lại | Đạt với nguồn âm giả lập; **micro thật chưa kiểm** |
| A9 | Dịch: chấp nhận bỏ わたしは, じゃ = では, kana hoặc chữ Hán, romaji | Đạt một phần: chỉ các dạng này |
| A10 | Thêm đọc, nghe, hội thoại | **Chưa làm** |
| A11 | Bảo mật | Thử nhập dữ liệu chứa mã độc, mở 10 trang: không chạy; không thấy khóa bí mật hay email trong mã. **Chưa có Content-Security-Policy; Rules trên Firebase chưa đối chiếu** |
| A12 | Offline, cập nhật, chuyển đổi | **Đạt** trong Edge không giao diện: cài 1.11.2 → cập nhật service worker lên 1.15.0 → tắt máy chủ → 21 trang mở được, học và tải lại vẫn giữ dữ liệu. Chưa kiểm trên điện thoại |
| A13 | Trợ năng, máy tính bảng | **Chưa làm** |

**Thêm sau khi được cho tải dữ liệu:** bộ thủ cho 105 Kanji (số bộ từ KANJIDIC2, tên bộ soạn riêng, chưa rà) và 13 nhóm chữ dễ nhầm trong trang chi tiết. Danh sách từ N5: 700 dòng, 353 chưa có trong app, 340 khớp JMdict; **mẫu 20 từ ở `MAU-20-TU-N5.md` chờ duyệt, chưa thêm vào app**. Kiểm thử sau bước này: 44/44.

**Kiểm thử:** `tools/test.html` 43/43. 10 trang ở 375 px sáng và tối không tràn ngang.

**Nguồn từ vựng:** trang gốc tanos.co.uk không mở được từ máy này (không phân giải tên miền). Bản chuyển đổi trên GitHub `Bluskyo/JLPT_Vocabulary` (mã MIT; kho ghi dữ liệu của Jonathan Waller, CC BY) là nguồn gián tiếp.

---

# Lịch sử các đợt trước

Ngày 2026-12-04. **Đặc tả chưa hoàn thành.** Đợt này làm xong nhóm P0 mục 1–3 và phần Sổ tay lỗi sai của mục 7. Bản 1.12.0 **đã đẩy lên mạng ngày 2026-12-04** theo yêu cầu. Sau khi đẩy: link chạy 1.12.0, lưu đủ 155 tệp offline, làm sai trong bài tập hiện trong sổ tay; nâng cấp từ mã 1.11.2 lên 1.12.0 tại máy với dữ liệu mẫu giữ nguyên bài học, thẻ ôn, lịch sử, thời gian, yêu thích (gộp lại hai lần không nhân đôi).

## Đợt 3 – bản 1.14.0 (2026-12-04, đẩy lên cùng 1.13.0)

**Đặc tả vẫn chưa hoàn thành.** Mục 6 bên dưới được thay bằng bảng trạng thái ở đây. Sau khi đẩy: nâng cấp từ 1.12.0 trên link (dữ liệu mẫu) giữ nguyên, lưu 160 tệp offline, `tools/test.html` trên link 34/34.

**Thêm**
- **Thi thử** (`#exam`): 5 bộ rút gọn không trùng câu, mỗi bộ 3 phần (12, 25, 10 phút), không gợi ý, tự nộp khi hết giờ, phần nghe mỗi đoạn một lần, lưu bài dở, kết quả theo phần và xem lại. Câu điền từ có nghĩa tiếng Việt để tránh nhiều đáp án đúng.
- **Chia từ** (`#drill`): 28 động từ, 17 tính từ. **Dịch và viết** (`#compose`): dịch Việt–Nhật, 6 đề viết có bài mẫu, tự đối chiếu.
- **Tra cứu** (`#search`): từ, Kanji, ngữ pháp, Kana trong app.
- Trang chủ: **Hôm nay nên làm**. Hồ sơ: tỉ lệ đúng 4 tuần, tỉ lệ nhớ khi ôn, mục đến hạn 7 ngày.
- Thêm 8 bài đọc (tổng 23), 16 bài nghe (tổng 41 bài có câu hỏi, 20 hội thoại chỉ nghe).
- Điện thoại: thanh dưới còn 5 mục; Gia sư AI mở từ lối tắt ở Trang chủ. Prompt gia sư kèm lỗi sai gần đây.

**Kiểm thử:** `tools/test.html` 34/34. Trên màn hình (Chromium trong ứng dụng Claude): 23 trang ở 375 px sáng và tối, 9 trang ở 1280 px, không tràn ngang, không lỗi; thi thử: chọn đáp án, tải lại trang vẫn còn, hết giờ tự sang phần, hủy, nghe một lần (**giọng giả lập**); chia từ, dịch, viết, tra cứu, gợi ý, sổ lỗi sai.
**Chưa kiểm:** giọng đọc thật, micro, iPhone, Android, máy tính bảng, Firebase thật, hai thiết bị, offline trên thiết bị thật, trình đọc màn hình.

| Mục | Trạng thái | Còn thiếu |
|---|---|---|
| IV Vòng học | Chưa đạt | Chưa phân biệt đủ 8 mức nắm kiến thức |
| V Giáo trình | Chưa đạt | Từ vựng 414/800–1.000; chưa đối chiếu độ bao phủ ngữ pháp; chưa rà ngôn ngữ |
| VI Kana | Đã có, đạt (bản trước) | |
| VII Kanji | Chưa đạt | Bộ thủ, chữ dễ nhầm đầy đủ |
| VIII Từ vựng | Chưa đạt | Số lượng, chủ đề, quan hệ cách đọc |
| IX Ngữ pháp | Đã nâng cấp một phần, chưa đạt | Sửa lỗi sai, lỗi người Việt hay mắc, phân biệt mẫu |
| X Nghe | Chưa đạt | 41/60–100 bài; nghe chọn hình; âm người thật |
| XI Nói | Chưa đạt | Shadowing riêng; kiểm micro thật |
| XII Đọc | Chưa đạt | 23/40–60 |
| XIII Viết | Đã nâng cấp, chưa kiểm trên thiết bị | |
| XIV Hội thoại | Chưa đạt | 13/20–30 |
| XV SRS | Đạt trong kiểm thử | Phân biệt đoán |
| XVI Lỗi sai | Đã nâng cấp, đạt | Lọc theo chủ đề |
| XVII Trò chơi | Đạt (bản trước) | Trò dùng hình |
| XVIII Thi thử | Chưa đạt | 5 bộ mới ở dạng rút gọn, chưa đủ dạng câu đề thật, chưa được rà |
| XIX Từ điển | Chưa đạt | Chỉ tra dữ liệu trong app |
| XX Gia sư | Đã nâng cấp, đạt | |
| XXI Dashboard | Đã nâng cấp, đạt | Điều chỉnh kế hoạch 30 phút theo năng lực còn đơn giản |
| XXII Thống kê | Đã nâng cấp, đạt trong kiểm thử | |
| XXIII UI/UX | Chưa đạt | Nhóm điều hướng theo đặc tả; rà trợ năng |
| XXIV Dữ liệu | Đạt một phần | Phiên bản nội dung từng mục |
| XXV Offline, đồng bộ, sao lưu | Chưa kiểm thử trên thiết bị thật | |
| XXVI Bảo mật | Chưa kiểm thử | Rà XSS, Firestore Rules |
| XXVII Kiểm định | Đạt phần tự động | Rà ngôn ngữ |
| XXIX Nghiệm thu | Chưa đạt | |
| XXX Bàn giao | Chưa đạt | Có mã nguồn ZIP, báo cáo này; thiếu rà soát tiếng Nhật |

## 0. Đợt 2 – bản 1.13.0

**Thêm**
- **Đọc hiểu** (`#read`): 15 đoạn (3 cũ, 12 mới theo chủ đề), bật tắt furigana, nghe, bản dịch mở khi bấm, từ trong kho chạm để xem, câu hỏi có dẫn chứng.
- **Luyện nghe** (`#listen`): 13 hội thoại tình huống và 12 hội thoại ngắn có câu hỏi, 20 hội thoại trong bài học (nghe và đối chiếu), chép chính tả từ 388 câu ví dụ; tốc độ 0.7, 0.9, 1; lời thoại ẩn đến khi bấm.
- **Hội thoại** (`#talk`): 13 tình huống có bối cảnh, ghi chú lịch sự, đóng vai tự đánh giá.
- Câu sai ở đọc, nghe vào Sổ tay lỗi sai và luyện lại được. Mở bản dịch hoặc lời thoại được ghi là có gợi ý.
- **Khung rà soát:** `MA-TRAN-N5.csv` liệt kê 598 mục (414 từ, 105 Kanji, 51 mẫu, 15 bài đọc, 13 hội thoại) với cấp độ, bài đầu tiên, điều kiện, nguồn, trạng thái. **Mọi mục đều ghi chưa được người bản ngữ rà soát.** Tạo lại bằng `tools/matrix.html`. 2 từ chưa gắn bài.
- Bộ kiểm dữ liệu thêm: chữ Hán phải kèm cách đọc, câu hỏi đủ 3 lựa chọn khác nhau, dẫn chứng có trong bài, bài liên quan tồn tại.

**Dữ liệu:** chỉ thêm `data/skills-n5.js`; không đổi dữ liệu học. Câu đã đọc, nghe nằm trong lịch sử (`src` dạng `read:R01#0`, `listen:C01#0`).

**Kiểm thử:** `tools/test.html` 29/29 đạt; 157 tệp offline tải được. Trên màn hình 375 px, sáng và tối: danh sách và trang chi tiết đọc, nghe, hội thoại, đóng vai, chép chính tả (**giọng đọc giả lập** vì khung thử không có giọng Nhật), sổ tay lỗi sai: không lỗi, không tràn ngang.
**Chưa kiểm:** âm thanh thật, điện thoại, máy tính bảng, cập nhật offline của 1.13.0.

**So với mục tiêu:** đọc 15/40–60; nghe 25 bài có câu hỏi (cộng 20 hội thoại chỉ nghe và chép chính tả)/60–100; tình huống 13/20–30. Cả ba **chưa đạt**.

## 1. Điểm khôi phục
- Thẻ git `baseline-truoc-n5-master` (trước mọi thay đổi của đợt này); nhánh `main` giữ nguyên.
- ZIP mã nguồn trước khi sửa: `claude/Nhật/sao-luu/nhugnihon-1.11.2-truoc-n5.zip`.

## 2. Changelog 1.12.0

**Dữ liệu và đồng bộ**
| Lỗi hoặc nguy cơ | Cách sửa |
|---|---|
| Hai máy gửi cùng lúc có thể ghi đè bản online | Ghi bằng giao dịch Firestore, kiểm mã phiên bản; lệch thì tải về, gộp, gửi lại (tối đa 3 lần) |
| Bản online nhiều phần có thể bị ghép lẫn | Kiểm mã từng phần; lệch thì dừng, không ghi đè |
| Tệp hoặc bản online có bản ghi lặp bị nhân đôi | Mỗi sự kiện mới có mã riêng `eid`; gộp theo mã |
| Thẻ ôn học trên hai máy: thẻ mới hơn che mất lần quên | Gộp thẻ: giữ số lần quên, sai lớn nhất và lịch ôn sớm hơn |
| Thời gian học hai máy trong một ngày bị đếm thiếu | Lưu khoảng thời gian học; hợp nhất, trùng giờ chỉ tính một lần |
| Kết quả đầu vào mới hơn không thay được bản cũ | Giữ bản làm sau |
| Nhập tệp sai không quay lại được | Tự lưu trước khi nhập; nút **Hoàn tác lần nhập** |

**Chức năng mới:** Sổ tay lỗi sai (`#mistakes`): lưu câu hỏi, câu trả lời, đáp án, giải thích, kỹ năng, nguồn, số lần sai, trạng thái; lọc theo trạng thái, loại kiến thức, nguồn; luyện lại; ẩn và hiện lại.

**Khác:** sau khi nhập tệp, ở lại trang Đồng bộ & dữ liệu; hộp nhập tệp hiện phiên bản dữ liệu; thêm trang kiểm thử `tools/test.html`.

## 3. Cấu trúc dữ liệu thêm mới
| Trường | Nội dung |
|---|---|
| `events[].eid` | Mã riêng của sự kiện |
| `events[].m` | Chỉ ở câu sai: `ask, show, picked, correct, why, kind` |
| `kv.sessions` | `{ngày: [[loại, bắt đầu, kết thúc]]}` |
| `kv.mistakeLog` | `{khóa lỗi: {hide, t}}` |
| `kv "truoc-khi-nhap"` | Bản lưu trước lần nhập gần nhất, chỉ trên máy |

**Chuyển đổi:** không cần đổi dữ liệu cũ; trường mới chỉ được thêm. IndexedDB vẫn phiên bản 1, tệp sao lưu vẫn `schema: 1`. Bản cũ đọc được tệp mới (bỏ qua trường lạ).
**Quay lại bản cũ:** đưa lại mã 1.11.2; dữ liệu học vẫn dùng được.

**Giới hạn còn lại của đồng bộ**
- Máy chưa cập nhật vẫn ghi theo cách cũ: cần cập nhật mọi máy.
- Hai máy cùng trả lời đúng một thẻ khi chưa đồng bộ: số lần đúng lấy số lớn hơn, không cộng.
- Thời gian học ghi trước 1.12.0 không có khoảng, gộp theo số lớn hơn.
- Sổ lỗi sai: lỗi ghi trước 1.12.0 không có câu trả lời đã chọn.
- Hoàn tác khi đang đăng nhập: dữ liệu đã gửi lên có thể được gộp trở lại.

## 4. Kiểm thử đợt này
Môi trường: Windows, trình duyệt Chromium trong ứng dụng Claude, máy chủ tại máy.

| Việc | Kết quả |
|---|---|
| `tools/test.html`: dữ liệu, gộp, thẻ ôn, thời gian, sao lưu, đồng bộ với **Firebase giả trong bộ nhớ**, lỗi sai | 25/25 đạt |
| Làm sai trong bài tập và trò chơi Mưa chữ, mở sổ tay, tải lại trang, luyện lại, ẩn | Đạt |
| Nhập tệp (gộp) rồi hoàn tác | Đạt |
| 10 trang ở 375 px, sáng và tối; sổ tay ở 1280 px | Không tràn ngang, không lỗi mở trang |
| Kiểm tra giáo trình | 0 lỗi, 14 cảnh báo cấp độ từ |
| 155 tệp offline, 283 tệp âm thanh | Tải được đủ |
| Tìm khóa bí mật trong `js/`, `data/` theo mẫu thường gặp | Không thấy |

**Chưa kiểm:** Firebase thật; hai thiết bị thật; iPhone, Android; offline và cập nhật service worker ở bản này (khung thử không đăng ký được); micro, giọng đọc thật; các trò chơi khác ngoài Mưa chữ với sổ lỗi sai.

## 5. Ma trận giáo trình N5 hiện có

| Nội dung | Hiện có | Mục tiêu đặc tả | Đánh giá |
|---|---:|---:|---|
| Kana | 221 | đầy đủ | Đã có |
| Kanji | 105 (đủ từ ví dụ và nét) | 100–120 | Đạt số lượng, chưa rà ngôn ngữ |
| Từ vựng | 414 (345 gắn N5, 7 N4, 62 khác); 327 từ nằm trong bài N5 | 800–1.000 | Chưa đạt |
| Ngữ pháp | 51 mẫu, mỗi mẫu 1–2 ví dụ | bao phủ N5 | Chưa đối chiếu độ bao phủ |
| Bài đọc | 3 đoạn | 40–60 | Chưa đạt |
| Nghe | 20 khối hội thoại, 8 câu bài nghe, 12 hội thoại trò chơi | 60–100 bài | Chưa đạt |
| Hội thoại theo chủ đề | rải trong bài và trò chơi | 20–30 | Chưa đạt |
| Thi thử | 1 bộ (50 câu, 40 phút), chưa tách 3 phần | 5 bộ theo cấu trúc JLPT | Chưa đạt |
| Âm người bản xứ | 283 tệp từ ghép; 232 từ vựng dùng được | | Câu, hội thoại dùng giọng máy |

| Bài | Tên | Từ | Kanji | Ngữ pháp | Câu soạn sẵn | Hội thoại |
|---|---|---:|---:|---:|---:|---:|
| L2-01 | Tự giới thiệu | 20 | 6 | 5 | 2 | 1 |
| L2-02 | Đây là gì? Của ai? | 23 | 4 | 3 | 2 | 1 |
| L2-03 | Số đếm, giá tiền, nơi chốn | 24 | 14 | 2 | 2 | 1 |
| L2-04 | Giờ giấc | 18 | 7 | 2 | 2 | 1 |
| L2-05 | Ngày, thứ, tháng | 17 | 9 | 2 | 2 | 1 |
| L2-07 | Một ngày của tôi | 12 | 3 | 3 | 2 | 1 |
| L2-08 | Đi lại | 16 | 8 | 3 | 2 | 1 |
| L2-09 | Ăn uống và mua sắm | 22 | 8 | 2 | 2 | 1 |
| L2-10 | Rủ rê và hẹn gặp | 15 | 4 | 3 | 2 | 1 |
| L2-12 | Tính từ | 17 | 8 | 3 | 2 | 1 |
| L2-13 | Thời tiết và so sánh | 17 | 4 | 4 | 2 | 1 |
| L2-14 | Sở thích và lý do | 15 | 3 | 3 | 2 | 1 |
| L2-15 | Có gì, ở đâu | 20 | 10 | 2 | 2 | 1 |
| L2-16 | Thiên nhiên và cách đếm | 18 | 6 | 1 | 2 | 1 |
| L2-18 | Thể て và lời nhờ | 15 | 6 | 2 | 2 | 1 |
| L2-19 | Gia đình và việc đang làm | 19 | 5 | 2 | 2 | 1 |
| L2-20 | Thể ない và điều không nên | 14 | 0 | 2 | 2 | 1 |
| L2-21 | Mong muốn | 12 | 0 | 3 | 2 | 1 |
| L2-22 | Trước và sau | 14 | 0 | 4 | 2 | 1 |
| L2-24 | Đọc hiểu | – | – | – | 7 | – |
| L2-25 | Nghe hiểu | – | – | – | 8 | 1 |

Kiểm tra chương: L2-06, 11, 17, 23 (30 câu). Thi thử: L2-26.

**Rà soát tiếng Nhật:** chưa thực hiện trong đợt này. Ví dụ, hội thoại, bài đọc do app soạn **chưa được người bản ngữ rà soát**. Mục kiến thức chưa có trường nguồn tham khảo và trạng thái rà soát.

## 6. Trạng thái theo từng mục đặc tả
“Đạt (bản trước)” nghĩa là đã kiểm ở bản trước, đợt này không kiểm lại toàn bộ.

| Mục | Hạng mục | Trạng thái | Còn thiếu |
|---|---|---|---|
| IV | Vòng học, mức độ nắm kiến thức | Chưa đạt | Mới có 4 mức theo khoảng cách ôn |
| V | Giáo trình, ma trận, cấu trúc bài | Chưa đạt | Ma trận mới ở mức số lượng; thiếu nguồn, điều kiện, trạng thái rà soát; bổ sung nội dung |
| VI | Kana | Đã có, đạt (bản trước) | Chế độ kiểm tra toàn bảng chưa kiểm lại |
| VII | Kanji | Chưa đạt | Bộ thủ, chữ dễ nhầm cho mọi chữ |
| VIII | Từ vựng | Chưa đạt | Số lượng; chủ đề cho mọi từ; quan hệ nhiều cách đọc |
| IX | Ngữ pháp | Chưa đạt | Chia động từ, tính từ, sửa lỗi, dịch, tự đặt câu; lỗi người Việt hay mắc |
| X | Nghe | Chưa đạt | Trung tâm Nghe, chính tả, đủ số bài |
| XI | Nói | Chưa đạt | Shadowing, đóng vai |
| XII | Đọc | Chưa đạt | 37 bài trở lên |
| XIII | Viết | Chưa đạt | Viết câu, dịch Việt–Nhật, viết đoạn ngắn |
| XIV | Hội thoại | Chưa đạt | Đủ tình huống, đóng vai |
| XV | SRS | Đã nâng cấp (gộp), đạt trong kiểm thử | Phân biệt đoán; đề xuất giảm bài mới khi tồn đọng |
| XVI | Sổ tay lỗi sai | Đã nâng cấp, đạt | Lọc theo chủ đề; phân loại kiểu lỗi |
| XVII | Trò chơi | Đạt (bản trước) | Hai trò dùng hình; mô tả mục tiêu giáo dục |
| XVIII | Kiểm tra, thi thử | Chưa đạt | 5 bộ đề, 3 phần, thời gian đúng dạng thi |
| XIX | Từ điển | Chưa đạt | Tra chung Kanji, ngữ pháp, Kana |
| XX | Gia sư (prompt) | Đạt (bản trước) | Thêm ngữ cảnh lỗi sai từ sổ tay |
| XXI | Dashboard | Chưa đạt | Đề xuất theo lượng ôn và điểm yếu |
| XXII | Thống kê | Chưa đạt | Xu hướng, tỉ lệ nhớ |
| XXIII | UI/UX | Chưa đạt | Mobile 4–5 mục (hiện 6); nhóm Ôn tập, Kiểm tra; rà trợ năng |
| XXIV | Kiến trúc dữ liệu | Đạt một phần | Phiên bản nội dung cho mỗi mục |
| XXV.1 | Offline | Chưa kiểm thử | Kiểm trên thiết bị, quản lý dung lượng |
| XXV.2 | Đồng bộ | Đã nâng cấp, đạt với Firebase giả | Chưa kiểm Firebase thật, hai thiết bị |
| XXV.3 | Sao lưu, khôi phục | Đã nâng cấp, đạt | |
| XXVI | Bảo mật | Chưa kiểm thử | Mới tìm khóa bí mật; chưa rà XSS, Rules |
| XXVII | Kiểm định nội dung | Đạt một phần | Rà ngôn ngữ; trạng thái rà soát |
| XXIX | Tình huống nghiệm thu | Chưa đạt | Xem mục 4 |
| XXX | Bàn giao | Chưa đạt | Chỉ bàn giao khi các mục trên xong |
| P2 | AI trực tiếp, chấm phát âm, nhận chữ viết | Không áp dụng | Đặc tả xếp chưa bắt buộc |

## 7. Việc tiếp theo, theo thứ tự P0
1. Khung rà soát: nguồn tham khảo, chủ đề, điều kiện, trạng thái rà soát cho mỗi mục.
2. Nội dung: đọc, nghe, hội thoại soạn từ kiến thức đã có, gắn “chưa rà soát”; mở rộng từ vựng theo từng đợt có nguồn đối chiếu.
3. Trung tâm Nghe, Đọc, Viết, Nói và bài luyện ngữ pháp dạng sản sinh.
4. Thi thử: khung 3 phần, đối chiếu cấu trúc JLPT hiện hành, rồi làm đủ 5 bộ.
5. SRS phần còn lại, dashboard, thống kê, điều hướng.

## 8. Điều không tự giải quyết được
- Rà soát tiếng Nhật ở mức người bản ngữ: cần người rành tiếng Nhật.
- Âm thanh người bản xứ cho câu, hội thoại: chưa có nguồn miễn phí được xác nhận quyền dùng. Phương án thay: giọng máy, ghi rõ.
- Thử thiết bị thật, đồng bộ tài khoản thật: cần bạn.
