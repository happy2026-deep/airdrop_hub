'use client';

import { AirdropList } from '@/components/AirdropList';
import { airdrops, byDeadline, daysUntil } from '@/lib/airdrops';
import { useToday } from '@/lib/useToday';

const dated = airdrops.filter((a) => a.deadline).sort(byDeadline);

export function DeadlineList() {
  const today = useToday();
  const open = dated.filter((a) => !today || daysUntil(a.deadline!, today) >= 0);
  if (open.length === 0) {
    return <p className="border-t border-ink py-4 text-muted">目前没有定了截止日的项目。</p>;
  }
  return <AirdropList items={open} />;
}
