# Báo cáo bản 1.19.0: đối chiếu đặc tả tối ưu sản phẩm, kiểm thử, hiệu năng, bảo mật (2026-12-04)

**Đặc tả chưa hoàn thành.** Đợt này làm một phần giai đoạn A và giai đoạn B. Chưa nghiệm thu N5.

## 1. Đối chiếu yêu cầu
Trạng thái: Đạt · Đạt một phần · Chưa đạt · Chưa kiểm thử · Chờ điều kiện · Không áp dụng. "Đạt" nghĩa là đạt trong kiểm thử tự động và xem trên trình duyệt tại máy.

| Mục | Hạng mục | Trạng thái | Ghi chú |
|---|---|---|---|
| 2 | Nguyên tắc bảo toàn dữ liệu, mã, font, biểu tượng | Đạt | Nâng cấp 1.18.0 → 1.19.0 giữ dữ liệu mẫu |
| 5 | Rà soát chức năng trước khi sửa | Đạt | `BAO-CAO-RA-SOAT-CHUC-NANG.md` |
| 6.1, 6.2 | Ma trận, phân loại | Đạt một phần | 352 từ cốt lõi trong bài, 414 cốt lõi theo chủ đề (vào kế hoạch ngày sau khi xong bài liên quan), 62 bổ trợ, 7 vượt cấp. Chưa xếp mục "tự chọn" cho từ; mục tiêu, kỹ năng ghi theo loại, chưa riêng từng mục |
| 6.3 | Kiểm định ngôn ngữ | Chờ điều kiện | Phiếu 1.752 dòng; chưa ai đủ chuyên môn rà |
| 7 | Smart Learning Coach | Đạt một phần | Mục tiêu học chỉ có N5; chủ đề yêu thích chưa dùng |
| 8 | Memory Lab | Đạt | Ngưỡng chưa kiểm chứng với người học |
| 9 | Error Intelligence | Đạt một phần | Nhóm lỗi suy từ đáp án; "diễn đạt thiếu tự nhiên" chỉ có tự đánh giá; từ gần nghĩa nhận theo chữ chung trong nghĩa |
| 10 | Learning Recovery | Đạt | |
| 11–13 | Kana, Kanji, từ vựng | Đạt một phần | Giữ bản trước, thêm năng lực nhiều chiều; câu ví dụ riêng cho Kanji, từ liên quan chưa làm |
| 14.1 | Ngữ pháp | Đạt một phần | Chưa thêm mức lịch sự, hội thoại liên quan cho từng mẫu |
| 14.2 | Sentence Lab | Đạt một phần | 5 mẫu; chọn thành phần, ghép bằng chạm, gõ, tìm câu đúng. **Chưa có kéo thả**; chưa có thể て, câu hỏi; câu chưa được rà |
| 15–20 | Nghe, nói, đọc, viết, hội thoại, từ điển | Đạt một phần | Giữ nguyên bản 1.18.0; chưa làm phần mới (giai đoạn C) |
| 21–22 | Knowledge Map, Real-life Challenge | Chưa đạt | Giai đoạn C |
| 23 | Immersion Mode | Chưa đạt | Giai đoạn E |
| 24–25 | Piggy World, Adaptive Game Engine | Chưa đạt | Giai đoạn D; cần chốt phong cách đồ họa trước |
| 26 | AI Tutor | Đạt (bản trước) | Prompt cho chatbot ngoài |
| 27 | JLPT | Đạt một phần | Giữ 1.18.0; số câu từng dạng chưa đối chiếu |
| 28 | UI/UX | Đạt một phần | Mục mới nằm trong 5 nhóm có sẵn; chưa thử trình đọc màn hình, thiết bị thật |
| 29 | Kỹ thuật | Đạt một phần | Sự kiện có thêm phiên, phiên bản; chỉ mục tăng dần cho Memory Lab; chưa có mã thiết bị |
| 30 | Offline | Đạt một phần | Đạt trong Edge không giao diện; chưa hiện dung lượng gói, chưa kiểm đủ tệp trong app |
| 31 | Đồng bộ, sao lưu | Chờ điều kiện | Firebase giả đạt; hai thiết bị thật chưa |
| 32 | Bảo mật | Chờ điều kiện | Xem mục 4 |
| 33 | Hiệu năng | Đạt một phần | Xem mục 3 |
| 34.1 | Kiểm thử kỹ thuật | Đạt một phần | Chưa có công cụ đầu-cuối riêng, chưa đo trên thiết bị |
| 34.2–34.4 | Người dùng, giáo dục, trò chơi | Chưa kiểm thử | Cần người thật |
| 35 | Giai đoạn A, B | A đạt một phần; B đạt một phần | Đồng bộ, bảo mật thật còn chờ |
| 37 | Bàn giao | Đạt một phần | Đủ tài liệu cho phần đã làm |

