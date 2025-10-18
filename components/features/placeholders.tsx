export const MarketGrid = () => (
    <div className="p-4 border-2 border-dashed border-border rounded-lg bg-secondary/10">
      <p className="text-sm text-muted-foreground text-center">
        🚧 Placeholder - MarketGrid - To be implemented
      </p>
      <p className="text-xs text-muted-foreground text-center mt-2">
        Will contain: Grid layout for MarketCard components
      </p>
    </div>
  );
  
  export const MarketFilters = () => (
    <div className="p-4 border-2 border-dashed border-border rounded-lg bg-secondary/10">
      <p className="text-sm text-muted-foreground text-center">
        🚧 Placeholder - MarketFilters - To be implemented
      </p>
      <p className="text-xs text-muted-foreground text-center mt-2">
        Will contain: Category filter, Status filter, Market type filter
      </p>
    </div>
  );
  
  export const SearchBar = () => (
    <div className="p-4 border-2 border-dashed border-border rounded-lg bg-secondary/10">
      <p className="text-sm text-muted-foreground text-center">
        🚧 Placeholder - SearchBar - To be implemented
      </p>
      <p className="text-xs text-muted-foreground text-center mt-2">
        Will contain: Search input with debounce
      </p>
    </div>
  );
  
  export const MarketHeader = () => (
    <div className="p-4 border-2 border-dashed border-border rounded-lg bg-secondary/10">
      <p className="text-sm text-muted-foreground text-center">
        🚧 Placeholder - MarketHeader - To be implemented
      </p>
      <p className="text-xs text-muted-foreground text-center mt-2">
        Will contain: Market title, category, status, end time
      </p>
    </div>
  );
  
  export const PriceDisplay = () => (
    <div className="p-4 border-2 border-dashed border-border rounded-lg bg-secondary/10">
      <p className="text-sm text-muted-foreground text-center">
        🚧 Placeholder - PriceDisplay - To be implemented
      </p>
      <p className="text-xs text-muted-foreground text-center mt-2">
        Will contain: Current prices for all outcomes
      </p>
    </div>
  );
  
  export const MarketStats = () => (
    <div className="p-4 border-2 border-dashed border-border rounded-lg bg-secondary/10">
      <p className="text-sm text-muted-foreground text-center">
        🚧 Placeholder - MarketStats - To be implemented
      </p>
      <p className="text-xs text-muted-foreground text-center mt-2">
        Will contain: Total volume, 24h volume, liquidity, trades count
      </p>
    </div>
  );
  
  export const RecentTrades = () => (
    <div className="p-4 border-2 border-dashed border-border rounded-lg bg-secondary/10">
      <p className="text-sm text-muted-foreground text-center">
        🚧 Placeholder - RecentTrades - To be implemented
      </p>
      <p className="text-xs text-muted-foreground text-center mt-2">
        Will contain: List of recent trades with price, amount, time
      </p>
    </div>
  );
  
  export const WalletConnectModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
    if (!isOpen) return null;
    
    return (
      <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center">
        <div className="bg-background border rounded-lg p-6 max-w-md w-full">
          <p className="text-sm text-muted-foreground text-center">
            🚧 Placeholder - WalletConnectModal - To be implemented
          </p>
          <p className="text-xs text-muted-foreground text-center mt-2">
            Will contain: RainbowKit wallet connection
          </p>
          <button onClick={onClose} className="mt-4 w-full">Close</button>
        </div>
      </div>
    );
  };
  
  export const WalletButton = () => (
    <div className="p-2 border-2 border-dashed border-border rounded-lg bg-secondary/10">
      <p className="text-xs text-muted-foreground text-center">
        🚧 WalletButton placeholder
      </p>
    </div>
  );