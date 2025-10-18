/**
 * Smart Contract Addresses
 * Update these after deploying contracts to Polygon
 */

export const CONTRACTS = {
    MarketFactory: process.env.NEXT_PUBLIC_MARKET_FACTORY_ADDRESS as `0x${string}`,
    Exchange: process.env.NEXT_PUBLIC_EXCHANGE_ADDRESS as `0x${string}`,
    FeeManager: process.env.NEXT_PUBLIC_FEE_MANAGER_ADDRESS as `0x${string}`,
    LiquidityPool: process.env.NEXT_PUBLIC_LIQUIDITY_POOL_ADDRESS as `0x${string}`,
    Oracle: process.env.NEXT_PUBLIC_ORACLE_ADDRESS as `0x${string}`,
    USDC: process.env.NEXT_PUBLIC_USDC_ADDRESS as `0x${string}`,
  } as const;
  
  // Validate addresses on app load
  if (typeof window !== 'undefined') {
    Object.entries(CONTRACTS).forEach(([name, address]) => {
      if (!address || address === '0x0000000000000000000000000000000000000000') {
        console.warn(`⚠️  ${name} address not configured in environment variables`);
      }
    });
  }