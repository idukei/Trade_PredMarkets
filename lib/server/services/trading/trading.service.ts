import { prisma } from '../../db/prisma';
import { getCache, setCache } from '../../db/redis';
import { REDIS_KEYS, CACHE_TTL } from '../../db/redis/keys';
import type { PreparePlaceOrderInput, OrderBookData, RecentTradesData } from './trading.types';

class TradingService {
  /**
   * Prepare order placement
   * Frontend executes blockchain transaction
   */
  async preparePlaceOrder(input: PreparePlaceOrderInput, traderAddress: string) {
    // Validate market exists
    const market = await prisma.market.findUnique({
      where: { marketId: BigInt(input.marketId) },
    });
    
    if (!market) {
      throw new Error('Market not found');
    }
    
    if (market.status !== 'ACTIVE') {
      throw new Error('Market is not active');
    }
    
    return {
      success: true,
      message: 'Order prepared. Execute blockchain transaction.',
      data: {
        marketId: input.marketId,
        outcomeIndex: input.outcomeIndex,
        side: input.side,
        price: input.price,
        amount: input.amount,
      },
    };
  }

  /**
   * Get order book for specific outcome
   */
  async getOrderBook(marketId: string, outcomeIndex: number): Promise<OrderBookData> {
    const cacheKey = REDIS_KEYS.ORDER_BOOK(marketId, outcomeIndex);
    const cached = await getCache<OrderBookData>(cacheKey);
    if (cached) return cached;
    
    const orders = await prisma.order.findMany({
      where: {
        marketId: BigInt(marketId),
        outcomeIndex,
        status: {
          in: ['OPEN', 'PARTIALLY_FILLED'],
        },
      },
      orderBy: [
        { price: 'desc' },
        { createdAt: 'asc' },
      ],
    });
    
    const bids = orders
      .filter(o => o.side === 'BUY')
      .map(o => ({
        price: o.price,
        amount: Number(o.amount - o.filled),
        total: Number(o.amount - o.filled) * o.price / 10000,
      }));
    
    const asks = orders
      .filter(o => o.side === 'SELL')
      .map(o => ({
        price: o.price,
        amount: Number(o.amount - o.filled),
        total: Number(o.amount - o.filled) * o.price / 10000,
      }));
    
    const orderBook: OrderBookData = {
      marketId,
      outcomeIndex,
      bids,
      asks,
    };
    
    await setCache(cacheKey, orderBook, CACHE_TTL.ORDER_BOOK);
    return orderBook;
  }

  /**
   * Get recent trades for market
   */
  async getRecentTrades(marketId: string, limit: number = 50): Promise<RecentTradesData> {
    const cacheKey = REDIS_KEYS.RECENT_TRADES(marketId);
    const cached = await getCache<RecentTradesData>(cacheKey);
    if (cached) return cached;
    
    const trades = await prisma.trade.findMany({
      where: { marketId: BigInt(marketId) },
      orderBy: { executedAt: 'desc' },
      take: limit,
    });
    
    const result: RecentTradesData = {
      trades: trades.map(t => ({
        id: t.id,
        price: t.price,
        amount: Number(t.amount),
        side: 'BUY', // Simplified
        executedAt: t.executedAt,
      })),
    };
    
    await setCache(cacheKey, result, CACHE_TTL.RECENT_TRADES);
    return result;
  }

  /**
   * Index order from blockchain event
   */
  async indexOrder(eventData: {
    orderId: bigint;
    marketId: bigint;
    trader: string;
    side: 'BUY' | 'SELL';
    outcomeIndex: number;
    price: number;
    amount: bigint;
  }) {
    await prisma.order.create({
      data: {
        orderId: eventData.orderId,
        marketId: eventData.marketId,
        traderAddress: eventData.trader,
        side: eventData.side,
        outcomeIndex: eventData.outcomeIndex,
        price: eventData.price,
        amount: eventData.amount,
        status: 'OPEN',
      },
    });
  }

  /**
   * Index trade from blockchain event
   */
  async indexTrade(eventData: {
    marketId: bigint;
    buyerAddress: string;
    sellerAddress: string;
    outcomeIndex: number;
    price: number;
    amount: bigint;
    fee: bigint;
    txHash: string;
  }) {
    await prisma.trade.create({
      data: {
        marketId: eventData.marketId,
        buyerAddress: eventData.buyerAddress,
        sellerAddress: eventData.sellerAddress,
        outcomeIndex: eventData.outcomeIndex,
        price: eventData.price,
        amount: eventData.amount,
        fee: eventData.fee,
        txHash: eventData.txHash,
      },
    });
  }
}

export const tradingService = new TradingService();