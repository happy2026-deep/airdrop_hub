import { mockAirdrops } from '@/data/airdrops';
import type { Airdrop, Cost, Difficulty, Status } from '@/types/airdrop';

export const airdrops: Airdrop[] = mockAirdrops;

export const statusLabels: Record<Status, string> = {
  active: '进行中',
  upcoming: '待定',
  ended: '已结束',
};

export const difficultyLabels: Record<Difficulty, string> = {
  easy: '简单',
  medium: '中等',
  hard: '较难',
};

export const costLabels: Record<Cost, string> = {
  free: '可零成本',
  funds: '需要资金',
  closed: '仅限已合格者',
  none: '暂无活动',
};

export function costLabel(airdrop: Airdrop): string {
  return airdrop.cost ? costLabels[airdrop.cost] : '费用未注明';
}

export function chainLabel(chain: string): string {
  return chain === 'MULTI' ? '多链/其他' : chain;
}

export const lastUpdated = airdrops.reduce(
  (latest, a) => (a.updatedAt > latest ? a.updatedAt : latest),
  '',
);

export function getAirdropBySlug(slug: string): Airdrop | undefined {
  return airdrops.find((a) => a.slug === slug);
}

export function getAirdropsByCost(cost: Cost): Airdrop[] {
  return airdrops.filter((a) => a.cost === cost);
}

/** 截止日近的在前，没有截止日的排最后。 */
export function byDeadline(a: Airdrop, b: Airdrop): number {
  return (a.deadline ?? '9999').localeCompare(b.deadline ?? '9999');
}

/** 两个 YYYY-MM-DD 之间的天数；截止当天为 0，过期为负。 */
export function daysUntil(deadline: string, today: string): number {
  return Math.round((Date.parse(deadline) - Date.parse(today)) / 86_400_000);
}

export interface Filters {
  search: string;
  cost: string;
  status: string;
  chain: string;
  category: string;
  difficulty: string;
}

export function filterAirdrops(f: Filters): Airdrop[] {
  const q = f.search.trim().toLowerCase();
  return airdrops.filter(
    (a) =>
      (!f.cost || a.cost === f.cost) &&
      (!f.status || a.status === f.status) &&
      (!f.chain || a.chain === f.chain) &&
      (!f.category || a.category === f.category) &&
      (!f.difficulty || a.difficulty === f.difficulty) &&
      (!q || `${a.name} ${a.description}`.toLowerCase().includes(q)),
  );
}
