'use client';

import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatVolume, formatAddress } from '@/lib/utils/format';

interface Market {
  id: string;
  marketId: bigint;
  question: string;
  outcomes: string[];
  category: string;
  status: string;
  marketType: string;
  totalVolume: number;
  totalLiquidity: number;
  creatorAddress?: string;
  creatorFees: number;
}

interface MarketCardProps {
  market: Market;
}

export const MarketCard: React.FC<MarketCardProps> = ({ market }) => {
  const statusColor = {
    ACTIVE: 'success',
    CLOSED: 'secondary',
    RESOLVED: 'default',
  }[market.status] as any;

  return (
    <Link href={`/markets/${market.marketId}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <Badge variant="secondary">{market.category}</Badge>
            <Badge variant={statusColor}>{market.status}</Badge>
          </div>

          {/* Question */}
          <h3 className="font-semibold text-lg line-clamp-2 min-h-[3.5rem]">
            {market.question}
          </h3>

          {/* Outcomes Preview */}
          <div className="flex gap-2">
            {market.outcomes.map((outcome, idx) => (
              <div
                key={idx}
                className="flex-1 bg-secondary/50 rounded px-2 py-1 text-sm text-center"
              >
                {outcome}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="flex justify-between text-sm text-muted-foreground pt-2 border-t">
            <div>
              <div className="font-medium text-foreground">
                {formatVolume(market.totalVolume)}
              </div>
              <div>Volume</div>
            </div>
            <div>
              <div className="font-medium text-foreground">
                {formatVolume(market.totalLiquidity)}
              </div>
              <div>Liquidity</div>
            </div>
          </div>

          {/* Creator Badge */}
          {market.marketType === 'USER_CREATED' && market.creatorAddress && (
            <div className="flex items-center gap-2 pt-2 border-t text-xs text-muted-foreground">
              <span>Created by:</span>
              <span className="font-mono">{formatAddress(market.creatorAddress)}</span>
              {market.creatorFees > 0 && (
                <Badge variant="success" className="ml-auto">
                  Fees: ${market.creatorFees.toFixed(2)}
                </Badge>
              )}
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
};