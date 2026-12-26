'use client';

import { daysUntil } from '@/lib/airdrops';
import { useToday } from '@/lib/useToday';

export function Deadline({ date }: { date?: string }) {
  const today = useToday();
  if (!date) return <span className="text-muted">未公布截止日</span>;

  const days = today ? daysUntil(date, today) : null;
  let note = '';
  if (days !== null) {
    note = days < 0 ? '已截止' : days === 0 ? '今天截止' : `剩 ${days} 天`;
  }
  const urgent = days !== null && days >= 0 && days <= 7;

  return (
    <span className="tabular-nums">
      <time dateTime={date}>{date}</time>
      {note && (
        <span className={`ml-2 ${urgent ? 'font-semibold text-alert' : 'text-muted'}`}>{note}</span>
      )}
    </span>
  );
}
