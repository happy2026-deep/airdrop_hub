import Link from 'next/link';

export default function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-bold leading-tight">没有这个页面</h1>
      <p className="mt-3">项目可能已经下架。</p>
      <Link href="/airdrops" className="mt-3 inline-block underline underline-offset-4">查看全部空投</Link>
    </>
  );
}
