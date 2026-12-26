import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Deadline } from '@/components/Deadline';
import {
  airdrops,
  chainLabel,
  costLabel,
  difficultyLabels,
  getAirdropBySlug,
  statusLabels,
} from '@/lib/airdrops';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return airdrops.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const airdrop = getAirdropBySlug((await params).slug);
  if (!airdrop) return {};
  const { name: title, description } = airdrop;
  return { title, description, openGraph: { title, description }, twitter: { title, description } };
}

export default async function AirdropDetailPage({ params }: PageProps) {
  const airdrop = getAirdropBySlug((await params).slug);
  if (!airdrop) notFound();

  const watchOnly = airdrop.cost === 'none';
  const facts: [string, React.ReactNode][] = [
    ['费用', costLabel(airdrop)],
    ...(watchOnly
      ? []
      : ([
          ['截止', <Deadline key="deadline" date={airdrop.deadline} />],
          ['奖励', airdrop.estimatedValue],
          ['状态', statusLabels[airdrop.status]],
          ['难度', difficultyLabels[airdrop.difficulty]],
        ] as [string, React.ReactNode][])),
    ['链', chainLabel(airdrop.chain)],
    ['分类', airdrop.category],
    ['官方渠道', airdrop.verified ? '已核对' : '未核对'],
    ['更新', airdrop.updatedAt],
  ];

  return (
    <article>
      <Link href="/airdrops" className="text-sm text-muted hover:underline">全部空投</Link>
      <h1 className="mt-2 text-3xl font-bold leading-tight">{airdrop.name}</h1>
      <p className="mt-3 max-w-[38em]">{airdrop.description}</p>

      <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="space-y-10">
          <section>
            <h2 className="mb-3 text-xl font-bold">{watchOnly ? '现状' : '参与条件'}</h2>
            <ul className="list-disc space-y-2 pl-5">
              {airdrop.requirements.map((r) => <li key={r}>{r}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="mb-3 text-xl font-bold">{watchOnly ? '建议' : '怎么做'}</h2>
            <ol className="list-decimal space-y-2 pl-5 marker:text-muted">
              {airdrop.steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
          </section>
        </div>

        <aside>
          <dl className="border-t border-ink text-sm">
            {facts.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[5rem_1fr] border-b border-line py-2">
                <dt className="text-muted">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <a
            href={airdrop.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 block rounded-sm bg-ink px-4 py-3 text-center font-semibold text-paper hover:underline"
          >
            打开 {new URL(airdrop.projectUrl).hostname}
          </a>
          <p className="mt-3 text-sm text-muted">
            连接钱包前核对域名。任何索要助记词或私钥的页面都是骗局。
          </p>
        </aside>
      </div>
    </article>
  );
}
