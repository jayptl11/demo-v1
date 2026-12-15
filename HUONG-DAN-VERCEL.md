# Đưa demo-v1 lên Vercel bằng trình duyệt

Mục tiêu: trang khách và `/admin` cùng sử dụng dữ liệu giả trong Neon riêng. Không dùng database hoặc tài khoản dịch vụ của khách hàng thật.

## 1. Tạo database mẫu

Tạo một database Neon mới dành riêng cho `demo-v1`, hoặc thêm Neon vào project Vercel từ mục Storage/Marketplace. Lấy chuỗi kết nối PostgreSQL, có thể dùng URL pooled. Chuỗi này chỉ điền vào Environment Variables, không đưa vào GitHub hoặc tin nhắn lớp.

Nếu tạo Neon từ Vercel sau lần import đầu, thêm cấu hình rồi Redeploy. Build chưa đủ cấu hình sẽ dừng với tên các biến còn thiếu; chưa khởi tạo database.

## 2. Import repo

Trong Vercel, chọn tạo project mới và import `jayptl11/demo-v1`.

| Thiết lập | Giá trị |
| --- | --- |
| Framework Preset | Other |
| Root Directory | Thư mục gốc của repo, để mặc định |
| Install Command | `npm ci` |
| Build Command | `npm run build:vercel` |
| Output Directory | `dist` |
| Node.js Version | `22.x` |

Các lệnh và đầu ra đã ghi trong `vercel.json`. Không đổi Build Command thành `npm run demo`: lệnh đó mở server demo cục bộ, không phải build cho Vercel.

## 3. Điền ba biến bắt buộc

Mở Environment Variables trong màn import hoặc Project Settings.

| Tên | Giá trị cần điền |
| --- | --- |
| `DATABASE_URL` | Chuỗi PostgreSQL của Neon mới tạo cho bản mẫu |
| `ADMIN_USERNAME` | `admin` |
| `ADMIN_PASSWORD_HASH` | Sao chép nguyên giá trị sau dấu `=` ở dòng cùng tên trong [.env.example](.env.example) |

Hash có sẵn dành cho tài khoản lớp học **admin / demo12345678**. Đây là thông tin đăng nhập mẫu đã công khai trong repo; không dùng tài khoản này cho website chứa dữ liệu thật. Nếu muốn mật khẩu riêng, thay `ADMIN_PASSWORD_HASH` bằng hash do bạn tạo.

Chọn môi trường cần sử dụng, tối thiểu Production để mở URL chính; thêm Preview nếu muốn thử các nhánh khác. Với lớp học có thể dùng cùng database mẫu; nếu cần dữ liệu thử tách biệt, tạo nhánh/database Neon riêng cho Preview.

Không thêm `DEMO_MODE=1`. Không đặt chuỗi kết nối hoặc hash trong biến có tiền tố công khai như `NEXT_PUBLIC_` hoặc `VITE_`.

## 4. Deploy và kiểm tra

1. Bấm Deploy. Build kiểm tra biến, tự tạo bảng và khởi tạo dữ liệu giả nếu chưa có.
2. Khi Ready, mở trang khách rồi mở `/admin`.
3. Đăng nhập bằng tài khoản mẫu ở trên hoặc mật khẩu riêng đã cấu hình.
4. Sửa một dòng chữ trong admin, lưu và tải lại trang khách để đối chiếu.
5. Gửi một yêu cầu tư vấn mẫu, kiểm tra nó xuất hiện ở mục Yêu cầu tư vấn.

Các lần build sau giữ lại chỉnh sửa admin và yêu cầu đã lưu. Nếu đổi giá trị biến môi trường, Redeploy để deployment mới nhận cấu hình đó.

## 5. Biến tùy chọn

| Biến | Khi cần |
| --- | --- |
| `BLOB_READ_WRITE_TOKEN` | Tải ảnh mới từ admin lên Vercel Blob Public; ảnh SVG đi kèm vẫn dùng được khi để trống |
| `RESEND_API_KEY` và `RESEND_FROM_EMAIL` | Gửi email thật; để trống nếu chỉ cần form lưu vào admin |

Khi chưa cấu hình Resend, form vẫn lưu yêu cầu và trạng thái email là Chưa cấu hình email. Bản nền chưa có chatbot AI nên chưa cần API key AI; sẽ thêm ở bài học tương ứng.

## Khi gặp lỗi

- Build báo thiếu biến: thêm đúng ba biến bắt buộc, chọn đúng môi trường và Redeploy.
- Hash sai định dạng: sao chép đủ cả phần trước/sau dấu hai chấm từ `.env.example`; không điền mật khẩu thường vào trường hash.
- Không kết nối Neon: kiểm tra URL PostgreSQL, database đúng project và quyền truy cập. Build không in URL hoặc mật khẩu ra log.
- Upload ảnh chưa hoạt động: cấu hình Blob; thao tác upload cục bộ không dùng trên Vercel.

Tham khảo: [Vercel project configuration](https://vercel.com/docs/project-configuration/vercel-json), [Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).
