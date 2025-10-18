export type MarketType = 'TRADITIONAL' | 'USER_CREATED';
export type MarketStatus = 'PENDING' | 'ACTIVE' | 'CLOSED' | 'RESOLVED' | 'CANCELLED';

export interface Market {
  id: string;
  marketId: bigint;
  question: string;
  outcomes: string[];
  category: string;
  marketType: MarketType;
  status: MarketStatus;
  createdAt: Date;
  endTime: Date;
  collateralToken: string;
  totalVolume: number;
  totalLiquidity: number;
  creatorAddress?: string;
  creatorFees: number;
  description?: string;
  imageUrl?: string;
  resolved: boolean;
  winningOutcome?: number;
}