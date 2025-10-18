import { useContractWrite, useContractRead } from 'wagmi';
import { CONTRACTS } from '../contracts/addresses';
import { FeeManagerABI } from '../contracts/FeeManager.abi';
import type { ClaimCreatorFeesParams } from '../contracts/types';

/**
 * Hook for claiming creator fees
 */
export function useClaimCreatorFees() {
  const { write, data, isLoading, isSuccess, error } = useContractWrite({
    address: CONTRACTS.FeeManager,
    abi: FeeManagerABI,
    functionName: 'claimCreatorFees',
  });

  const claimFees = (params: ClaimCreatorFeesParams) => {
    if (!write) return;
    write({ args: [params.token] });
  };

  return { claimFees, transactionData: data, isLoading, isSuccess, error };
}

/**
 * Hook to get creator fees available for claim
 */
export function useCreatorFees(
  tokenAddress?: `0x${string}`,
  creatorAddress?: `0x${string}`
) {
  const { data, isLoading, refetch } = useContractRead({
    address: CONTRACTS.FeeManager,
    abi: FeeManagerABI,
    functionName: 'getCreatorFees',
    args: tokenAddress && creatorAddress ? [tokenAddress, creatorAddress] : undefined,
    enabled: !!tokenAddress && !!creatorAddress,
    watch: true,
  });

  return { 
    fees: data as bigint | undefined, 
    isLoading,
    refetch,
  };
}