# Why Degen Pool chose 2.1%

**Decision on 1 January 2027.** Keep the [Degen Pool v1 solo split](../../README.md#solo-reward-policy). The miner receives 97.9% and the service receives 2.1% of the block subsidy plus transaction fees. Both outputs go directly into the coinbase transaction. This decision covers the rate only. Wallet destinations, deployment and mining admission remain separate decisions.

The digits in **2.1%** echo [Bitcoin's 21 million BTC supply limit](https://bitcoin.org/en/faq#how-are-bitcoins-created). That gives miners a way to remember the fee. We chose to keep it after comparing alternatives. It is the highest solo rate in this sample. At a gross reward of 3.2 BTC the miner gives up another 320,000 satoshis compared with a 2% fee. The case for that premium rests on making payouts easy to verify and giving home miners useful live statistics and history. A solo service can also incur hosting costs for long periods without finding a block.

## Solo services

We checked the linked operators' public pages on 1 January 2027. The last two columns apply each headline rate uniformly to the same hypothetical 3.2 BTC, including transaction fees. These are calculated examples. No historical payouts or uptime were audited.

| Service and source                                                   |      Fee | Miner share |  Miner BTC | Service BTC |
| -------------------------------------------------------------------- | -------: | ----------: | ---------: | ----------: |
| [Solo Cat](https://solo.cat/doc.html)                                |       0% |        100% |     3.2000 |      0.0000 |
| [Braiins Solo](https://academy.braiins.com/braiins-pool/solo-mining) |     0.5% |       99.5% |     3.1840 |      0.0160 |
| [AtlasPool](https://atlaspool.io/terms-of-service.html)              |     1.5% |       98.5% |     3.1520 |      0.0480 |
| [Solo CKPool](https://solo.ckpool.org/)                              |       2% |         98% |     3.1360 |      0.0640 |
| [SoloPool.org](https://solopool.org/)                                |       2% |         98% |     3.1360 |      0.0640 |
| **Degen Pool v1**                                                    | **2.1%** |   **97.9%** | **3.1328** |  **0.0672** |

Solo Cat accepts voluntary contributions. Braiins Solo directs its fee to CKPool software authors. AtlasPool explicitly applies the split to transaction fees. SoloPool.org announced an increase from 1.5% to 2% on 1 September 2026, citing infrastructure costs. For Degen Pool, calculate the service amount by multiplying the gross satoshis by 210 and dividing by 10,000, rounding down. The miner gets the entire remainder.

## Shared mining for context

In solo mining a worker only earns a reward when it finds a valid block that stays in the chain. Shared pools distribute earnings across many workers. The percentage retained below applies to each worker's eligible earnings under the stated method. It cannot predict a particular miner's income.

| Pool and source                                                              | Method                                           |                             Fee |                     Miner retains |
| ---------------------------------------------------------------------------- | ------------------------------------------------ | ------------------------------: | --------------------------------: |
| [OCEAN](https://ocean.xyz/)                                                  | TIDES, miner builds its own templates with DATUM |                              1% |                               99% |
| [OCEAN](https://ocean.xyz/)                                                  | TIDES, standard                                  |                              2% |                               98% |
| [ViaBTC](https://www.viabtc.com/en/pricing)                                  | PPLNS                                            |                              2% |                               98% |
| [f2pool](https://f2pool.io/mining/guides/how-to-mine-bitcoin/)               | PPLNS                                            |                              2% |                               98% |
| [Braiins Pool](https://academy.braiins.com/braiins-pool/rewards-and-payouts) | FPPS                                             |                            2.5% |                             97.5% |
| [ViaBTC](https://www.viabtc.com/en/pricing)                                  | PPS+                                             | 4% subsidy, 2% transaction fees | 96% subsidy, 98% transaction fees |
| [f2pool](https://f2pool.io/mining/guides/how-to-mine-bitcoin/)               | FPPS                                             |                              4% |                               96% |

PPLNS distributes actual block proceeds based on recent shares. [TIDES](https://ocean.xyz/docs/tides) weights recent work across block payouts. FPPS pays for accepted work using expected rewards including transaction fees. PPS+ pays a predictable subsidy component and distributes transaction fees based on recent shares. Its two rates apply to different amounts.

This snapshot excludes withdrawal charges, payout thresholds, private contracts, promotions and firmware bundles. Source pages can change. Preserve these observations and add a new dated comparison at the next pricing review.
