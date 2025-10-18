/**
 * Redis Keys Structure
 * Centralized key naming for cache invalidation and consistency
 */

export const REDIS_KEYS = {
    // Market keys
    MARKET_DETAIL: (marketId: string) => `market:${marketId}`,
    MARKETS_LIST: (filters: string) => `markets:list:${filters}`,
    MARKET_STATS: (marketId: string) => `market:${marketId}:stats`,
    
    // Order book keys
    ORDER_BOOK: (marketId: string, outcome: number) => 
      `orderbook:${marketId}:${outcome}`,
    ORDER_BOOK_FULL: (marketId: string) => `orderbook:${marketId}:full`,
    
    // Trading keys
    RECENT_TRADES: (marketId: string) => `trades:recent:${marketId}`,
    USER_ORDERS: (address: string) => `orders:user:${address}`,
    USER_TRADES: (address: string) => `trades:user:${address}`,
    
    // Price history keys
    PRICE_HISTORY: (marketId: string, outcome: number, range: string) => 
      `prices:${marketId}:${outcome}:${range}`,
    CURRENT_PRICES: (marketId: string) => `prices:current:${marketId}`,
    
    // User keys
    USER_PROFILE: (address: string) => `user:${address}`,
    USER_PORTFOLIO: (address: string) => `portfolio:${address}`,
    USER_POSITIONS: (address: string) => `positions:${address}`,
    
    // WebSocket channels (for pub/sub)
    CHANNEL_MARKET_UPDATES: 'channel:market:updates',
    CHANNEL_TRADES: (marketId: string) => `channel:trades:${marketId}`,
    CHANNEL_ORDERBOOK: (marketId: string) => `channel:orderbook:${marketId}`,
    CHANNEL_PRICES: (marketId: string) => `channel:prices:${marketId}`,
    
    // Analytics keys
    MARKET_VOLUME_24H: (marketId: string) => `analytics:volume:24h:${marketId}`,
    GLOBAL_STATS: 'analytics:global:stats',
    CATEGORY_STATS: (category: string) => `analytics:category:${category}`,
  } as const;
  
  /**
   * Cache TTL (Time To Live) in seconds
   */
  export const CACHE_TTL = {
    MARKET_DETAIL: 60,        // 1 minute
    MARKETS_LIST: 30,         // 30 seconds
    ORDER_BOOK: 5,            // 5 seconds (high frequency updates)
    RECENT_TRADES: 10,        // 10 seconds
    PRICE_HISTORY: 300,       // 5 minutes
    CURRENT_PRICES: 5,        // 5 seconds
    USER_PROFILE: 600,        // 10 minutes
    USER_PORTFOLIO: 30,       // 30 seconds
    MARKET_STATS: 60,         // 1 minute
    GLOBAL_STATS: 120,        // 2 minutes
  } as const;