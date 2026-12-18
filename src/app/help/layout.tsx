import { Metadata } from 'next'

export const metadata: Metadata = {
  title: '使用帮助 - 文件快传',
  description: '文件快传使用指南，涵盖 NAS 私有部署、局域网连接、WS 中继与回退、大文件续传和后台设置。',
  keywords: ['文件传输', '帮助文档', '部署指南', 'WebRTC', '使用说明'],
}

export default function HelpLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
