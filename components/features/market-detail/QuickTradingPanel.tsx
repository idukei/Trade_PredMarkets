'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/hooks/useAuth';
import { WalletConnectModal } from '@/components/features/auth/WalletConnectModal';
import { usePlaceLimitOrder } from '@/lib/web3/hooks/useExchange';

interface Market {
  marketId: bigint;
  outcomes: string[];
  status: string;
}

interface CurrentPrices {
  outcomes: Array<{
    index: number;
    buyPrice: number;
    sellPrice: number;
  }>;
}

interface QuickTradingPanelProps {
  market: Market;
  currentPrices: CurrentPrices;
}

export const QuickTradingPanel: React.FC<QuickTradingPanelProps> = ({
  market,
  currentPrices,
}) => {
  const { isConnected } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { placeOrder, isLoading } = usePlaceLimitOrder();

  const handleTrade = async (outcomeIndex: number, side: 'BUY' | 'SELL', price: number) => {
    if (!isConnected) {
      setShowAuthModal(true);
      return;
    }

    placeOrder({
      marketId: market.marketId,
      side: side === 'BUY' ? 0 : 1,
      outcomeIndex: BigInt(outcomeIndex),
      price: BigInt(price),
      amount: BigInt(100), // TODO: User input
      expirationTime: 0n,
    });
  };

  const formatPrice = (basisPoints: number) => {
    return `$${(basisPoints / 100).toFixed(2)}`;
  };

  return (
    <>
      <Card>
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Quick Trade</h3>

          {market.outcomes.map((outcome, idx) => {
            const prices = currentPrices.outcomes[idx];
            if (!prices) return null;

            return (
              <div key={idx} className="space-y-2 pb-4 border-b last:border-b-0 last:pb-0">
                <div className="font-medium">{outcome}</div>
                <div className="flex gap-2">
                  <Button
                    variant="success"
                    className="flex-1"
                    disabled={isLoading || market.status !== 'ACTIVE'}
                    onClick={() => handleTrade(idx, 'BUY', prices.buyPrice)}
                  >
                    Buy {formatPrice(prices.buyPrice)}
                  </Button>
                  <Button
                    variant="danger"
                    className="flex-1"
                    disabled={isLoading || market.status !== 'ACTIVE'}
                    onClick={() => handleTrade(idx, 'SELL', prices.sellPrice)}
                  >
                    Sell {formatPrice(prices.sellPrice)}
                  </Button>
                </div>
              </div>
            );
          })}

          {market.status !== 'ACTIVE' && (
            <div className="text-sm text-muted-foreground text-center">
              Trading is closed for this market
            </div>
          )}
        </div>
      </Card>

      <WalletConnectModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
      />
    </>
  );
};