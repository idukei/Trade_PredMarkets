'use client';

export default function PortfolioPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">My Portfolio</h1>
      
      <div className="grid gap-6">
        <div className="p-8 border-2 border-dashed border-border rounded-lg bg-secondary/10">
          <p className="text-sm text-muted-foreground text-center">
            🚧 Placeholder - Portfolio Overview - To be implemented
          </p>
          <p className="text-xs text-muted-foreground text-center mt-2">
            Will contain: Total value, P&L, active positions count, open orders count
          </p>
        </div>

        <div className="p-8 border-2 border-dashed border-border rounded-lg bg-secondary/10">
          <p className="text-sm text-muted-foreground text-center">
            🚧 Placeholder - Active Positions - To be implemented
          </p>
          <p className="text-xs text-muted-foreground text-center mt-2">
            Will contain: List of positions with market, outcome, shares, avg price, current value, unrealized P&L
          </p>
        </div>

        <div className="p-8 border-2 border-dashed border-border rounded-lg bg-secondary/10">
          <p className="text-sm text-muted-foreground text-center">
            🚧 Placeholder - Open Orders - To be implemented
          </p>
          <p className="text-xs text-muted-foreground text-center mt-2">
            Will contain: List of open orders with market, side, price, amount, filled, actions (cancel)
          </p>
        </div>

        <div className="p-8 border-2 border-dashed border-border rounded-lg bg-secondary/10">
          <p className="text-sm text-muted-foreground text-center">
            🚧 Placeholder - Trade History - To be implemented
          </p>
          <p className="text-xs text-muted-foreground text-center mt-2">
            Will contain: Paginated list of past trades with market, type, price, amount, date
          </p>
        </div>
      </div>
    </div>
  );
}