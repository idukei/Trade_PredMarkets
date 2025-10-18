import { useContractWrite, usePrepareContractWrite, useContractRead } from 'wagmi';
import { CONTRACTS } from '../contracts/addresses';
import { ExchangeABI } from '../contracts/Exchange.abi';
import type { PlaceLimitOrderParams, DepositParams, WithdrawParams } from '../contracts/types';

/**
 * Hook for depositing collateral into escrow
 */
export function useDeposit() {
  const { config } = usePrepareContractWrite({
    address: CONTRACTS.Exchange,
    abi: ExchangeABI,
    functionName: 'deposit',
  });

  const { write, data, isLoading, isSuccess, error } = useContractWrite(config);

  const deposit = (params: DepositParams) => {
    if (!write) return;
    write({ args: [params.token, params.amount] });
  };

  return { deposit, transactionData: data, isLoading, isSuccess, error };
}

/**
 * Hook for withdrawing collateral from escrow
 */
export function useWithdraw() {
  const { config } = usePrepareContractWrite({
    address: CONTRACTS.Exchange,
    abi: ExchangeABI,
    functionName: 'withdraw',
  });

  const { write, data, isLoading, isSuccess, error } = useContractWrite(config);

  const withdraw = (params: WithdrawParams) => {
    if (!write) return;
    write({ args: [params.token, params.amount] });
  };

  return { withdraw, transactionData: data, isLoading, isSuccess, error };
}

/**
 * Hook for placing limit orders
 */
export function usePlaceLimitOrder() {
  const { config } = usePrepareContractWrite({
    address: CONTRACTS.Exchange,
    abi: ExchangeABI,
    functionName: 'placeLimitOrder',
  });

  const { write, data, isLoading, isSuccess, error } = useContractWrite(config);

  const placeOrder = (params: PlaceLimitOrderParams) => {
    if (!write) return;
    
    write({
      args: [
        params.marketId,
        params.side,
        params.outcomeIndex,
        params.price,
        params.amount,
        params.expirationTime || 0n,
      ],
    });
  };

  return { placeOrder, transactionData: data, isLoading, isSuccess, error };
}

/**
 * Hook for cancelling orders
 */
export function useCancelOrder() {
  const { config } = usePrepareContractWrite({
    address: CONTRACTS.Exchange,
    abi: ExchangeABI,
    functionName: 'cancelOrder',
  });

  const { write, data, isLoading, isSuccess } = useContractWrite(config);

  const cancelOrder = (orderId: bigint) => {
    if (!write) return;
    write({ args: [orderId] });
  };

  return { cancelOrder, transactionData: data, isLoading, isSuccess };
}

/**
 * Hook to get user's escrow balance
 */
export function useEscrowBalance(
  userAddress?: `0x${string}`,
  tokenAddress?: `0x${string}`
) {
  const { data, isLoading, refetch } = useContractRead({
    address: CONTRACTS.Exchange,
    abi: ExchangeABI,
    functionName: 'getEscrowBalance',
    args: userAddress && tokenAddress ? [userAddress, tokenAddress] : undefined,
    enabled: !!userAddress && !!tokenAddress,
    watch: true,
  });

  return { 
    balance: data as bigint | undefined, 
    isLoading,
    refetch,
  };
}

/**
 * Hook to get order details from contract
 */
export function useOrderFromContract(orderId: bigint | undefined) {
  const { data, isLoading, refetch } = useContractRead({
    address: CONTRACTS.Exchange,
    abi: ExchangeABI,
    functionName: 'getOrder',
    args: orderId ? [orderId] : undefined,
    enabled: !!orderId,
  });s

  return { 
    order: data, 
    isLoading,
    refetch,
  };
}