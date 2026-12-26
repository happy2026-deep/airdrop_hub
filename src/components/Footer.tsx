import { lastUpdated } from '@/lib/airdrops';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line">
      <div className="page flex flex-col gap-1 py-6 text-sm text-muted sm:flex-row sm:justify-between">
        <p>信息仅供参考，不构成投资建议。</p>
        <p>数据更新于 {lastUpdated}</p>
      </div>
    </footer>
  );
}
