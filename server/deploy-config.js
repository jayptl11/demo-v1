export function validateDeploymentEnvironment(env = process.env) {
  const missing = ['DATABASE_URL', 'ADMIN_USERNAME', 'ADMIN_PASSWORD_HASH'].filter(name => !env[name]?.trim());
  if (missing.length) throw new Error('Vercel còn thiếu biến môi trường: ' + missing.join(', ') + '. Xem HUONG-DAN-VERCEL.md.');
  if (env.DEMO_MODE === '1') throw new Error('Không bật DEMO_MODE=1 trên Vercel. Hãy dùng DATABASE_URL của Neon riêng cho bản mẫu.');
  try {
    const url = new URL(env.DATABASE_URL);
    if (!['postgres:', 'postgresql:'].includes(url.protocol) || !url.hostname || !url.pathname.slice(1)) throw new Error();
  } catch { throw new Error('DATABASE_URL chưa phải chuỗi kết nối PostgreSQL hợp lệ.'); }
  if (!/^[0-9a-f]{32}:[0-9a-f]{128}$/.test(env.ADMIN_PASSWORD_HASH)) {
    throw new Error('ADMIN_PASSWORD_HASH chưa đúng định dạng. Dùng hash mẫu trong .env.example hoặc tạo bằng npm run admin:hash.');
  }
}
