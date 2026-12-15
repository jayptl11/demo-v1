import { validateDeploymentEnvironment } from '../server/deploy-config.js';
import { initialize } from '../server/db.js';

let environmentValidated = false;
try {
  validateDeploymentEnvironment();
  environmentValidated = true;
  console.log('Đã kiểm tra đủ cấu hình Vercel, không in giá trị bí mật.');
  await initialize();
  console.log('Đã khởi tạo dữ liệu mẫu trong Neon. Nội dung đã lưu được giữ nguyên.');
  await import('./build.mjs');
} catch (error) {
  if (error.code) console.error('Không khởi tạo được Neon, mã lỗi: ' + error.code + '. Kiểm tra DATABASE_URL và quyền truy cập database.');
  else if (!environmentValidated) console.error(error.message);
  else console.error('Khởi tạo/build không thành công: ' + error.name + '. Kiểm tra cấu hình và kết nối Neon; không in thông tin bí mật.');
  process.exitCode = 1;
}
