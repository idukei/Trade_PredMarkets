import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-4xl text-center space-y-8">
        <h1 className="text-5xl font-bold">TradePredMarkets</h1>
        <p className="text-xl text-muted-foreground">
          Hybrid prediction markets on Polygon with dual market system
        </p>
        
        <div className="flex gap-4 justify-center">
          <Link href="/markets">
            <Button size="lg">Explore Markets</Button>
          </Link>
          <Link href="/markets/create">
            <Button size="lg" variant="outline">Create Market</Button>
          </Link>
        </div>

        <div className="grid grid-cols-3 gap-6 mt-12">
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2">CLOB + AMM</h3>
            <p className="text-sm text-muted-foreground">
              Trade on order book or AMM with guaranteed liquidity
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2">User Markets</h3>
            <p className="text-sm text-muted-foreground">
              Create markets and earn 1% fees from trading volume
            </p>
          </div>
          <div className="p-6 border rounded-lg">
            <h3 className="font-semibold mb-2">UMA Oracle</h3>
            <p className="text-sm text-muted-foreground">
              Decentralized resolution with dispute mechanism
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}