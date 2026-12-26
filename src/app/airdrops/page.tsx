import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AirdropBrowser } from '@/components/AirdropBrowser';
import { AirdropList } from '@/components/AirdropList';
import { airdrops, byDeadline } from '@/lib/airdrops';

export const metadata: Metadata = {
  title: '全部空投',
  description: '按费用、状态、链和分类筛选全部收录的空投项目。',
};

export default function AirdropsPage() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold leading-tight">全部空投</h1>
      <Suspense fallback={<AirdropList items={[...airdrops].sort(byDeadline)} />}>
        <AirdropBrowser />
      </Suspense>
    </>
  );
}
