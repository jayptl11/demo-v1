# Website mẫu thực hành chatbot AI

Bản độc lập dùng dữ liệu giả: Demo Digital, Tư vấn viên Demo, hotline `0000 000 000`, email `demo@example.com`. Ảnh chân dung, QR, ảnh dịch vụ và poster đều là SVG minh họa mới. Không có thông tin, lịch sử Git, database hoặc thông tin kết nối của khách hàng.

## Mở ngay để demo

Máy cần Node.js 22 trở lên. Nhấp đúp `MO-DEMO.cmd`, chờ dòng địa chỉ rồi mở:

- Trang khách: http://127.0.0.1:4180/
- Admin: http://127.0.0.1:4180/admin
- Tài khoản mẫu: `admin`
- Mật khẩu mẫu: `demo12345678`

Hoặc chạy trong thư mục dự án:

```sh
npm ci
npm run demo
```

Chế độ này dùng PostgreSQL cục bộ qua PGlite, dữ liệu lưu trong `.demo/`. Không cần cấu hình Neon, Blob, Resend hoặc API AI. Mọi biến dịch vụ thật thừa hưởng từ máy được bỏ qua khi khởi động chế độ demo. Email không được gửi ra ngoài. Ảnh tải từ admin được lưu cục bộ dưới `.demo/uploads/`.

Giữ cửa sổ chạy server trong lúc demo. Có thể mở lại bằng cùng lệnh; dữ liệu đã sửa vẫn còn. Muốn trở về dữ liệu giả ban đầu, dừng server rồi đổi tên thư mục `.demo/` và mở lại. Không cần đụng tới thư mục hay database của website khác.

## Nội dung để trình diễn

- 6 dịch vụ, 18 gói giá giả, 6 poster và 4 FAQ.
- Thay hotline/nội dung trong admin, lưu rồi tải lại trang khách.
- Thêm, ẩn, sửa và sắp xếp gói/poster; thử tải ảnh lên.
- Gửi một yêu cầu tư vấn mẫu rồi xem trong admin.
- Thư mục `tai-lieu-mau/` có hai file TXT để dùng khi đến bài tải tài liệu cho bot.

Đây là web nền để dạy **thêm chatbot từ buổi 1**, chưa tích hợp chatbot hoặc API AI. Khu video được ẩn vì đã loại toàn bộ video gốc. Giá và thông tin liên hệ không dùng để giao dịch thật.

## Dùng bằng GitHub và Codex Cloud

Repo mẫu: https://github.com/jayptl11/demo-v1. Kết nối repo `demo-v1` với Codex để thực hành. Nếu học viên muốn có bản riêng, sao chép mã nguồn sang repo của mình. Không tải `node_modules/`, `dist/`, `.demo/` hoặc file `.env.local` lên GitHub.

Prompt mở đầu:

> Đây là website mẫu dùng để dạy thêm chatbot AI. Hãy đọc AGENTS.md, cài thư viện, chạy build rồi chạy npm run demo. Tạo bản xem thử cho cổng 4180 và cho tôi đường dẫn mở trong trình duyệt. Chưa sửa nội dung và chưa thêm chatbot.

Cloud có thể chạy bản demo cục bộ trong môi trường của nó, không cần dùng database của học viên hay khách hàng.

## Khi muốn đưa bản mẫu lên Vercel

Xem hướng dẫn từng bước trên trình duyệt tại [HUONG-DAN-VERCEL.md](HUONG-DAN-VERCEL.md).

Repo đã cấu hình `npm ci`, `npm run build:vercel`, đầu ra `dist` và Node.js 22.x. Build Vercel kiểm tra ba biến bắt buộc, tự tạo schema và dữ liệu giả còn thiếu trong **Neon riêng của bản mẫu**. Chạy lại không ghi đè các chỉnh sửa admin đã lưu. Không cần chạy lệnh khởi tạo database trên máy cá nhân.

Ba biến bắt buộc: `DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`. `.env.example` có sẵn username và hash của tài khoản mẫu `admin / demo12345678` để dùng cho lớp học. Trên Vercel không bật `DEMO_MODE=1`: database cục bộ chỉ phục vụ máy cá nhân/Codex Cloud. Blob/Resend chỉ cần cấu hình khi muốn tải ảnh mới/gửi email thật trên bản deploy; ảnh SVG mẫu và form lưu vào admin không cần hai dịch vụ này.

Không dùng thông tin kết nối của website thật làm môi trường học tập. Thư mục này không gắn remote GitHub hoặc project Vercel cũ.
