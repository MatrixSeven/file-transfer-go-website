const app = new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://transfer.52python.cn/');
if (!['https:', 'http:'].includes(app.protocol) || app.username || app.password || app.search || app.hash) {
  throw new Error('NEXT_PUBLIC_APP_URL 必须是无凭据、查询参数或锚点的 HTTP(S) 地址');
}
if (!app.pathname.endsWith('/')) app.pathname += '/';

/** @type {import('next').NextConfig} */
module.exports = {
  output: 'export',
  trailingSlash: true,
  basePath: process.env.WEBSITE_BASE_PATH || '',
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_APP_URL: app.href },
};
