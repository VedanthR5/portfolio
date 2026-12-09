export default {
  "note": "Research cutoff December 8, 2026. Figures from NVIDIA’s November earnings package are unaudited.",
  "lede": "On December 4, NVIDIA told investors to stop relying on its prior conclusions about key financial and disclosure controls. Its board had opened an investigation after press reports, and the company was reviewing certain shipments of controlled products in Taiwan. On November 17, its quarterly earnings package had put a number on a growing part of the chipmaker’s business. NVIDIA disclosed up to $118 billion of exposure under guarantees for its customers and partners. [[late-filing|NVIDIA’s late-filing notice]] · [[cnbc-delay|CNBC’s reporting on the delay]] · [[q3-commentary|NVIDIA’s guarantee schedule]]",
  "clip": {
    "title": "Lester Freamon on following the money",
    "description": "Lester Freamon explains how following the money can take an investigation in an unexpected direction. From The Wire, shared by The Wire Stripped.",
    "href": "https://x.com/TheWireStripped/status/1171276306635358211",
    "src": "https://platform.twitter.com/embed/Tweet.html?id=1171276306635358211&hideThread=true&theme=dark&dnt=true"
  },
  "sections": [
    {
      "id": "nvidia-takes-on-customer-risk",
      "title": "NVIDIA takes on customer risk",
      "paragraphs": [
        "NVIDIA is taking on more of its customers’ risk to sell more chips. It guarantees leases, buys unused cloud capacity and gives some buyers up to a year to pay. Those deals help get data centers built. The filings give investors only a partial view of firm orders and how much cash NVIDIA collects from the customers it supports. The board owes investors answers, particularly after the company withdrew reliance on its prior conclusions about financial-reporting and disclosure controls."
      ]
    },
    {
      "id": "commitments",
      "title": "Commitments and maximum guarantee exposure rose by $137.5 billion",
      "paragraphs": [
        "We added the disclosed supply and capacity commitments, cloud and uncommenced lease commitments, equity and capital expenditure commitments, neocloud agreements and maximum exposures under guarantees. The total rose from $530.5 billion in July to $668 billion in October. Supply and capacity accounted for $111 billion of the increase. The October total includes $118 billion of maximum guarantee exposure. That is a contingent amount, and the largest guarantee phases in as facilities come online. NVIDIA reported no guarantee payments as of the October-quarter earnings package. The package also introduced $9.5 billion of power and systems credit support without naming the counterparties. The October figures are unaudited. NVIDIA had yet to file the October-quarter 10-Q at the cutoff. [[july-10q|July 10-Q]] · [[q3-commentary|October CFO commentary]]",
        "The largest line was $390 billion in supply and capacity, equivalent to 4.3 years of trailing cost of revenue. NVIDIA attributed the increase principally to multiyear purchases of memory supply. A single fiscal year, FY28, accounts for $203 billion. Some supplier agreements can be changed before NVIDIA places firm orders, and the company does not disclose how much is subject to those terms. The 4.3× comparison measures the scale of the disclosed commitments against current operations. [[q3-commentary|October CFO commentary]]"
      ],
      "figures": [
        {
          "src": "/blog/nvidia-financing-chip-demand/exhibits/ex01_commitment_asymmetry.png",
          "width": 1800,
          "height": 1040,
          "alt": "Commitments and maximum guarantee exposure by category for July and October 2026.",
          "caption": "Exhibit 1. Supply and capacity drove most of the increase in NVIDIA’s disclosed commitments.",
          "data": "/blog/nvidia-financing-chip-demand/exhibits/ex01_commitment_asymmetry.csv",
          "notes": "/blog/nvidia-financing-chip-demand/exhibits/ex01_commitment_asymmetry.notes.md"
        },
        {
          "src": "/blog/nvidia-financing-chip-demand/exhibits/ex02_supply_coverage.png",
          "width": 1800,
          "height": 1040,
          "alt": "Disclosed supply and capacity commitments rise to 4.3 times trailing annual cost of revenue.",
          "caption": "Exhibit 2. Supply commitments reached 4.3 years of trailing cost of revenue.",
          "data": "/blog/nvidia-financing-chip-demand/exhibits/ex02_supply_coverage.csv",
          "notes": "/blog/nvidia-financing-chip-demand/exhibits/ex02_supply_coverage.notes.md"
        }
      ]
    },
    {
      "id": "the-order-floor",
      "title": "The $18.8 billion order floor falls apart",
      "paragraphs": [
        "NVIDIA recorded $15.6 billion in additions related to customer advances in the six months through July. It also recognized $13.0 billion of revenue related to advances during those six months. The $15.6 billion measures activity over the period. Treating all of it as orders that remain to be filled misreads the filing. [[july-10q|July 10-Q, deferred revenue]]",
        "The other input to the $18.8 billion claim, $3.2 billion of remaining performance obligations, largely overlaps the deferred revenue balance. Add the $244 million of unbilled obligations to $6.412 billion of deferred revenue and the observable, non-overlapping balance is $6.656 billion. Deferred revenue includes amounts related to hardware and software support, licensing and development arrangements. The disclosures leave out some shorter-duration contracts and do not establish that the entire balance is irrevocable. The mismatch with outbound commitments shows how differently the two sides are disclosed. The gap cannot be read as a funding shortfall. [[july-10q|July 10-Q]]",
        "OpenAI illustrates why a project list cannot fill the gap. A September 2025 letter of intent described at least 10 GW and NVIDIA’s intent to invest up to $100 billion in total as the capacity was deployed. In February 2026, OpenAI announced a $30 billion NVIDIA investment and 5 GW of Rubin-based training and inference capacity. In August it described plans for about 8 GW at an Ohio campus, with the first 800 MW expected to become available in 2028. The Ohio guarantee filing covers an initial 4.25 GW of IT load and gives NVIDIA the option to support more. Those announcements measure different things, and the public documents do not reconcile their overlap. Adding them would turn several announcements about capacity, funding and credit support into an order figure that none of the sources supplies. [[openai-letter|September letter of intent]] · [[openai-february|February announcement]] · [[openai-ohio|OpenAI’s Ohio announcement]] · [[ohio-8k|NVIDIA’s guarantee filing]]"
      ],
      "figures": [
        {
          "src": "/blog/nvidia-financing-chip-demand/exhibits/ex03_customer_advances.png",
          "width": 1800,
          "height": 1040,
          "alt": "Quarterly chart of additions and revenue recognition related to customer advances.",
          "caption": "Exhibit 3. Advance additions and related revenue recognition both spiked in Q1 FY26 and Q2 FY27.",
          "data": "/blog/nvidia-financing-chip-demand/exhibits/ex03_customer_advances.csv",
          "notes": "/blog/nvidia-financing-chip-demand/exhibits/ex03_customer_advances.notes.md"
        }
      ]
    },
    {
      "id": "financing-the-buildout",
      "title": "NVIDIA buys capacity from companies it supplies",
      "paragraphs": [
        "Reuters reported that NVIDIA paired its Ohio guarantee with a $1.5 billion equity investment in the developer, SB Energy. The guarantee covers certain losses if an OpenAI affiliate fails to pay or defaults following insolvency. The disclosed initial maximum is $105 billion and exposure phases in when buildings are ready for service. OpenAI agreed to reimburse NVIDIA for certain losses. NVIDIA’s own risk disclosure says recovery may be delayed or incomplete. [[reuters-ohio|Reuters on the transaction]] · [[ohio-release|NVIDIA’s transaction filing and release]] · [[july-10q|July 10-Q]]",
        "CoreWeave’s filing makes the roles explicit. NVIDIA supplies its GPUs and is a shareholder. It also signed an order form with an initial value of $6.3 billion that requires it to buy qualifying unsold cloud capacity through April 2032, subject to delivery, availability and termination provisions. Across NVIDIA’s broader neocloud program, disclosed commitments went from $36 billion to $32 billion. CNBC drew attention to new language spelling out the financing and acceptance conditions. These arrangements can help customers finance the hardware up front and leave NVIDIA exposed to capacity that does not find another buyer. The filings do not give an investor a counterparty-level reconciliation of equipment revenue, NVIDIA’s support and subsequent collections. [[coreweave-8k|CoreWeave’s 8-K]] · [[cnbc-neocloud|CNBC on the revised disclosures]] · [[q3-commentary|October CFO commentary]]",
        "The cash-flow statements put the change in perspective. In the first nine months of FY27, NVIDIA spent $58.1 billion buying equity securities. That was 51% of the company’s reported free cash flow, or 43% after equity-sale proceeds. An FY27 reporting change limits direct comparison with earlier years, and the purchases include investments whose relationship to hardware orders is undisclosed. Receivable days reached 64, up from 60. The CFO attributed the change to the timing of Rubin shipments and extended payment terms. The July filing says selected investment-grade customers can get 90 days to a year. [[july-10q|July 10-Q]] · [[q3-commentary|October CFO commentary]]"
      ],
      "figures": [
        {
          "src": "/blog/nvidia-financing-chip-demand/exhibits/ex04_working_capital_days.png",
          "width": 1800,
          "height": 1040,
          "alt": "Quarterly receivable days reached 64 and inventory days reached 124 in October 2026.",
          "caption": "Exhibit 4. Receivable days reached 64 in the unaudited October quarter.",
          "data": "/blog/nvidia-financing-chip-demand/exhibits/ex04_working_capital_days.csv",
          "notes": "/blog/nvidia-financing-chip-demand/exhibits/ex04_working_capital_days.notes.md"
        },
        {
          "src": "/blog/nvidia-financing-chip-demand/exhibits/ex05_equity_vs_fcf.png",
          "width": 1800,
          "height": 1040,
          "alt": "Equity purchases as a share of free cash flow increased to 51 percent in the first nine months of FY27.",
          "caption": "Exhibit 5. Equity purchases reached 51% of reported free cash flow on the FY27 reporting basis.",
          "data": "/blog/nvidia-financing-chip-demand/exhibits/ex05_equity_vs_fcf.csv",
          "notes": "/blog/nvidia-financing-chip-demand/exhibits/ex05_equity_vs_fcf.notes.md"
        }
      ]
    },
    {
      "id": "china-and-export-enforcement",
      "title": "The crackdown puts NVIDIA’s sales channels under scrutiny",
      "paragraphs": [
        "On December 8, federal prosecutors unsealed a superseding indictment adding Shuwei “Sam” Shao to the export-control case against Super Micro co-founder Yih-Shyan “Wally” Liaw and former Taiwan office general manager Ruei-Tsang “Steven” Chang. Prosecutors allege that Shao helped finance and procure servers with NVIDIA chips for Singapore-based Megaspeed and its customers in China. Liaw and Chang had been charged in March. A broker separately charged in the March case, Ting-Wei Sun, has pleaded guilty, according to the Justice Department. [[doj-shao|DOJ announcement]] · [[reuters-shao|Reuters on Shao]]",
        "Two suppliers had already acted on Megaspeed. Super Micro says it blocked the company in February 2025 and denies making it a customer or end user. Commerce investigators asked NVIDIA for sales records in May, and the agencies say NVIDIA put Megaspeed on its no-sell list in June. Prosecutors allege that procurement efforts continued through intermediaries after Super Micro’s hold. Super Micro says it has never been a target of the investigation and says a review it commissioned found its compliance personnel acted in good faith. U.S. Attorney Jamie McDonald told ABC News his office had seen no evidence that NVIDIA was complicit in the scheme it charged. [[doj-commerce|Commerce and Justice chronology]] · [[smci-response|Super Micro’s response]] · [[abc-shao|ABC News interview]]",
        "On November 23, U.S. regulators added Megaspeed and six other entities across Malaysia, Singapore and Thailand to the Entity List, citing a significant risk of diversion. The rule requires a license for covered transactions involving listed entities and sets a presumption of denial. Reuters reported that Singapore Prime Minister Lawrence Wong said his country would continue its own investigation. In December testimony, Jensen Huang defended NVIDIA’s compliance and said his understanding was that its review found no evidence substantiating the Megaspeed diversion claims. CNBC reported that Huang could not say how many GPUs Megaspeed and its affiliates had purchased. [[entity-list|Entity List rule]] · [[reuters-singapore|Reuters on Singapore’s investigation]] · [[cnbc-testimony|CNBC on Huang’s House testimony]]",
        "NBC News reported that the Justice Department subpoenaed NVIDIA. A source told NBC that investigators treated NVIDIA as a witness in that probe. NVIDIA told NBC it cooperates with all government requests. Reuters separately reported, citing two people briefed on the matter, that the SEC was examining NVIDIA’s accounting practices. These reports identify different lines of scrutiny. NVIDIA’s own filing supplies the firmest accountability finding. It described weaknesses in senior leadership’s reporting of relationships, escalation of hotline reports and evaluating related-party matters. The company said those weaknesses had caused no misstatement of previously issued financial statements. [[nbc-subpoenas|NBC News]] · [[reuters-sec|Reuters]] · [[late-filing|NVIDIA’s late-filing notice]]",
        "Licenses and sales have already diverged. In January, U.S. regulators moved qualifying H200 chips from a presumption of denial to case-by-case review for China and Macau. NVIDIA reported in July that Chinese restrictions prevented it from selling all the chips it had licenses to ship, and that it took a $400 million H200 charge in the first half. A November U.S. rule extended license requirements to certain exports to data centers providing significant remote access to advanced computing for entities in specified jurisdictions. The policy question now reaches the cloud customer as well as the chip’s shipping destination. [[january-rule|January rule]] · [[july-10q|July 10-Q]] · [[remote-access|November rule]]",
        "The group’s China disclosures show the limit of what sales figures can answer. NVIDIA reported $11.05 billion in October-quarter revenue from direct customers headquartered in China or Hong Kong and separately reported $2.4 billion of Data Center Hopper shipments to China. One figure classifies buyers by headquarters. The other covers a product family and shipment destination. Subtracting them cannot identify the destination of the remaining purchases. Management’s $130 billion guidance for the January quarter already assumes zero Data Center compute revenue from China. [[q3-tables|supplemental geography table]] · [[q3-commentary|CFO commentary]]",
        "The near-term sales risk is in channels outside that zero-China assumption. A license requirement tied to remote access reaches some compute hosted outside China, and restrictions on intermediaries can affect orders booked elsewhere. NVIDIA’s disclosed sales by customer headquarters give investors no way to measure that exposure. The company’s December 4 notice says it is re-evaluating certain shipments of controlled products in Taiwan and the associated accounting and control implications. It gives no shipment value or customer list. [[remote-access|November rule]] · [[late-filing|NVIDIA’s late-filing notice]]"
      ]
    },
    {
      "id": "valuation",
      "title": "How much growth the price requires",
      "paragraphs": [
        "The December 8 close of $129.86 implies roughly $3.13 trillion of equity value using the latest point-in-time share count we verified, dated August 21. At that valuation, a reverse cash-flow model with a 10% discount rate and 3% long-run growth requires about 16% annual revenue growth for five years if NVIDIA can turn 35% of revenue into cash flow for equity holders after the cost of stock compensation. At a 25% margin, required growth rises to roughly 24%. Those assumptions show how much the valuation depends on customers taking delivery and paying, and on NVIDIA retaining enough cash after supporting the buildout. [[market-close|December 8 close]]",
        "NVIDIA’s board reinstated Huang on November 22 while its investigation continued. The board should disclose how much of the $390 billion in supply commitments is firm, how much equipment revenue from customers it supports has turned into cash and how NVIDIA verifies the destination of controlled products. The company puts a dollar figure on the commitments it makes. It should tell investors what customers have agreed to buy in return. [[ceo-return|NVIDIA’s reinstatement filing]]"
      ]
    }
  ],
  "resources": [
    {
      "href": "/blog/nvidia-financing-chip-demand/technical-appendix.md",
      "label": "Technical appendix"
    },
    {
      "href": "/blog/nvidia-financing-chip-demand/claims-register.csv",
      "label": "Claims register · CSV"
    },
    {
      "href": "/blog/nvidia-financing-chip-demand/source-registry.md",
      "label": "Source registry"
    },
    {
      "href": "/blog/nvidia-financing-chip-demand/exhibits/demand_ledger.csv",
      "label": "Demand ledger · CSV"
    }
  ],
  "sources": {
    "late-filing": {
      "title": "NVIDIA’s Q3 FY27 late-filing notice",
      "publisher": "NVIDIA / SEC",
      "date": "2026-12-04",
      "kind": "Company filing",
      "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000095/q3fy27nt10-q.htm",
      "summary": "NVIDIA describes its investigation, material weaknesses and review of certain shipments of controlled products in Taiwan."
    },
    "cnbc-delay": {
      "title": "Nvidia delays its quarterly filing",
      "publisher": "CNBC",
      "date": "2026-12-04",
      "kind": "Reporting",
      "url": "https://www.cnbc.com/2026/12/04/nvidia-says-quarterly-earnings-filing-will-be-delayed.html",
      "summary": "Coverage of the late filing and the internal investigation, including NVIDIA’s disclosures about former sales chief Ajay Puri."
    },
    "q3-commentary": {
      "title": "NVIDIA Q3 FY27 CFO commentary",
      "publisher": "NVIDIA / SEC",
      "date": "2026-11-17",
      "kind": "Unaudited earnings exhibit",
      "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/q3fy27cfocommentary.htm",
      "summary": "The earnings exhibit details supply commitments, guarantees, neocloud conditions, receivables and the fourth-quarter outlook."
    },
    "july-10q": {
      "title": "NVIDIA Q2 FY27 Form 10-Q",
      "publisher": "NVIDIA / SEC",
      "date": "2026-08-26",
      "kind": "Company filing",
      "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000075/nvda-20260726.htm",
      "summary": "The notes describe deferred revenue, customer advances, supply flexibility and extended payment terms."
    },
    "openai-letter": {
      "title": "OpenAI and NVIDIA announce a 10 GW letter of intent",
      "publisher": "OpenAI and NVIDIA",
      "date": "2025-09-22",
      "kind": "Company statement",
      "url": "https://investor.nvidia.com/news/press-release-details/2025/OpenAI-and-NVIDIA-Announce-Strategic-Partnership-to-Deploy-10-Gigawatts-of-NVIDIA-Systems/",
      "summary": "NVIDIA announced its intent to invest up to $100 billion in total, with investment planned in stages as capacity was deployed."
    },
    "openai-february": {
      "title": "OpenAI’s February funding and infrastructure announcement",
      "publisher": "OpenAI",
      "date": "2026-02-27",
      "kind": "Company statement",
      "url": "https://openai.com/index/scaling-ai-for-everyone/",
      "summary": "OpenAI announced $30 billion of NVIDIA investment and described 5 GW of training and inference capacity on Rubin systems."
    },
    "openai-ohio": {
      "title": "OpenAI joins the PORTS-Pike project",
      "publisher": "OpenAI",
      "date": "2026-08-17",
      "kind": "Company statement",
      "url": "https://openai.com/index/openai-joins-ports-pike-project/",
      "summary": "OpenAI describes the planned Ohio campus and when its first 800 MW is expected to become available."
    },
    "ohio-8k": {
      "title": "NVIDIA’s SB Energy guarantee filing",
      "publisher": "NVIDIA / SEC",
      "date": "2026-08-17",
      "kind": "Company filing",
      "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/nvda-20260817.htm",
      "summary": "The filing describes initial guaranteed capacity, possible expansion and triggers for NVIDIA’s guarantee."
    },
    "reuters-ohio": {
      "title": "NVIDIA to provide a guarantee for OpenAI’s Ohio data center",
      "publisher": "Reuters",
      "date": "2026-08-17",
      "kind": "Reporting",
      "url": "https://www.reuters.com/business/media-telecom/nvidia-invest-15-billion-sb-energy-under-openai-data-center-deal-2026-08-17/",
      "summary": "Reuters covers the $105 billion initial guarantee cap, the SB Energy equity investment and the wider financing strategy."
    },
    "ohio-release": {
      "title": "NVIDIA and SB Energy announce the Ohio transaction",
      "publisher": "NVIDIA / SEC",
      "date": "2026-08-17",
      "kind": "Company statement",
      "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000069/sbeoainvidia-portsrelease.htm",
      "summary": "The transaction release describes NVIDIA’s planned $1.5 billion investment and the OpenAI facility."
    },
    "coreweave-8k": {
      "title": "CoreWeave’s residual-capacity agreement",
      "publisher": "CoreWeave / SEC",
      "date": "2025-09-15",
      "kind": "Company filing",
      "url": "https://www.sec.gov/Archives/edgar/data/1769628/000176962825000047/crwv-20250909.htm",
      "summary": "CoreWeave reports the $6.3 billion initial order-form value and the terms under which NVIDIA buys qualifying unsold capacity."
    },
    "cnbc-neocloud": {
      "title": "NVIDIA’s revised neocloud financing disclosures",
      "publisher": "CNBC",
      "date": "2026-11-18",
      "kind": "Reporting",
      "url": "https://www.cnbc.com/2026/11/18/nvidia-neocloud-financing.html",
      "summary": "CNBC reports on the revised commitment language and NVIDIA’s explanation of the timing of its financial support."
    },
    "doj-shao": {
      "title": "Superseding indictment in the server diversion case",
      "publisher": "U.S. Department of Justice",
      "date": "2026-12-08",
      "kind": "Government announcement",
      "url": "https://www.justice.gov/opa/pr/three-defendants-charged-superseding-indictment-conspiring-divert-us-technology-china",
      "summary": "The Department of Justice announces the new charge against Shao, sets out its allegations and reports Sun’s guilty plea."
    },
    "reuters-shao": {
      "title": "U.S. alleges Shao worked with Megaspeed",
      "publisher": "Reuters",
      "date": "2026-12-08",
      "kind": "Reporting",
      "url": "https://www.reuters.com/3fec1b0a85a0/technology/three-people-charged-with-conspiring-divert-nvidia-technology-china-justice-2026-12-08/",
      "summary": "Reuters reports on the charges, Shao’s business role and the allegations involving Megaspeed."
    },
    "doj-commerce": {
      "title": "Commerce and Justice’s Megaspeed timeline",
      "publisher": "U.S. Departments of Commerce and Justice",
      "date": "2026-11-17",
      "kind": "Government statement",
      "url": "https://www.justice.gov/opa/pr/joint-statement-department-commerce-and-department-justice-megaspeed-investigation",
      "summary": "The agencies detail their requests for NVIDIA records and when NVIDIA put Megaspeed on its no-sell list."
    },
    "smci-response": {
      "title": "Super Micro responds to the superseding indictment",
      "publisher": "Super Micro",
      "date": "2026-12-08",
      "kind": "Company statement",
      "url": "https://www.supermicro.com/en/pressreleases/supermicro-issues-statement-us-department-justice-superseding-indictment",
      "summary": "Super Micro says it blocked Megaspeed and describes the findings of the compliance review it commissioned."
    },
    "abc-shao": {
      "title": "U.S. attorney discusses the case against Shao",
      "publisher": "ABC News",
      "date": "2026-12-08",
      "kind": "Reporting and interview",
      "url": "https://abcnews.com/US/3-charged-federal-prosecutors-allegedly-diverting-nvidia-tech/story?id=138757715",
      "summary": "U.S. Attorney Jamie McDonald explains the scope of the allegations and says his office has seen no evidence NVIDIA was complicit in the charged scheme."
    },
    "entity-list": {
      "title": "BIS adds Megaspeed and six other entities",
      "publisher": "Federal Register",
      "date": "2026-11-25",
      "kind": "Final rule",
      "url": "https://www.federalregister.gov/documents/2026/11/25/2026-23999/additions-to-the-entity-list",
      "summary": "The rule adds seven entities with a presumption of denial for license review, effective November 23."
    },
    "reuters-singapore": {
      "title": "Singapore continues its own Megaspeed investigation",
      "publisher": "Reuters",
      "date": "2026-11-24",
      "kind": "Reporting",
      "url": "https://www.reuters.com/5f374b32b07b/world/singapore-investigating-nvidia-linked-megaspeed-after-us-blacklisting-2026-11-24/",
      "summary": "Prime Minister Lawrence Wong tells reporters that Singapore’s investigation will continue."
    },
    "cnbc-testimony": {
      "title": "Jensen Huang’s congressional testimony on Megaspeed",
      "publisher": "CNBC",
      "date": "2026-12-05",
      "kind": "Reporting",
      "url": "https://www.cnbc.com/2026/12/05/nvidia-ceo-huang-said-he-couldnt-recall-key-details-about-megaspeed.html",
      "summary": "CNBC reports Huang’s defense of NVIDIA’s compliance and his account of what he knew about Megaspeed’s purchases."
    },
    "nbc-subpoenas": {
      "title": "Justice Department subpoenas NVIDIA in the Megaspeed probe",
      "publisher": "NBC News",
      "date": "2026-12-01",
      "kind": "Reporting",
      "url": "https://www.nbcnews.com/business/corporations/justice-huang-nvidia-subpoenas-megaspeed-rcna612280",
      "summary": "NBC reports on subpoenas and quotes a source describing NVIDIA as a witness in the investigation."
    },
    "reuters-sec": {
      "title": "Reuters reports SEC scrutiny of NVIDIA’s accounting",
      "publisher": "Reuters",
      "date": "2026-11-20",
      "kind": "Reporting",
      "url": "https://www.reuters.com/5f374b32b07b/world/us-secs-nvidia-probe-is-examining-potential-accounting-issues-sources-say-2026-11-20/",
      "summary": "Reuters cites two people briefed on the matter about the scope of an SEC inquiry."
    },
    "january-rule": {
      "title": "January advanced-computing license review rule",
      "publisher": "Federal Register",
      "date": "2026-01-15",
      "kind": "Final rule",
      "url": "https://www.federalregister.gov/documents/2026/01/15/2026-00789/revision-to-license-review-policy-for-advanced-computing-commodities",
      "summary": "BIS moves some H200-class sales for China and Macau to case-by-case license review, subject to conditions."
    },
    "remote-access": {
      "title": "November advanced-computing remote-access rule",
      "publisher": "Federal Register",
      "date": "2026-11-19",
      "kind": "Interim final rule",
      "url": "https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors",
      "summary": "BIS added license controls for certain chips destined for data centers providing significant remote compute access to entities in designated places."
    },
    "q3-tables": {
      "title": "NVIDIA Q3 FY27 supplemental financial tables",
      "publisher": "NVIDIA / SEC",
      "date": "2026-11-17",
      "kind": "Unaudited earnings exhibit",
      "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000088/supplementalfinancialinfor.htm",
      "summary": "NVIDIA’s supplemental schedules give revenue by the headquarters of its direct customers and report cash flows."
    },
    "market-close": {
      "title": "December 8 market wrap",
      "publisher": "TheStreet",
      "date": "2026-12-08",
      "kind": "Market reporting",
      "url": "https://pro.thestreet.com/market-commentary/software-and-cyber-stocks-lead-a-narrow-advance-ahead-of-the-fomc",
      "summary": "The December 8 wrap records NVIDIA’s closing price at $129.86."
    },
    "ceo-return": {
      "title": "NVIDIA’s CEO reinstatement filing",
      "publisher": "NVIDIA / SEC",
      "date": "2026-11-23",
      "kind": "Company filing",
      "url": "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000090/nvda-20261122.htm",
      "summary": "NVIDIA reports that its board reinstated Jensen Huang while the investigation continued."
    }
  }
};
