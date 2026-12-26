import Link from 'next/link';
import { AirdropList } from '@/components/AirdropList';
import { DeadlineList } from '@/components/DeadlineList';
import { airdrops, getAirdropsByCost } from '@/lib/airdrops';

function Section({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mb-4 mt-1 text-sm text-muted">{note}</p>
      {children}
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <h1 className="text-3xl font-bold leading-tight">现在能做的空投</h1>
      <p className="mt-3 max-w-[38em]">
        目前收录 {airdrops.length} 个项目。多数积分活动没有公布兑换率，积分也不等于代币承诺，先看清要不要投钱再动手。
      </p>
      <Link href="/airdrops" className="mt-3 inline-block underline underline-offset-4">
        查看并筛选全部项目
      </Link>

      <Section title="有截止日期的" note="按截止日排序，日期以官方公告为准。">
        <DeadlineList />
      </Section>
      <Section title="不花钱也能做的" note="至少有一条零成本路线，个别步骤可能需要少量 gas 或自备设备。">
        <AirdropList items={getAirdropsByCost('free')} />
      </Section>
      <Section title="还没有空投的" note="常被拿来做假领取站，官方宣布之前不要连接钱包。">
        <AirdropList items={getAirdropsByCost('none')} />
      </Section>
    </>
  );
}
