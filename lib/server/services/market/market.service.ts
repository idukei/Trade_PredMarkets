import { prisma } from '../../db/prisma';
import { getCache, setCache, delCache } from '../../db/redis';
import { REDIS_KEYS, CACHE_TTL } from '../../db/redis/keys';
import type { MarketFilters, CreateUserMarketInput, MarketListResponse } from './market.types';

class MarketService {
  /**
   * Get paginated list of markets with filters
   */
  async getMarkets(filters: MarketFilters): Promise<MarketListResponse> {
    const cacheKey = REDIS_KEYS.MARKETS_LIST(JSON.stringify(filters));
    const cached = await getCache<MarketListResponse>(cacheKey);
    if (cached) return cached;
    
    const where: any = {};
    
    if (filters.category) {
      where.category = filters.category;
    }
    
    if (filters.status) {
      where.status = filters.status;
    }
    
    if (filters.marketType && filters.marketType !== 'ALL') {
      where.marketType = filters.marketType;
    }
    
    if (filters.search) {
      where.question = {
        contains: filters.search,
        mode: 'insensitive',
      };
    }
    
    const [markets, total] = await Promise.all([
      prisma.market.findMany({
        where,
        skip: (filters.page - 1) * filters.limit,
        take: filters.limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.market.count({ where }),
    ]);
    
    const response: MarketListResponse = {
      markets,
      total,
      page: filters.page,
      totalPages: Math.ceil(total / filters.limit),
    };
    
    await setCache(cacheKey, response, CACHE_TTL.MARKETS_LIST);
    return response;
  }

  /**
   * Get single market detail with price history
   */
  async getMarketDetail(marketId: string) {
    const cacheKey = REDIS_KEYS.MARKET_DETAIL(marketId);
    const cached = await getCache(cacheKey);
    if (cached) return cached;
    
    const market = await prisma.market.findUnique({
      where: { marketId: BigInt(marketId) },
      include: {
        priceHistory: {
          orderBy: { timestamp: 'desc' },
          take: 100,
        },
      },
    });
    
    if (market) {
      await setCache(cacheKey, market, CACHE_TTL.MARKET_DETAIL);
    }
    
    return market;
  }

  /**
   * Get current prices for all outcomes
   * TODO: Fetch from Exchange contract or AMM
   */
  async getCurrentPrices(marketId: string) {
    const cacheKey = REDIS_KEYS.CURRENT_PRICES(marketId);
    const cached = await getCache(cacheKey);
    if (cached) return cached;
    
    // TODO: Implement real price fetching from contracts
    // For now, return mock data
    const market = await prisma.market.findUnique({
      where: { marketId: BigInt(marketId) },
    });
    
    if (!market) return null;
    
    const prices = {
      outcomes: market.outcomes.map((_, idx) => ({
        index: idx,
        buyPrice: 5000 + Math.random() * 2000, // Mock
        sellPrice: 5000 + Math.random() * 2000, // Mock
      })),
    };
    
    await setCache(cacheKey, prices, CACHE_TTL.CURRENT_PRICES);
    return prices;
  }

  /**
   * Prepare data for user market creation
   * Frontend will execute the blockchain transaction
   */
  async prepareCreateUserMarket(input: CreateUserMarketInput, creatorAddress: string) {
    // Validation
    if (input.question.length < 20 || input.question.length > 500) {
      throw new Error('Question must be between 20 and 500 characters');
    }
    
    if (input.outcomes.length < 2 || input.outcomes.length > 10) {
      throw new Error('Must have between 2 and 10 outcomes');
    }
    
    return {
      success: true,
      message: 'Market creation data prepared. Execute blockchain transaction.',
      data: {
        question: input.question,
        outcomes: input.outcomes,
        category: input.category,
        endTime: input.endTime,
        description: input.description,
        imageUrl: input.imageUrl,
      },
    };
  }

  /**
   * Index market from blockchain event
   * Called by event listener
   */
  async indexMarket(eventData: {
    marketId: bigint;
    creator: string;
    question: string;
    outcomes: string[];
    category: string;
    endTime: bigint;
    marketType: 'TRADITIONAL' | 'USER_CREATED';
  }) {
    const market = await prisma.market.create({
      data: {
        marketId: eventData.marketId,
        question: eventData.question,
        outcomes: eventData.outcomes,
        category: eventData.category,
        marketType: eventData.marketType,
        status: 'PENDING',
        endTime: new Date(Number(eventData.endTime) * 1000),
        collateralToken: process.env.NEXT_PUBLIC_USDC_ADDRESS!,
        creatorAddress: eventData.creator,
      },
    });
    
    // Invalidate caches
    await delCache(REDIS_KEYS.MARKETS_LIST('*'));
    
    return market;
  }
}

export const marketService = new MarketService();