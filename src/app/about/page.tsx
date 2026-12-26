import type { Metadata } from 'next';
import { lastUpdated } from '@/lib/airdrops';

export const metadata: Metadata = {
  title: '说明',
  description: 'AirdropHub 的数据来源、各个标注的含义，以及参与空投前要注意的事。',
};

const terms = [
  ['可零成本', '至少有一条路线不用投钱，比如签到、发帖、跑客户端。同一项目可能还有要花钱的路线。'],
  ['需要资金', '要存入、交易或质押资产。永续合约类项目有清算风险，稳定币类有脱锚风险。'],
  ['仅限已合格者', '快照已经结束，新用户现在参与拿不到。列出来是为了提醒有资格的人去领。'],
  ['暂无活动', '官方没有宣布空投。列出来是为了提醒防骗。'],
  ['待定', '代币或领取时间还没有确定。'],
];

export default function AboutPage() {
  return (
    <div className="max-w-[42em] space-y-10">
      <section>
        <h1 className="mb-3 text-3xl font-bold leading-tight">说明</h1>
        <p>
          AirdropHub 是一份中文空投清单。条目依据项目官方渠道整理，最近一次更新是 {lastUpdated}。
          官方没有公布奖励数额的，这里写「未公布」，不做估算。
        </p>
      </section>
      <section>
        <h2 className="mb-3 text-xl font-bold">标注的意思</h2>
        <dl className="border-t border-ink">
          {terms.map(([term, text]) => (
            <div key={term} className="grid gap-x-6 border-b border-line py-3 sm:grid-cols-[8rem_1fr]">
              <dt className="font-semibold">{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2 className="mb-3 text-xl font-bold">动手之前</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>不要把助记词或私钥交给任何人、任何网页。</li>
          <li>手动输入官网域名，不要点私信和评论区里的领取链接。</li>
          <li>用单独的钱包参与，里面只放亏得起的钱。</li>
          <li>规则和日期随时会改，以项目官方公告为准。</li>
        </ul>
      </section>
    </div>
  );
}