## 2. Kiểm thử
| Việc | Kết quả |
|---|---|
| `tools/test.html` | 64/64: kế hoạch (người mới, yếu, tốt, đổi thời gian, không vượt giờ, bỏ qua), học trở lại, Memory Lab, nhóm lỗi, tái xuất hiện, Sentence Lab (7.500 tổ hợp ngẫu nhiên đều hợp quy tắc đã khai báo), phân loại giáo trình, mở mọi trang, chống mã độc |
| Nâng cấp service worker 1.18.0 (mã đang trên mạng) → 1.19.0 rồi tắt máy chủ (Edge không giao diện) | Giữ lịch sử, thẻ ôn, tên, yêu thích; 31 trang mở được khi mất mạng; 180 tệp |
| Trang mới ở 375 px nền tối: tràn ngang, tên nút, nhãn ô nhập, chiều cao nút | Không thấy lỗi |
| Trang chủ 1440 px | Đã xem |

**Chưa kiểm:** thiết bị thật, trình đọc màn hình, giọng đọc thật, micro, đăng nhập và đồng bộ thật.

## 3. Hiệu năng
Điều kiện: máy Windows 11 này, Chromium trong ứng dụng Claude, máy chủ tại máy. Không phải điện thoại.

| Đo | 1.18.0 | 1.19.0 |
|---|---:|---:|
| DOMContentLoaded, một lần đo | 419 ms | 372 ms |
| Số tệp tải khi mở / dung lượng giải nén | 67 / 1.059 KB | 71 / 1.113 KB |
| Vẽ Trang chủ, chưa có lịch sử | 2–3 ms | 2 ms |
| Vẽ Trang chủ, 30.000 lượt học, 600 thẻ (dữ liệu giả) | 255–273 ms | 13–25 ms |
| Sổ tay lỗi sai, cùng dữ liệu | 69 ms | 59 ms |
| Memory Lab, cùng dữ liệu | chưa có | 41 ms |

Chưa đo: thời gian chuyển màn hình trên điện thoại, bộ nhớ, dung lượng cache theo byte. Thời gian mở mới đo một lần nên chỉ tham khảo.

## 4. Bảo mật, quyền riêng tư
- CSP giữ như 1.18.0; chức năng mới không gọi mạng, không thêm thư viện.
- Nhập tệp chứa mã độc rồi mở các trang (gồm Kế hoạch, Memory Lab, chi tiết từ): không chạy.
- Không có khóa bí mật mới. Không gửi dữ liệu ra ngoài.
- **Chưa kiểm:** đăng nhập thật dưới CSP, Firestore Rules trên Console.

## 5. Chưa hoàn thành
Giai đoạn C (tối ưu module, Knowledge Map, Real-life Challenge, liên kết tra cứu tại chỗ), D (trò chơi), E, F; kéo thả trong Sentence Lab; gói offline có dung lượng; việc cần người và thiết bị (`CAN-NGUOI-HOAC-THIET-BI.md`).
