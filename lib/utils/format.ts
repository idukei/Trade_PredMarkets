export function formatVolume(value: number | string): string {
    const num = typeof value === 'string' ? parseFloat(value) : value;
    if (num >= 1_000_000) return `$${(num / 1_000_000).toFixed(2)}M`;
    if (num >= 1_000) return `$${(num / 1_000).toFixed(2)}K`;
    return `$${num.toFixed(2)}`;
  }
  
  export function formatAddress(address: string): string {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }
  
  export function formatPercentage(basisPoints: number): string {
    return `${(basisPoints / 100).toFixed(2)}%`;
  }