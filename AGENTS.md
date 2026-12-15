# Website mẫu cho khóa chatbot AI

- Toàn bộ thông tin mặc định là giả, giữ nhãn dữ liệu minh họa.
- Chưa có chatbot AI; học viên sẽ bổ sung bằng prompt theo từng buổi.
- Giữ framework HTML/CSS/JS và các Vercel Functions đang có; không tự chuyển framework.
- Chạy local/Cloud bằng `npm ci`, `npm run build`, `npm run dev` (cổng 4180).
- Vercel dùng `npm run build:vercel` và Neon riêng. Cần ba biến trong `.env.example`; không bật `DEMO_MODE=1` trên Vercel.
- Chế độ demo dùng `.demo/` riêng, không kết nối dịch vụ thật hoặc đọc file cấu hình từ thư mục cha.
- Admin mẫu là `admin` / `demo12345678`. Đây là tài khoản dành cho môi trường thực hành.
- API key AI phải ở backend. Không dùng RAG, embeddings, vector store hoặc File Search khi học viên chưa yêu cầu.
- Khi kiểm tra, đối chiếu cả trang khách và admin; báo rõ kiểm tra thật và mô phỏng.
- Không tự push hoặc deploy lên website thật. Không lấy ảnh, QR, video hay thông tin cá nhân từ dự án gốc.
