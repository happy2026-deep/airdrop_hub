export type Category = 'DeFi' | 'NFT' | 'L2' | 'Gaming' | 'Infrastructure' | 'Social' | 'AI';
export type Chain = 'ETH' | 'SOL' | 'ARB' | 'OP' | 'BASE' | 'ZK' | 'BNB' | 'MULTI';
export type Status = 'upcoming' | 'active' | 'ended';
// free 有零成本路线 · funds 需要投入资金 · closed 仅限已合格者 · none 没有可参与的活动
export type Cost = 'free' | 'funds' | 'closed' | 'none';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Airdrop {
  id: string;
  slug: string;
  name: string;
  description: string;
  projectUrl: string;
  logoUrl: string;
  category: Category;
  chain: Chain;
  status: Status;
  estimatedValue: string;
  difficulty: Difficulty;
  cost?: Cost; // 不确定就不填，页面显示「未注明」
  requirements: string[];
  steps: string[];
  deadline?: string;
  verified: boolean;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}
