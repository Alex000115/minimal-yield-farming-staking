# Minimal Yield Farming & Staking

This repository provides a clean, secure implementation of a Liquidity Mining / Staking pool. It uses a cumulative "Reward Per Share" algorithm to ensure gas-efficient distribution of rewards across any number of participants.

## Core Logic
- **Stake**: Users deposit an ERC-20 token (e.g., LP tokens from a DEX).
- **Earn**: Rewards accrue every block based on a fixed `rewardPerBlock` rate.
- **Harvest**: Users can withdraw their accumulated rewards without unstaking.
- **Compound**: Users can exit entirely, receiving both their stake and rewards.

## Technical Stack
- **Solidity 0.8.20**
- **OpenZeppelin SafeERC20**: To handle non-standard ERC-20 tokens safely.
- **Block-based Timing**: Rewards are calculated based on the Ethereum block number.

## License
MIT
