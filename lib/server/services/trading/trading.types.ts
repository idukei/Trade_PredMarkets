export interface PreparePlaceOrderInput {
    marketId: string;
    outcomeIndex: number;
    side: 'BUY' | 'SELL';
    price: number;
    amount: number;
  }
  
  export interface OrderBookData {
    marketId: string;
    outcomeIndex: number;
    bids: Array<{
      price: number;
      amount: number;
      total: number;
    }>;
    asks: Array<{
      price: number;
      amount: number;
      total: number;
    }>;
  }
  
  export interface RecentTradesData {
    trades: Array<{
      id: string;
      price: number;
      amount: number;
      side: 'BUY' | 'SELL';
      executedAt: Date;
    }>;
  }