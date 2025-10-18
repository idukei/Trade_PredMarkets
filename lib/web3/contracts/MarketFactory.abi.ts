/**
 * ⚠️  PLACEHOLDER: Replace with actual ABI after running `forge build`
 * 
 * To generate this ABI:
 * 1. cd ../TradePredMarkets (smart contracts repo)
 * 2. forge build
 * 3. Copy ABI from: out/MarketFactory.sol/MarketFactory.json
 * 4. Extract the "abi" array and paste here with `as const` assertion
 * 
 * Expected functions based on contract:
 * - createTraditionalMarket(string question, string[] outcomes, uint256 endTime, Category category, address collateralToken)
 * - createUserMarket(string question, string[] outcomes, uint256 endTime, Category category, address collateralToken) payable
 * - activateMarket(uint256 marketId)
 * - closeTrading(uint256 marketId)
 * - resolveMarket(uint256 marketId, uint256 winningOutcome)
 * - getMarket(uint256 marketId) view returns (Market)
 * - getActiveMarkets() view returns (uint256[])
 * 
 * Expected events:
 * - TraditionalMarketCreated(uint256 indexed marketId, address indexed creator, Category category, string question, uint256 endTime, bytes32 conditionId)
 * - UserMarketCreated(uint256 indexed marketId, address indexed creator, Category category, string question, uint256 endTime, bytes32 conditionId)
 * - MarketActivated(uint256 indexed marketId)
 * - TradingClosed(uint256 indexed marketId)
 * - MarketResolved(uint256 indexed marketId, uint256 winningOutcome)
 */

export const MarketFactoryABI = [] as const;

// Example format after copying from compiled output:
// export const MarketFactoryABI = [
//   {
//     "type": "function",
//     "name": "createUserMarket",
//     "inputs": [
//       { "name": "question", "type": "string", "internalType": "string" },
//       { "name": "outcomes", "type": "string[]", "internalType": "string[]" },
//       // ... more inputs
//     ],
//     "outputs": [
//       { "name": "marketId", "type": "uint256", "internalType": "uint256" }
//     ],
//     "stateMutability": "payable"
//   },
//   // ... more functions and events
// ] as const;