'use client';

import { useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { AirdropList } from '@/components/AirdropList';
import {
  airdrops,
  byDeadline,
  chainLabel,
  costLabels,
  difficultyLabels,
  filterAirdrops,
  statusLabels,
} from '@/lib/airdrops';

type Key = 'cost' | 'status' | 'chain' | 'category' | 'difficulty';

// 选项从数据里取，不列出筛完是空的分类
function options(key: Key, label: (value: string) => string) {
  const values = new Set(airdrops.map((a) => a[key]).filter((v) => v !== undefined));
  return [...values].map((value) => ({ value, label: label(value) }));
}

const selects = [
  { key: 'cost', name: '费用', options: options('cost', (v) => costLabels[v as keyof typeof costLabels]) },
  { key: 'status', name: '状态', options: options('status', (v) => statusLabels[v as keyof typeof statusLabels]) },
  { key: 'chain', name: '链', options: options('chain', chainLabel) },
  { key: 'category', name: '分类', options: options('category', (v) => v) },
  {
    key: 'difficulty',
    name: '难度',
    options: options('difficulty', (v) => difficultyLabels[v as keyof typeof difficultyLabels]),
  },
] as const;

export function AirdropBrowser() {
  const params = useSearchParams();
  const get = (key: string) => params.get(key) ?? '';

  // 筛选条件存在 URL 里；搜索框单独存本地，避免输入法组字时被 URL 更新打断
  const [search, setSearch] = useState(get('search'));
  const [seenParams, setSeenParams] = useState(params);
  if (params !== seenParams) {
    setSeenParams(params);
    setSearch(get('search'));
  }

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of [['search', search.trim()], [key, value]]) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    const query = next.toString();
    window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname);
  };

  const results = filterAirdrops({
    search,
    cost: get('cost'),
    status: get('status'),
    chain: get('chain'),
    category: get('category'),
    difficulty: get('difficulty'),
  }).sort(byDeadline);
  const filtered = search !== '' || selects.some((s) => get(s.key));

  return (
    <>
      <form
        role="search"
        className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-[2fr_repeat(5,1fr)]"
        onSubmit={(e) => {
          e.preventDefault();
          update('search', search.trim());
        }}
      >
        <label className="text-sm">
          <span className="mb-1 block text-muted">搜索</span>
          <input
            type="search"
            className="field"
            placeholder="项目名或关键词"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        {selects.map((s) => (
          <label key={s.key} className="text-sm">
            <span className="mb-1 block text-muted">{s.name}</span>
            <select className="field" value={get(s.key)} onChange={(e) => update(s.key, e.target.value)}>
              <option value="">不限</option>
              {s.options.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </label>
        ))}
      </form>

      <div className="mb-3 mt-6 flex justify-between text-sm">
        <p role="status" className="text-muted">{results.length} 个项目</p>
        {filtered && (
          <button
            type="button"
            className="cursor-pointer underline underline-offset-4"
            onClick={() => {
              setSearch('');
              window.history.replaceState(null, '', window.location.pathname);
            }}
          >
            清除筛选
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <AirdropList items={results} />
      ) : (
        <p className="border-t border-ink py-6">没有符合条件的项目，放宽一两个筛选再试。</p>
      )}
    </>
  );
}
