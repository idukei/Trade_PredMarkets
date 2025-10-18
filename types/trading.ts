export type OrderSide = 'BUY' | 'SELL';
export type OrderStatus = 'OPEN' | 'PARTIALLY_FILLED' | 'FILLED' | 'CANCELLED';

export interface Order {
  id: string;
  orderId: bigint;
  marketId: bigint;
  traderAddress: string;
  side: OrderSide;
  outcomeIndex: number;
  price: number;
  amount: number;
  filled: number;
  status: OrderStatus;
  createdAt: Date;
  expirationTime?: Date;
}

export interface Trade {
  id: string;
  marketId: bigint;
  buyerAddress: string;
  sellerAddress: string;
  outcomeIndex: number;
  price: number;
  amount: number;
  fee: number;
  executedAt: Date;
  txHash: string;
}