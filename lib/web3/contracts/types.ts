/**
 * TypeScript interfaces based on actual smart contract functions
 * These match the real function signatures from the contracts
 */

// ============================================
// MarketFactory.sol Types
// ============================================

export enum Category {
    SPORTS = 0,
    POLITICS = 1,
    ENTERTAINMENT = 2,
    CRYPTO = 3,
    SCIENCE = 4,
    OTHER = 5,
  }
  
  export interface CreateTraditionalMarketParams {
    question: string;
    outcomes: string[];
    endTime: bigint;
    category: Category;
    collateralToken: `0x${string}`;
  }
  
  export interface CreateUserMarketParams {
    question: string;
    outcomes: string[];
    endTime: bigint;
    category: Category;
    collateralToken: `0x${string}`;
    creationFeeValue: bigint; // msg.value for the transaction
  }
  
  // ============================================
  // Exchange.sol Types
  // ============================================
  
  export enum OrderSide {
    BUY = 0,
    SELL = 1,
  }
  
  export enum OrderStatus {
    OPEN = 0,
    PARTIALLY_FILLED = 1,
    FILLED = 2,
    CANCELLED = 3,
  }
  
  export interface PlaceLimitOrderParams {
    marketId: bigint;
    side: OrderSide;
    outcomeIndex: bigint;
    price: bigint; // Basis points (0-10000, where 6500 = 65%)
    amount: bigint; // Amount in wei
    expirationTime: bigint; // 0 = no expiration
  }
  
  export interface DepositParams {
    token: `0x${string}`;
    amount: bigint;
  }
  
  export interface WithdrawParams {
    token: `0x${string}`;
    amount: bigint;
  }
  
  export interface Order {
    orderId: bigint;
    marketId: bigint;
    trader: `0x${string}`;
    side: OrderSide;
    outcomeIndex: bigint;
    price: bigint;
    amount: bigint;
    filled: bigint;
    status: OrderStatus;
    createdAt: bigint;
    expirationTime: bigint;
  }
  
  // ============================================
  // FeeManager.sol Types
  // ============================================
  
  export interface ClaimCreatorFeesParams {
    token: `0x${string}`;
  }
  
  // ============================================
  // LiquidityPoolAMM.sol Types
  // ============================================
  
  export interface AddLiquidityParams {
    marketId: bigint;
    amount: bigint;
  }
  
  export interface RemoveLiquidityParams {
    marketId: bigint;
    lpTokens: bigint;
  }
  
  export interface BuySharesParams {
    marketId: bigint;
    outcomeIndex: bigint;
    amount: bigint;
  }
  
  export interface SellSharesParams {
    marketId: bigint;
    outcomeIndex: bigint;
    amount: bigint;
  }
  
  // ============================================
  // Event Types (for event listeners)
  // ============================================
  
  export interface TraditionalMarketCreatedEvent {
    marketId: bigint;
    creator: `0x${string}`;
    category: bigint;
    question: string;
    endTime: bigint;
    conditionId: `0x${string}`;
  }
  
  export interface UserMarketCreatedEvent {
    marketId: bigint;
    creator: `0x${string}`;
    category: bigint;
    question: string;
    endTime: bigint;
    conditionId: `0x${string}`;
  }
  
  export interface MarketActivatedEvent {
    marketId: bigint;
  }
  
  export interface OrderPlacedEvent {
    orderId: bigint;
    marketId: bigint;
    trader: `0x${string}`;
    side: bigint;
    outcomeIndex: bigint;
    price: bigint;
    amount: bigint;
    timestamp: bigint;
  }
  
  export interface TradeExecutedEvent {
    buyOrderId: bigint;
    sellOrderId: bigint;
    marketId: bigint;
    outcomeIndex: bigint;
    price: bigint;
    amount: bigint;
    fee: bigint;
  }
  
  export interface OrderCancelledEvent {
    orderId: bigint;
    trader: `0x${string}`;
  }
  
  export interface MarketResolvedEvent {
    marketId: bigint;
    winningOutcome: bigint;
  }
  
  export interface CreatorFeesClaimedEvent {
    creator: `0x${string}`;
    token: `0x${string}`;
    amount: bigint;
  }