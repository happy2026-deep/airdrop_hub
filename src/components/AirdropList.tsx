import Link from 'next/link';
import { Deadline } from '@/components/Deadline';
import { chainLabel, costLabel } from '@/lib/airdrops';
import type { Airdrop } from '@/types/airdrop';

export function AirdropList({ items }: { items: Airdrop[] }) {
  return (
    <ul className="border-t border-ink">
      {items.map((a) => (
        <li
          key={a.id}
          className="relative grid gap-x-8 gap-y-2 border-b border-line py-4 hover:bg-hover md:grid-cols-[minmax(0,1fr)_7rem_13rem]"
        >
          <div>
            <h3 className="font-semibold">
              <Link href={`/airdrop/${a.slug}`} className="after:absolute after:inset-0 hover:underline">
                {a.name}
              </Link>
            </h3>
            <p className="mt-1 max-w-[42em] text-sm text-muted">{a.description}</p>
          </div>
          <div className="flex gap-3 text-sm md:block">
            <p className={a.cost === 'free' ? 'font-semibold text-free' : ''}>{costLabel(a)}</p>
            <p className="text-muted">{chainLabel(a.chain)}</p>
          </div>
          <p className="text-sm md:text-right">
            {a.cost !== 'none' && <Deadline date={a.deadline} />}
          </p>
        </li>
      ))}
    </ul>
  );
}
