import Link from 'next/link';

const links = [
  { href: '/airdrops', label: '全部' },
  { href: '/airdrops?cost=free', label: '零成本' },
  { href: '/about', label: '说明' },
];

export function Header() {
  return (
    <header className="border-b border-line">
      <div className="page flex h-14 items-center justify-between">
        <Link href="/" className="font-bold">AirdropHub</Link>
        <nav className="flex gap-5 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="py-2 hover:underline">{l.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
