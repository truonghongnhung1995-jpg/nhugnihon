/* Cấu hình đồng bộ online (Firebase, gói miễn phí Spark).
   Để trống (null) = app chạy hoàn toàn trên máy, không có đăng nhập.
   Cách lấy các giá trị: xem HUONG-DAN-ONLINE.md, bước 2.
   Các giá trị này không phải mật khẩu: Firebase cho phép để công khai trong mã web.
   Dữ liệu được bảo vệ bằng "Rules" của Firestore (mỗi người chỉ đọc/ghi được dữ liệu của chính mình).

   Ví dụ sau khi điền:
   JP.syncConfig = {
     apiKey: "AIza...",
     authDomain: "ten-du-an.firebaseapp.com",
     projectId: "ten-du-an",
     appId: "1:123456789:web:abc123"
   };
*/
JP.syncConfig = {
  apiKey: "AIzaSyBhH9vviujK9vuD8u3gaVxxkmBUyT13GXU",
  authDomain: "nhugnihon.firebaseapp.com",
  projectId: "nhugnihon",
  appId: "1:315805266373:web:347e10322006df8b975bac"
};
