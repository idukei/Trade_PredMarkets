/**
 * ⚠️  PLACEHOLDER: Replace with actual ABI after running `forge build`
 * 
 * Expected functions:
 * - deposit(address token, uint256 amount)
 * - withdraw(address token, uint256 amount)
 * - placeLimitOrder(uint256 marketId, OrderSide side, uint256 outcomeIndex, uint256 price, uint256 amount, uint256 expirationTime)
 * - cancelOrder(uint256 orderId)
 * - getEscrowBalance(address user, address token) view returns (uint256)
 * - getOrder(uint256 orderId) view returns (Order)
 * 
 * Expected events:
 * - Deposit(address indexed user, address indexed token, uint256 amount)
 * - Withdrawal(address indexed user, address indexed token, uint256 amount)
 * - OrderPlaced(uint256 indexed orderId, uint256 indexed marketId, address indexed trader, OrderSide side, uint256 outcomeIndex, uint256 price, uint256 amount, uint256 timestamp)
 * - TradeExecuted(uint256 buyOrderId, uint256 sellOrderId, uint256 indexed marketId, uint256 outcomeIndex, uint256 price, uint256 amount, uint256 fee)
 * - OrderCancelled(uint256 indexed orderId, address indexed trader)
 */

export const ExchangeABI = [] as const;