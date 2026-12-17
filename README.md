# Sân Tập Số — Học liệu số GDTC THCS

Sản phẩm của thầy Trần Hồng Quân — Trường THCS Sa Bình, Quảng Ngãi.
Web học liệu số Giáo dục thể chất lớp 6–9 theo chương trình Kết nối tri thức:
bài học 32 chủ đề, bản đồ cơ, thư viện 60 bài tập, lộ trình tự rèn luyện,
kiểm tra & trò chơi kiến thức, video giải thích dọc 9:16.

## Cấu trúc thư mục

```
index.html            Trang chính (mở file này)
css/style.css         Giao diện
js/icons.js           Bộ icon thể thao SVG
js/app.js             Khung ứng dụng, trang chủ, điều hướng
js/lessons.js         Học theo lớp
js/muscles.js         Bản đồ cơ
js/exercises.js       Thư viện bài tập
js/pathway.js         Lộ trình của em + đồng hồ
js/games.js           Kiểm tra & trò chơi
js/videos.js          Hiển thị video (đọc data/videos.json)
data/videos.json      ★ Danh sách video — thầy sửa file này
data/curriculum.js    Nội dung bài học lớp 6–9
data/muscles.js       Dữ liệu 14 nhóm cơ
data/exercises.js     Dữ liệu 60 bài tập
data/games.js         Câu hỏi/trò chơi
assets/logo.png       Logo Sân Tập Số
assets/exercises/     GIF và hình minh họa bài tập
```

Dữ liệu bài học/bài tập để dạng `.js` để mở trực tiếp bằng trình duyệt vẫn chạy;
riêng video là `data/videos.json` đúng yêu cầu. Lưu ý: mục Video đọc file JSON
nên cần chạy qua GitHub Pages (hoặc máy chủ web) và có internet để phát YouTube.

## Cách thêm video (chỉ sửa data/videos.json)

Mở `data/videos.json`, mỗi video là một khối như sau. Sao chép một khối,
dán xuống dưới (nhớ dấu phẩy giữa hai khối) rồi sửa nội dung:

```json
[
  {
    "title": "Vì sao phải khởi động trước khi tập?",
    "youtube": "https://www.youtube.com/shorts/XXXXXXXXXXX",
    "grade": "Chung",
    "description": "Khởi động đúng cách giúp cơ thể sẵn sàng vận động và tránh chấn thương.",
    "thumbnail": ""
  },
  {
    "title": "Chạy 60 m: xuất phát sao cho nhanh",
    "youtube": "https://youtu.be/XXXXXXXXXXX",
    "grade": 6,
    "description": "Tư thế sẵn sàng và 3 bước chạy đầu tiên.",
    "thumbnail": ""
  }
]
```

- `title`: tên video hiển thị trên web.
- `youtube`: dán link YouTube dạng nào cũng được (watch, shorts, youtu.be).
  Để trống `""` thì web bỏ qua khối đó (hai khối ví dụ sẵn trong file đang để trống).
- `grade`: `6`, `7`, `8`, `9` hoặc `"Chung"`.
- `description`: mô tả ngắn (có thể để trống).
- `thumbnail`: **để trống `""` thì web tự lấy ảnh bìa từ YouTube** theo link.
  Muốn dùng ảnh riêng thì điền link ảnh hoặc đường dẫn ảnh trong thư mục,
  ví dụ `"assets/anh-bia-video-1.jpg"`.

Sau khi sửa xong, tải lại file `data/videos.json` lên GitHub là học sinh thấy video mới.

### Gợi ý chủ đề video 9:16

1. Vì sao phải khởi động trước khi tập? (Chung)
2. Chạy 60 m: xuất phát sao cho nhanh (Lớp 6)
3. Nhảy xa kiểu ngồi: 4 giai đoạn trong 60 giây (Lớp 7)
4. Ăn gì trước giờ thể dục để không bị xóc hông? (Lớp 6)
5. Nhịp tim nói gì khi chạy cự li trung bình? (Lớp 7)
6. Cơ bắp hoạt động như thế nào khi em chống đẩy? (Chung)
7. Ném bóng xa: dùng cả thân người, không chỉ cánh tay (Lớp 6)
8. Nhảy cao kiểu bước qua và kiểu nằm nghiêng khác nhau ra sao? (Lớp 8–9)
9. Luật cơ bản cầu lông: giao cầu sao cho đúng? (Chung)
10. Uống nước khi tập: bao nhiêu là đủ? (Lớp 9)
11. Ngủ đủ giấc giúp em cao và khỏe thế nào? (Lớp 9)
12. 5 lỗi chống đẩy học sinh hay mắc (Chung)

## Đưa lên GitHub Pages

1. Tạo một repository mới trên GitHub (ví dụ `san-tap-so`).
2. Giải nén file zip, tải **toàn bộ nội dung bên trong thư mục** (index.html,
   css, js, data, assets, README.md) lên repository — giữ nguyên cấu trúc thư mục.
   Cách dễ nhất: vào repo → **Add file → Upload files** → kéo thả tất cả một lần.
   (Cả gói có 96 file, dưới giới hạn 100 file/lần tải của GitHub nên kéo một lần là đủ.
   Đừng kéo cả thư mục `san-tap-so-gdtc-thcs` vào, chỉ kéo nội dung bên trong nó.)
3. Vào **Settings → Pages**, mục Branch chọn `main` và thư mục `/ (root)`, bấm Save.
4. Chờ 1–2 phút, mở link `https://<tên-github>.github.io/san-tap-so/`.
   Nếu chưa thấy bản mới, bấm **Ctrl+F5** để tải lại.
5. Mỗi lần thêm video: chỉ cần sửa và tải lại `data/videos.json`.

## Nguồn dữ liệu & hình ảnh

- Dữ liệu/GIF bài tập (41/60 bài): chọn lọc từ
  [hasaneyldrm/exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset)
  (dữ liệu MIT; hình/GIF © Gym visual — https://gymvisual.com/).
- Hình minh họa 19 bài còn lại: Exercise data by RepDB (https://repdb.co).
- Nội dung bài học biên soạn theo chương trình GDTC Kết nối tri thức lớp 6–9,
  diễn đạt lại, không sao chép sách giáo khoa.
- Sản phẩm phục vụ dạy học, không kinh doanh; không thu thập dữ liệu học sinh.
