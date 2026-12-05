# Báo cáo bản 1.27.0: hoàn thiện Katakana Island (2026-12-06)

Phần Núi Kanji, số liệu hiệu năng và danh sách việc còn lại: xem `BAO-CAO-1.27.0-KANJI.md`.
Mọi lượt chơi, ảnh và video do chương trình tự điều khiển trên máy tính (khung 390×844 và 1366×768). Chưa có người chơi, chưa thử điện thoại thật.

## 1. Camera và bố cục
- Điện thoại: khung chơi dùng hết chiều cao còn lại; nút chạm nằm đè lên dải biển ở đáy, không còn khoảng trống giữa khung và nút.
- Khung dọc: đường chân trời cao hơn, thêm một dãy đảo, thuyền và sóng ở khoảng giữa, nên trời chiếm khoảng một phần ba thay vì khoảng một nửa.
- Mochi to hơn, nhìn trước theo hướng đi, hạ khung khi rơi, vẫn có vòng đánh dấu chỗ đáp.
- Xoay ngang: có tính riêng độ phóng, **chưa chụp và chưa thử**.
- Máy tính giữ cách nhìn cũ. Rừng chữ cái không dùng bố cục mới.

## 2. Hang thủy triều (chỉ vẽ lại đoạn này)
Ba lớp vách (xa, giữa, miệng hang), hai ngách tối, gờ đá và cột đá chia khoang, giếng trời, góc sáng góc tối, pha lê nhiều màu, san hô, rong, trai ngọc; ánh nước hắt lên vách, giọt rơi, bụi sáng, vệt ướt đánh dấu mực nước cao, hai dòng thác khi đổi mực nước, ánh gợi ý quanh rương chưa mở. Bãi biển, vịnh, di tích, hải đăng giữ nguyên hình.

Ảnh trước, sau: `thiet-ke-game/anh-1.27.0/dao-truoc-sau.png` và các thư mục `dao-truoc-*`, `dao-sau-*`.

## 3. Katakana theo nhóm âm
| Nhóm | Kiểu đố | Từ dùng (mã có sẵn trong kho) |
|---|---|---|
| Âm ghép | Ghép hai mảnh: chữ gốc rồi chữ nhỏ | シャツ, ジュース, ニュース |
| Âm ngắt | Chọn ッ, ツ hay シ cho chỗ trống | ベッド, サッカー, ロボット |
| Trường âm | Chọn cách viết đúng giữa các cách viết gây nhầm, nghe nếu máy có giọng | コーヒー, ケーキ, ノート, タクシー |
| Âm đục, bán đục | Chọn chữ có dấu đúng | パン, ギター, ピアノ, バス, ドア, テレビ |

- Chỉ ra khi nhóm đó đã mở theo giáo trình (L1-20 đến L1-22) hoặc đã có thẻ ôn. Người mới không gặp.
- Từ chưa học được giới thiệu ở bích họa trước; giải khi còn thấy đáp án chỉ ghi "làm quen".
- Kho chưa có từ chứa キャ; ví dụ ghép キ + ャ vì thế thay bằng シャ, ジュ, ニュ. Không tạo từ mới. バナナ, ボート vẫn chưa có trong kho.
- Một số từ trên nằm ngoài danh sách N5 của app (đã có sẵn trong kho từ chung).

## 4. Học thích ứng và bằng chứng
- Kiểu đố nhóm âm hay chọn sai được ưu tiên ra lại; nếu không thì luân chuyển, tránh hai kiểu vừa chơi. Khoảng một phần tư số lượt vẫn là câu đố từ vựng thường khi nhóm đó không yếu.
- Sổ lỗi có nhóm riêng: âm ghép, âm ngắt, trường âm, **âm đục, bán đục** (mới).
- Âm ghép ghi theo chữ ghép (ví dụ シャ); các kiểu còn lại ghi "cách đọc" của từ. Dùng chung lịch sử, SRS, Memory Lab; không có kho học riêng.

## 5. Gameplay
Bản đồ, bè, thủy triều, nhiệm vụ, thưởng giữ nguyên. Không đổi thời lượng hay độ khó vì chưa có người chơi thử để biết cần đổi gì.

## 6. Kiểm thử
Đảo **24/24** đạt (thêm 4 bài: nhóm âm mở theo giáo trình và luân chuyển; bốn kiểu đố giải được, ghi đúng nhóm lỗi, không trùng; nhóm yếu được ưu tiên; hang vẽ được). Nâng cấp và offline: xem báo cáo Kanji.
