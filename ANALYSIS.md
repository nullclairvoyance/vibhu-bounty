# $SOL on Base — Wash Trading Analysis

> **Finding: 86.23% of all trading volume is wash trading**

This report documents forensic analysis of AERO incentive farming on Aerodrome DEX (Base chain), identifying systematic wash trading activity on the SOL token.

## Executive Summary

| Metric | Value |
|--------|-------|
| **Total Volume** | $158,420,823 |
| **Wash Trading Volume** | $136,598,725 (86.23%) |
| **Organic Volume** | $21,822,098 (13.77%) |
| **Farmer Wallets** | 287 |
| **Organic Wallets** | 3,282 |
| **Analysis Period** | Dec 3, 2025 – Jan 6, 2026 |

## Methodology

### Classification Formula

```
net_position_ratio = abs(sol_bought - sol_sold) / max(sol_bought, sol_sold)
```

**Threshold:** If `net_position_ratio < 0.10` (less than 10% net position change), the wallet is classified as a **farmer** (wash trader).

### Rationale

Wash traders generate volume by executing round-trip trades that return them to approximately the same position. This means their buys and sells are nearly equal, resulting in a low net position ratio. Organic traders, conversely, accumulate or distribute positions, showing higher directional bias.

### Classification Rules

1. Net flow ratio < 0.10 indicates wash trading (buy ≈ sell)
2. High transaction count with small average trade size
3. Round-trip trades that generate volume without changing position

## Key Findings

### The December 17th Inflection Point

On **December 17, 2025**, organic trading collapsed from **60%** to just **3%** as wash trading bots activated. This date marks the clear transition from organic market activity to bot-dominated farming.

### Top 3 Wallet Concentration

The top 3 wallets account for **69.92%** of total volume:

| Wallet | Volume | Share |
|--------|--------|-------|
| `0x88fec94e...6035c3` | $86.7M | 54.73% |
| `0x802b65b5...3f328b` | $13.7M | 8.64% |
| `0x78564866...028462` | $10.4M | 6.55% |

### Bot Signatures

- **Avg trades per farmer:** 1,053 (vs 39 for organic)
- **Net position ratios:** Near-zero (0.001 – 0.08)
- **Activation pattern:** Coordinated start dates around Dec 17

## AERO Extraction Estimate

Assuming a conservative **0.1% incentive rate** on volume:

| Category | AERO Extracted |
|----------|----------------|
| Farmers | ~$136,599 |
| Organic | ~$21,822 |

## Data Sources

All data sourced from on-chain transactions via Dune Analytics:

- **Wallet Summary Query:** [dune.com/queries/6470910](https://dune.com/queries/6470910)
- **Daily Breakdown Query:** [dune.com/queries/6470939](https://dune.com/queries/6470939)
- **Token Contract:** [basescan.org/token/0x311935cd80b76769bf2ecc9d8ab7635b2139cf82](https://basescan.org/token/0x311935cd80b76769bf2ecc9d8ab7635b2139cf82)

## Technical Implementation

Analysis performed using:
- **Data Collection:** Dune Analytics API
- **Classification:** Python script with deterministic formula
- **Visualization:** React + Vite + Framer Motion

---

*Analysis compiled by [nullclairvoyance](https://x.com/shal0m)*
