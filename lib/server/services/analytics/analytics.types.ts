export interface PriceHistoryInput {
    marketId: string;
    outcomeIndex: number;
    range: '1h' | '24h' | '7d' | '30d';
  }
  
  export interface PricePoint {
    timestamp: Date;
    price: number;
  }
  
  export interface MarketStatsData {
    totalVolume24h: number;
    totalTrades24h: number;
    uniqueTraders24h: number;
    averageTradeSize: number;
  }