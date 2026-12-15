import { scryptSync } from 'node:crypto';

process.env.DEMO_MODE = '1';
process.env.PORT ||= '4180';
process.env.ADMIN_USERNAME = 'admin';
const salt = '0123456789abcdef0123456789abcdef';
process.env.ADMIN_PASSWORD_HASH = salt + ':' + scryptSync('demo12345678', salt, 64).toString('hex');
// Chế độ demo luôn bỏ qua mọi cấu hình thật có thể được thừa hưởng từ máy.
for (const name of ['DATABASE_URL', 'BLOB_READ_WRITE_TOKEN', 'RESEND_API_KEY', 'RESEND_FROM_EMAIL', 'VERCEL', 'VERCEL_ENV']) delete process.env[name];
console.log('Tài khoản bản mẫu: admin / demo12345678');
console.log('Dữ liệu giả lưu tại .demo/ — không gửi email thật.');
const { createDemoDatabase } = await import('../server/demo-db.js');
const { configureLocalDemo } = await import('../server/db.js');
configureLocalDemo(createDemoDatabase());
await import('./dev.mjs');
