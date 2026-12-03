/* Chỉ mục audio thu âm của người Nhật bản ngữ (ưu tiên cao nhất khi phát âm).
   JP.data.audioSources: "mã nguồn": {name, speaker, license, licenseUrl, url, attribution}
   JP.data.audio:        "văn bản tiếng Nhật đã bỏ dấu câu và khoảng trắng": {file:"audio/<thư mục>/<tệp>.mp3", source:"mã nguồn"}
   Chỉ thêm tệp do người thật thu âm, có giấy phép cho phép dùng miễn phí, và ghi rõ nguồn.
   Không đưa giọng máy (TTS) vào đây. Một cách viết có nhiều cách đọc hoặc trọng âm khác nhau thì không khai báo.
   Hiện chưa có tệp nào: app dùng giọng máy và ghi rõ "Giọng máy". */
JP.data.audioSources = {};
JP.data.audio = {};
