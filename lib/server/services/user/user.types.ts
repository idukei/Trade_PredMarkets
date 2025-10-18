export interface UserProfile {
    address: string;
    username: string | null;
    bio: string | null;
    avatar: string | null;
    totalMarketsCreated: number;
    totalFeesEarned: string;
    totalVolume: string;
    createdAt: Date;
  }
  
  export interface UserPortfolio {
    address: string;
    activePositions: Array<{
      marketId: string;
      marketQuestion: string;
      outcome: string;
      shares: string;
      avgPrice: number;
      currentValue: string;
      unrealizedPnL: string;
    }>;
    openOrders: Array<{
      orderId: string;
      marketId: string;
      side: string;
      price: number;
      amount: string;
      filled: string;
    }>;
    tradeHistory: Array<{
      id: string;
      marketId: string;
      type: string;
      price: number;
      amount: string;
      executedAt: Date;
    }>;
  }