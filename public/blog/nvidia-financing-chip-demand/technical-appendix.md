# Technical appendix

Figures are in USD unless specified. Claim IDs resolve to the [claims register](claims-register.csv). The [source registry](source-registry.md) lists the filings, reporting and regulations behind the article. The seven evidence classes are verified facts, attributed statements, documented contractual commitments, third-party estimates, independent calculations, scenarios and unverified allegations.

## Reconciliation and commitments

| Item | Calculation and meaning | Class |
|---|---|---:|
| July deferred revenue balance | Opening $2.572bn + $17.709bn additions − $13.869bn recognized = $6.412bn | 5 |
| July unbilled RPO | $244m in contracts covered by the filing’s disclosure; the rounded $3.2bn RPO contains approximately $3.0bn from deferred revenue | 1 |
| Observable customer-side balance | $6.412bn + $0.244bn = $6.656bn. The filing’s scope omits some contracts, and the balance does not establish noncancellability | 5 |
| October observable customer-side balance | $4.912bn + $0.246bn = $5.158bn on the same basis as July | 5 |
| Advances in the half year | $15.6bn added and $13.0bn recognized as revenue related to advances. Amounts are gross flows; the July advance balance was $2.8bn. Aggregate movements don't identify the receipt quarter of each recognized dollar | 1 |
| July outbound | $366bn main commitments + $56bn additional commitments + $108.5bn maximum guarantee exposure = $530.5bn | 5 |
| October outbound | $518bn main commitments + $32bn neocloud agreements + $118bn maximum guarantee exposure = $668bn | 5 |
| October supply coverage | $390bn divided by trailing four-quarter cost of revenue, 4.30× | 5 |
| October collection days | End-of-quarter net receivables ÷ quarterly revenue × 91, approximately 64 days; period-end balances can reflect shipment timing | 5 |
| Nine-month equity purchases | $58.100bn ÷ $113.672bn NVIDIA-defined FCF = 51.1%; subtracting $9.493bn of sale proceeds gives 42.8% | 5 |

The [July 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm) and [October 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm) provide deferred revenue, commitments and guarantees. NVIDIA’s [November earnings release](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27pr.htm) provides its reconciliation of free cash flow.

Exhibit 1 groups unlike exposures to show their disclosed scale. It is an undiscounted aggregate. It mixes fixed and conditional contractual commitments with maximum guarantee amounts and provides no expected-loss estimate. Some supply arrangements can be changed before firm orders. There is no maturity-matched or net cash-flow comparison with customer commitments. July showed certain leases intended for third-party use separately. The October lease disclosure has one line. The accounting and legal status of any one lease requires its own terms. [July 10-Q](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm)

