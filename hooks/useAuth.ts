import { useAccount } from 'wagmi';
import { useAuthStore } from '@/stores/authStore';

export function useAuth() {
  const { address, isConnected } = useAccount();
  const { setAddress } = useAuthStore();

  if (isConnected && address) {
    setAddress(address);
  }

  return {
    address,
    isConnected,
  };
}