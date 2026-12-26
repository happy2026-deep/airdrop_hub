import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const today = () => new Date().toISOString().slice(0, 10);

/** 站点是静态导出的，「今天」必须在浏览器里取；预渲染时为 null。 */
export function useToday(): string | null {
  return useSyncExternalStore(subscribe, today, () => null);
}
