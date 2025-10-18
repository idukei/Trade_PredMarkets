/**
 * Market Event Listeners
 * TODO: Implement after ABIs are available
 * 
 * This file will contain blockchain event listeners for:
 * - TraditionalMarketCreated
 * - UserMarketCreated
 * - MarketActivated
 * - TradingClosed
 * - MarketResolved
 */

/*
import { createPublicClient, http } from 'viem';
import { polygon } from 'viem/chains';
import { MarketFactoryABI } from '@/lib/web3/contracts/MarketFactory.abi';
import { CONTRACTS } from '@/lib/web3/contracts/addresses';
import { marketService } from './market.service';

const client = createPublicClient({
  chain: polygon,
  transport: http(process.env.NEXT_PUBLIC_RPC_URL),
});

// Listen for TraditionalMarketCreated events
export function startTraditionalMarketListener() {
  client.watchContractEvent({
    address: CONTRACTS.MarketFactory,
    abi: MarketFactoryABI,
    eventName: 'TraditionalMarketCreated',
    onLogs: async (logs) => {
      for (const log of logs) {
        await marketService.indexMarket({
          marketId: log.args.marketId!,
          creator: log.args.creator!,
          question: log.args.question!,
          outcomes: [], // Fetch from contract
          category: String(log.args.category),
          endTime: log.args.endTime!,
          marketType: 'TRADITIONAL',
        });
      }
    },
  });
}

// Listen for UserMarketCreated events
export function startUserMarketListener() {
  client.watchContractEvent({
    address: CONTRACTS.MarketFactory,
    abi: MarketFactoryABI,
    eventName: 'UserMarketCreated',
    onLogs: async (logs) => {
      for (const log of logs) {
        await marketService.indexMarket({
          marketId: log.args.marketId!,
          creator: log.args.creator!,
          question: log.args.question!,
          outcomes: [], // Fetch from contract
          category: String(log.args.category),
          endTime: log.args.endTime!,
          marketType: 'USER_CREATED',
        });
      }
    },
  });
}

// Start all listeners
export function startMarketEventListeners() {
  startTraditionalMarketListener();
  startUserMarketListener();
  console.log('✅ Market event listeners started');
}
*/

export {};