The Ohio guarantee excludes unexercised optional phases. OpenAI’s reimbursement obligation and NVIDIA’s rights to a replacement tenant or sale can reduce loss. The agreement’s redactions prevent a complete stress calculation. CoreWeave’s $6.3bn initial order-form value is an illustration of how NVIDIA can sit on both sides of a capacity arrangement. Its relationship to the aggregate commitment lines is undisclosed, so the case-study value is not added to them. [SB Energy agreement form](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda2027q2ex101.htm) · [CoreWeave agreement disclosure](https://www.sec.gov/Archives/edgar/data/1769628/000176962825000047/crwv-20250909.htm)

## Project-level demand

The [demand ledger](exhibits/demand_ledger.csv) maps the available public leads to economic deployments. A site’s total power, provisioned IT load, signed cloud offtake, system order and hardware revenue can all describe different stages of the same project. The ledger preserves the recorded power basis, source dates and missing estimates. It screens explicitly linked umbrella and overlapping records, and applies append-only supersession. A media report or a dated announcement is evidence about its own scope. Neither establishes the delivery or recognition schedule of a GPU shipment. The project rows have no published global USD sum.

The ledger includes 26 eligible modeled project ranges across source-strength tiers A, B and C. Tier A covers filings or contracts, tier B announcements and tier C credible reporting. Estimated hardware revenue in any tier remains class 5; the model cannot resolve undisclosed overlap among tenants, financing entities and equipment buyers. The modeled rows require sufficient source dates and exclude known overlaps.

## China scenarios

Q3 China/Hong Kong-headquartered customer revenue was $11.05bn. The $2.4bn Hopper shipment figure has a narrower product scope and measures shipment destination. The scenario uses only the latter as a scale for changes around the $130bn Q4 midpoint. Each scenario is class 6. Its result is a single-quarter sensitivity holding other assumptions fixed.

| Branch | Additional change versus guidance | Implied total |
|---|---:|---:|
| Existing guidance policy | $0 for China Data Center compute, already assumed | $130.0bn |
| Licensed reopening | Repeat one Q3-sized Hopper contribution, with no incremental supply displacement | $132.4bn |
| Broader enforcement | Lose $2.4bn through other products or routes already counted in the guide, using Q3 Hopper sales solely as a stress size | $127.6bn |

The wider losses in the stress row are assumed. The model does not use customer-headquarters revenue as an amount exposed to diversion. Each scenario remains within the original guidance band of ±3%, or ±$3.9bn. License outcomes, end-use enforcement and demand for locally produced accelerators can change longer-run volumes, pricing and margins, which this single-period sensitivity does not estimate. [CFO outlook and Hopper disclosure](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27cfocommentary.htm)

## Reverse DCF

The model asks what constant five-year revenue growth would match the observed equity value given the stated margins, discount rate and terminal growth. Starting revenue is $361.808bn, calculated as FY26 revenue of $215.938bn plus nine-month FY27 revenue of $293.681bn less comparable nine-month FY26 revenue of $147.811bn. At [$129.86 a share](https://pro.thestreet.com/market-commentary/software-and-cyber-stocks-lead-a-narrow-advance-ahead-of-the-fomc), the [24.0bn shares shown on the quarterly filing’s cover](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm) imply an equity value of about $3.12tn. [FY26 10-K](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000021/nvda-20260125.htm) · [November earnings release](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27pr.htm)

Annual economic FCFE equals projected revenue times an assumed pre-SBC cash-flow margin less a 2%-of-revenue charge for SBC. Margins exclude equity-investment gains. The model discounts the five annual flows and a Gordon-growth terminal value using the cost of equity. Terminal growth is 3%. The terminal value accounts for about three quarters of modeled value in the 35% margin and 10% cost-of-equity case. It treats net reinvestment and financing flows as part of the scenario margins and gives no separate value to investment holdings or any explicit expected-loss charge to guarantees. It therefore tests plausible magnitudes and cannot estimate a fair price or a specific loss scenario.

| Economic FCFE margin after SBC | 8% cost of equity | 10% cost of equity | 12% cost of equity |
|---|---:|---:|---:|
| 25% | 15.1% | 24.3% | 32.0% |
| 35% | 7.1% | 15.5% | 22.6% |
| 45% | 1.4% | 9.3% | 15.9% |

Model outputs are class 6. A lower economic margin, including higher cash outflows or weaker collections sustained over time, requires faster sales growth at the same equity value and discount rate.

## Exhibit data and source notes

- Exhibit 1. Supply and capacity drove most of the increase in NVIDIA’s disclosed commitments. [CSV](exhibits/ex01_commitment_asymmetry.csv) · [Source notes](exhibits/ex01_commitment_asymmetry.notes.md)
- Exhibit 2. Supply commitments reached 4.3 years of trailing cost of revenue. [CSV](exhibits/ex02_supply_coverage.csv) · [Source notes](exhibits/ex02_supply_coverage.notes.md)
- Exhibit 3. In October, NVIDIA recorded $12.9 billion in advance additions and recognized $15.4 billion of related revenue. [CSV](exhibits/ex03_customer_advances.csv) · [Source notes](exhibits/ex03_customer_advances.notes.md)
- Exhibit 4. Receivable days reached 64 in October. [CSV](exhibits/ex04_working_capital_days.csv) · [Source notes](exhibits/ex04_working_capital_days.notes.md)
- Exhibit 5. Equity purchases reached 51% of reported free cash flow on the FY27 reporting basis. [CSV](exhibits/ex05_equity_vs_fcf.csv) · [Source notes](exhibits/ex05_equity_vs_fcf.notes.md)
