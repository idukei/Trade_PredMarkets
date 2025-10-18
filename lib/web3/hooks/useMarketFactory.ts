import { useContractWrite, usePrepareContractWrite, useContractRead } from 'wagmi';
import { CONTRACTS } from '../contracts/addresses';
import { MarketFactoryABI } from '../contracts/MarketFactory.abi';
import type { CreateUserMarketParams, CreateTraditionalMarketParams } from '../contracts/types';

/**
 * Hook for creating user markets
 */
export function useCreateUserMarket() {
  const { config } = usePrepareContractWrite({
    address: CONTRACTS.MarketFactory,
    abi: MarketFactoryABI,
    functionName: 'createUserMarket',
  });

  const { write, data, isLoading, isSuccess, error } = useContractWrite(config);

  const createMarket = (params: CreateUserMarketParams) => {
    if (!write) return;
    
    write({
      args: [
        params.question,
        params.outcomes,
        params.endTime,
        params.category,
        params.collateralToken,
      ],
      value: params.creationFeeValue, // msg.value for creation fee
    });
  };

  return { 
    createMarket, 
    transactionData: data,
    isLoading, 
    isSuccess,
    error,
  };
}

/**
 * Hook for creating traditional markets (admin only)
 */
export function useCreateTraditionalMarket() {
  const { config } = usePrepareContractWrite({
    address: CONTRACTS.MarketFactory,
    abi: MarketFactoryABI,
    functionName: 'createTraditionalMarket',
  });

  const { write, data, isLoading, isSuccess, error } = useContractWrite(config);

  const createMarket = (params: CreateTraditionalMarketParams) => {
    if (!write) return;
    
    write({
      args: [
        params.question,
        params.outcomes,
        params.endTime,
        params.category,
        params.collateralToken,
      ],
    });
  };

  return { 
    createMarket, 
    transactionData: data,
    isLoading, 
    isSuccess,
    error,
  };
}

/**
 * Hook to get market count
 */
export function useMarketCount() {
  const { data, isLoading, refetch } = useContractRead({
    address: CONTRACTS.MarketFactory,
    abi: MarketFactoryABI,
    functionName: 'marketIdCounter',
    watch: true,
  });

  return { 
    marketCount: data as bigint | undefined, 
    isLoading,
    refetch,
  };
}

/**
 * Hook to get market details from contract
 */
export function useMarketFromContract(marketId: bigint | undefined) {
  const { data, isLoading, refetch } = useContractRead({
    address: CONTRACTS.MarketFactory,
    abi: MarketFactoryABI,
    functionName: 'getMarket',
    args: marketId ? [marketId] : undefined,
    enabled: !!marketId,
  });

  return { 
    market: data, 
    isLoading,
    refetch,
  };
}