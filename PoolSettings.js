/**
 * Utility configuration for setting up a staking pool.
 * Ensure your Reward Token balance in the contract is sufficient 
 * to cover the emissions for the intended duration.
 */
const poolConfig = {
    stakingTokenAddress: "0x...", // e.g., Uniswap V2 LP Pair
    rewardTokenAddress: "0x...",  // Your project governance token
    rewardPerBlock: "1000000000000000000", // 1 Token per block (18 decimals)
    estimatedDurationInBlocks: 200000 // approx 1 month on Ethereum
};

console.log("Required Reward Token Funding:", 
    BigInt(poolConfig.rewardPerBlock) * BigInt(poolConfig.estimatedDurationInBlocks)
);
