import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { siteUrl } from '@/lib/site';

const title = 'AirdropHub：加密空投清单';
const description = '正在进行的加密空投和积分活动：要不要花钱、什么时候截止、新用户还有没有资格。';

export const metadata: Metadata = {
  title: { default: title, template: '%s | AirdropHub' },
  description,
  metadataBase: new URL(siteUrl),
  openGraph: { title, description, type: 'website', locale: 'zh_CN', siteName: 'AirdropHub' },
  twitter: { card: 'summary', title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="page flex-1 pt-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
