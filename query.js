const SECTION_QUERIES = {
  IND: {

    Headlines: [
      // Market pulse
      "Nifty 50", "Sensex", "Bank Nifty", "NSE BSE", "Dalal Street",
      "Indian stock market today", "equity market India", "market rally India",
      "market correction India", "Nifty outlook", "stock market opening India",
      "markets today India", "Nifty weekly expiry", "F&O expiry market",
      // Breadth & indices
      "Nifty Midcap 150", "Nifty Smallcap 250", "Nifty Next 50", "BSE 500",
      "Nifty IT index", "Nifty Auto index", "Nifty Bank index", "Nifty Pharma index",
      "Nifty FMCG index", "Nifty Metal index", "Nifty Energy index", "Nifty Infra index",
      "Nifty Financial Services", "Nifty Realty index", "India VIX",
      // Flows
      "FII buying selling India", "DII investment India", "retail investor participation India",
      "mutual fund flows India", "SIP inflows India", "foreign portfolio investor India",
      // Corporate actions
      "IPO listing India", "IPO GMP", "block deal India", "bulk deal India",
      "stock split India", "bonus issue India", "dividend announcement India",
      "share buyback India", "QIP India", "rights issue India",
      // Market structure
      "GIFT Nifty", "SGX Nifty", "SEBI new regulation", "margin rules India",
      "circuit breaker triggered", "top gainers India", "top losers India",
      "52 week high India", "52 week low India", "market breadth India"
    ],

    Geopolitics: [
      "India Trade Policies", "Economic Sanctions Impact", "Border Trade Economics", "Oil Price Geopolitics",
      "US-India Trade Relations", "G20 Summit Resolutions", "IMF India Forecast", "World Bank India Data", "WTO India rulings", "Export Subsidies",
      "Import Tariff Changes", "Customs Duty Revisions", "Bilateral Trade Agreements", "India Foreign Economic Policy",
      "Asian Trade Dynamics", "Western Trade Alliances", "Emerging Markets Trade", "BRICS Economic Agenda",
      "Defense Exports Revenue", "Diplomatic Trade Ties", "Cross Border Tariffs", "FDI Policy Revisions",
      "Protectionism Market Impact", "Global Trade Wars", "Global South Economic Blocks", "Energy Settlement Currency", "Rupee Trade Settlement",
      "India Trade Deals", "Foreign Policy India", "Modi US visit", "S. Jaishankar", "border news",
      "International Vostro Accounts", "Free Trade Agreements Impact", "Strategic Economic Partnerships", "Macro Geopolitical Risk",
      "Trade Embargoes", "Trade Deficit Metrics", "Inward Remittances India", "Global Supply Chain Disruptions",
      "National Security Spending", "Geopolitical Stress Index Markets", "Maritime Shipping Choke Points", "Ocean Freight Geopolitics"
    ],

    Banking: [
      // RBI & monetary policy
      "RBI monetary policy", "repo rate India", "reverse repo rate",
      "cash reserve ratio India", "statutory liquidity ratio",
      "RBI open market operations", "RBI liquidity management",
      "RBI governor statement", "RBI MPC minutes", "RBI annual report",
      "RBI banking supervision", "RBI prompt corrective action",
      // Credit & asset quality
      "non performing assets India", "gross NPA India", "net NPA banks India",
      "credit growth India", "loan growth India", "retail credit India",
      "corporate loan demand", "MSME credit India", "priority sector lending",
      "bad bank NARCL", "IBC resolution India", "debt restructuring India",
      // Banking metrics
      "net interest margin India", "CASA ratio India", "capital adequacy India",
      "tier 1 capital Indian banks", "ROE ROA banks India",
      "deposit growth India", "MCLR revision", "base rate India",
      // Segments
      "PSU banks India", "private banks India", "small finance banks",
      "payment banks India", "cooperative banks India", "regional rural banks",
      "housing finance India", "microfinance India", "gold loan India",
      // Digital & NBFC
      "NBFC sector India", "shadow banking India", "consumer finance India",
      "digital lending India", "UPI transactions", "CBDC India",
      "fintech regulation India", "digital banking India", "neobank India",
      // Interest rates impact
      "interest rate transmission India", "EMI impact India",
      "home loan rates India", "auto loan rates India", "credit card NPA India"
    ],

    Technology: [
      // Macro IT trends
      "India IT sector outlook", "IT services demand India", "software exports India",
      "IT spending slowdown recovery", "digital transformation India",
      "AI adoption India enterprise", "generative AI India",
      "cloud computing India market", "SaaS India market",
      // Infrastructure
      "data center India expansion", "semiconductor India policy",
      "electronics manufacturing India", "PLI electronics India",
      "5G rollout India", "telecom ARPU India", "fiber broadband India",
      "digital public infrastructure India", "India stack",
      // Regulation & policy
      "data protection law India", "IT Act amendment India",
      "cybersecurity India policy", "AI regulation India",
      "digital services tax India", "tech startup regulation India",
      // Startup ecosystem
      "India startup funding", "venture capital India", "unicorn India",
      "deeptech India", "fintech startup India", "edtech India market",
      "healthtech India", "agritech India", "spacetech India",
      // Sector-specific tech
      "e-commerce India market", "quick commerce India", "digital payments India",
      "online retail India growth", "India gaming market",
      // Workforce
      "IT hiring India", "tech layoffs India", "H1B visa India impact",
      "IT attrition India", "engineering talent India", "GCC India expansion"
    ],

    Commodities: [
      // Precious metals
      "gold price India", "MCX gold", "silver price India", "MCX silver",
      "bullion import India", "gold demand India", "jewellery demand India",
      "RBI gold reserves", "gold ETF India",
      // Energy commodities
      "crude oil India import", "Brent crude impact India", "petroleum pricing India",
      "natural gas India", "LNG import India", "coal India demand",
      "aviation turbine fuel India", "petrol diesel price India",
      "OMC marketing margin India", "oil subsidy India",
      // Base metals
      "copper demand India", "aluminum India", "zinc India", "steel India",
      "iron ore India", "nickel India supply", "MCX metals",
      // Agricultural
      "agri commodity India", "mandi prices India", "edible oil India",
      "oilseed India", "sugar India", "wheat India", "rice India export",
      "pulses India", "cotton India", "rubber India", "spices India export",
      "MSP revision India", "monsoon crop India",
      // Critical minerals
      "lithium India", "cobalt India", "critical minerals India policy",
      "rare earth India", "mineral exploration India",
      // Market infrastructure
      "NCDEX prices", "MCX commodity", "commodity exchange India","food inflation India"
    ],
    Startup: [
  // Funding & VC
  "startup funding India", "venture capital India", "seed funding India",
  "Series A funding India", "Series B funding India", "late stage funding India",
  "Indian startup raises", "angel investors India", "Peak XV Partners India",
  "Accel India funding", "Fund of Funds Startup India", "venture debt India",

  // Unicorns, valuations & IPOs
  "Indian unicorn", "new unicorn India", "startup IPO India", "tech IPO India",
  "SME IPO startup India", "startup valuation India", "down round India startup",
  "soonicorn India",

  // Sectors
  "fintech startup India", "UPI startup India", "edtech startup India",
  "healthtech startup India", "agritech startup India", "SaaS startup India",
  "AI startup India", "generative AI India startup", "quick commerce startup India",
  "D2C brand India", "ecommerce startup India", "EV startup India",
  "spacetech startup India", "deeptech startup India", "climate tech startup India",
  "defence tech startup India",

  // Ecosystem & policy
  "Startup India DPIIT", "startup policy India", "angel tax India",
  "startup incubator India", "startup accelerator India", "IIT incubator startup",
  "Bengaluru startup ecosystem", "tier 2 city startups India",
  "state startup policy India", "ESOP India startup",

  // Companies, founders & stories
  "Swiggy Zepto Blinkit", "PhonePe Paytm startup", "Flipkart startup",
  "Ola Electric", "Byju's", "startup layoffs India", "startup shutdown India",
  "startup profitability India", "Shark Tank India", "founder story India",
  "women entrepreneurs India", "first-time founders India",
  "startup acquisition India", "startup hiring India"
],
    "Economic Reports": [
      // Growth
      "India GDP growth", "India GVA", "India quarterly GDP", "NSO data India",
      "India advance estimate GDP", "India economic growth outlook",
      "India consumption growth", "private investment India",
      "government capex India", "India growth forecast IMF World Bank",
      // Inflation
      "India CPI inflation", "India WPI inflation", "food inflation India",
      "core inflation India", "retail inflation India", "RBI inflation target",
      "India disinflation", "India inflation outlook",
      // Fiscal
      "India fiscal deficit", "India budget deficit", "GST collection India",
      "direct tax collection India", "income tax collection India",
      "India government revenue", "India government expenditure",
      "India fiscal consolidation", "India debt to GDP",
      "state fiscal deficit India", "India capex budget",
      // External sector
      "India current account deficit", "India trade balance",
      "India forex reserves", "rupee dollar rate", "USD INR",
      "India FDI inflows", "India FPI flows", "India remittances",
      "India export growth", "India import data", "India BoP",
      // Activity indicators
      "India PMI manufacturing", "India PMI services", "India IIP data",
      "India core sector output", "India electricity consumption",
      "India auto sales data", "India commercial vehicle sales",
      "India cement dispatch", "India steel consumption",
      "India credit off-take", "India UPI volume",
      // Labour & welfare
      "India unemployment rate", "India PLFS data", "India labour force",
      "India rural wage growth", "India MGNREGA employment",
      "India per capita income", "India poverty data", "India HDI"
    ],

    "Industry Reports": [
      // Manufacturing
      "Industry Outlook","Industry Report","Industry Record","PLI scheme India", "make in India manufacturing", "India industrial output",
      "India factory output", "India production capacity", "MSME India",
      "India industrial corridor", "India special economic zone",
      // Auto
      "India automobile production", "India auto sales", "India EV sales",
      "EV penetration India", "EV policy India", "auto component India",
      "India two-wheeler market", "India commercial vehicle market",
      // Pharma & healthcare
      "India pharma exports", "India API manufacturing", "India drug approval",
      "India healthcare capex", "India hospital sector", "India health insurance",
      "India biotech sector", "India medical devices",
      // Chemicals
      "India specialty chemicals", "India chemical exports",
      "India agrochemical", "India petrochemical",
      // Real estate & infra
      "India real estate demand", "housing sales India", "office space India",
      "India infrastructure projects", "India road construction",
      "India port capacity", "India airport expansion", "India metro rail",
      "India smart cities", "India water infrastructure",
      // Consumer
      "India FMCG volume growth", "India consumer demand", "India rural consumption",
      "India urban consumption", "India retail sector", "India QSR sector",
      // Other sectors
      "India textile exports", "India garment sector", "India aviation traffic",
      "India tourism revenue", "India logistics sector", "India cold chain",
      "India defence production", "India space sector", "India shipbuilding",
      "India cement industry", "India sugar sector", "India paper industry"
    ],

    "M/A and CAPEX": [
      // M&A
      "Corporate Mergers and Acquisitions", "Takeover Regulations SEBI", "Corporate Demergers Value Unlocking",
      "Joint Venture Announcements", "Corporate Restructuring Exercises", "Capital Expenditure Cycles", "Private CAPEX Revival",
      "Capacity Expansion Announcements", "Greenfield Project Approvals", "Brownfield Project Scaleups", "Antitrust CCI Approvals",
      "Private Equity Exits", "Venture Capital Deployments", "Leveraged Buyout Activity", "Strategic Stake Divestments",
      "PSU Divestment Targets", "Asset Monetization Pipeline", "Corporate Debt Restructuring",
      "NCLT Resolution Outcomes", "IBC Recovery Rates", "Share Buyback Programs",
      "Open Offer Valuations", "Corporate Fund Raising", "QIP Institutional Demand",
      "FDI Deal Flow", "Cross Border M&A Volumes", "Industrial Setup Clearances",
      "Corporate Order Book Accumulation", "Tender and Contract Awards", "Letter of Intent Disclosures",
      "Greenfield Manufacturing India", "Brownfield Expansion Projects", "Industrial Capacity Addition India","IPO Listing M&A impact",
      "M&A deals India","New stores","New outlets","New factory",
    "acquisition announcement India",
    "company acquisition news India",
    "takeover bid India",
    "strategic acquisition company India",
    "merger approval company India",
    "acquisition deal value announced India when:7d",
    "hostile takeover India when:7d",
    "industry consolidation India when:7d",
    "stake acquisition announcement India when:7d",
    "promoter stake sale acquisition India when:7d",
    "private equity acquisition India when:7d",
    "buyout deal India when:7d",
    "strategic stake investment company India when:7d",
    "cross border acquisition India when:7d",
    "minority stake acquisition India when:7d",
    "acquisition by listed companies India when:7d",
    "divestment sale business unit India when:7d",
    "merger acquisition announcement India today",
    "latest M&A deal news India",
    "new factory inauguration India",
    "capital expenditure plan company India",
    "capex announcement company India",
    "company expansion plan India",
    "greenfield project company India",
    "brownfield expansion company India",
    "plant expansion announcement India when:7d",
    "capacity expansion company India when:7d",
    "new manufacturing facility India company when:7d",
    "production capacity increase company India when:7d",
    "factory expansion company India when:7d",
    "capacity addition company India when:7d",
    "production expansion plan company India when:7d",
    "investment in new plant company India when:7d",
    "company investing in expansion India when:7d",
    "large capex announcement company India when:7d",
    "order book expansion leading to capacity increase India when:7d",
    "company scaling production capacity India when:7d",
    "multi year capex plan company India when:7d",
    "company investing in new facility India when:7d",
    "expansion of manufacturing capacity India company when:7d",
    "Adani Group capex latest", "Reliance Industries investment project", "Tata Group manufacturing expansion", "Mahindra capex forecast", "corporate capex today"
    ],

    Energy: [
      // Oil & gas
      "India oil refining", "India upstream exploration",
      "India oil marketing companies", "India LNG terminal",
      "India city gas distribution", "India gas pipeline",
      "India ethanol blending", "India biofuel",
      // Renewables
      "India renewable energy capacity", "India solar energy",
      "India wind energy", "India green hydrogen",
      "India energy transition", "India clean energy policy",
      "India renewable auction", "India rooftop solar",
      "India solar module manufacturing", "India battery storage",
      // Conventional power
      "India thermal power", "India coal power", "India gas power plant",
      "India peak power demand", "India electricity generation",
      "India power grid", "India transmission capacity",
      "India power deficit", "India DISCOM losses", "India electricity tariff",
      // Policy & finance
      "India energy policy", "India power sector reform",
      "India renewable energy financing", "India green bond",
      "India DISCOM reform", "India smart metering",
      "India nuclear power", "India hydro power",
      "India carbon credit", "India net zero target",
      "India energy security", "India coal mine auction"
    ],

    "Globalization and Trade": [
      "Global Supply Chain Realignment", "Nearshoring Economics", "China Plus One Beneficiaries", "Export Competitiveness Index",
      "Free Trade Agreements Scope", "Bilateral Trade Negotiations", "Global Shipping Capacity", "Ocean Freight Rate Indices", "Container Shortage Dynamics", "Port Cargo Traffic Metrics",
      "Logistics Cost Optimization", "Cross-Border Digital Trade", "International Business Expansion",
      "Multinational Operations", "Outsourcing Industry Trends", "Business Process Management Revenue",
      "Software Services Exports", "Pharmaceutical Generic Exports", "Engineering Goods Demand",
      "Agri Commodity Export Controls", "Remittances Inflow Data", "Diaspora Direct Investments",
      "Supply Chain Constraints", "Exports India", "Imports India", "Shipping Freight Rates",
      "Adani Ports", "Container Shortage", "Global Outsourcing",
      "India SEZ export", "India software service export",
      "India pharmaceutical export", "India engineering export",
      "India textile export", "India gems jewellery export",
      "India FTA utilization", "India trade with EU",
      "India trade with US", "India trade with UAE",
      "India remittance inflow", "India NRI investment",
      "India global value chain", "India trade facilitation",
      "India customs modernization", "India digital trade"
    ],

    "Politics and Macro": [
      "India election market impact", "India policy continuity",
      "India coalition government economy", "India budget expectations",
      "India reform agenda", "India structural reform",
      "India regulatory environment", "India ease of doing business",
      "India state election economy", "India political stability premium",
      "India central bank independence", "India fiscal policy",
      "India monetary fiscal coordination", "India sovereign rating",
      "India global standing economy", "India multilateral engagement",
      "India climate commitment economy", "India net zero economy",
      "India population dividend", "India demographic economy",
      "India inequality growth", "India urbanization economy"
    ],

    "Policies and Incentives": [
       // PLI & manufacturing incentives
  "PLI scheme India", "production linked incentive",
  "manufacturing subsidy India", "government incentive industry India",
  "industrial subsidy India", "capital subsidy India",
  "export incentive India", "RODTEP scheme", "duty drawback India",
  "SEZ incentive India", "industrial park incentive India",

  // Sector specific subsidies
  "EV subsidy India", "solar subsidy India", "green hydrogen incentive India",
  "semiconductor subsidy India", "fertilizer subsidy India",
  "ethanol subsidy India", "defence offset India",
  "affordable housing subsidy India", "food subsidy India",
  "urea subsidy India", "MSME subsidy India",

  // Tax policy
  "corporate tax India", "tax holiday India", "tax exemption India",
  "capital gains tax India", "STT revision India",
  "GST rate change India", "GST exemption India",
  "income tax reform India", "surcharge India",
  "startup tax policy India", "angel tax India",
  "minimum alternate tax India", "concessional tax rate India",

  // Government spending & orders
  "government capex India", "government order India",
  "defence procurement India", "railway order India",
  "road project award India", "government tender India",
  "PSU order book India", "infrastructure contract India",
  "government contract award India", "bulk order India",

  // SEBI & market regulation
  "SEBI circular India", "SEBI new regulation",
  "SEBI insider trading", "SEBI disclosure norms",
  "SEBI F&O regulation", "SEBI algo trading rule",
  "SEBI mutual fund rule", "SEBI FPI regulation",
  "SEBI delisting regulation", "SEBI takeover code",
  "SEBI corporate governance", "SEBI listing obligation",
  "SEBI penalty order", "SEBI ban India",

  // RBI regulation
  "RBI regulation bank", "RBI NBFC regulation",
  "RBI digital lending regulation", "RBI payment regulation",
  "RBI forex regulation FEMA", "RBI enforcement action",
  "RBI prompt corrective action", "RBI banking license",

  // Sectoral regulation
  "TRAI regulation India", "IRDAI insurance regulation India",
  "PFRDA pension regulation India", "CCI order India",
  "DGCA aviation regulation India", "FSSAI food regulation India",
  "drug price control India NPPA", "pharma regulation India",
  "environment clearance India", "pollution regulation India",
  "mining regulation India", "land acquisition India",

  // Policy changes with business impact
  "import duty change India", "customs duty revision India",
  "FDI policy change India", "FDI limit sector India",
  "price control India", "essential commodity act India",
  "MSP increase India", "labour code India",
  "data localisation India", "digital regulation India",
  "competition law India", "antitrust India CCI",

  // Large stake purchases
  "FII large stake India", "institutional block deal India",
  "government stake sale India", "strategic stake acquisition India",
  "open market purchase India", "creeping acquisition India",
  "bulk deal large India", "anchor investor India"
    ],

    "Earnings Watch": [
      "Quarterly Earnings India", "Q1 Results", "Q2 Results", "Q3 Results", "Q4 Results",
      "Profit After Tax", "EBITDA Margins India", "Revenue Growth India", "Earnings Call Transcript",
      "Management Commentary India", "Guidance Downgrade India", "Guidance Upgrade India",
      "Dividend Announcements", "EPS Growth India", "Corporate Earnings Season", "Financial Results India",
      "Nifty 50 Earnings", "Sensex Q-o-Q Growth", "Midcap Earnings Performance", "Smallcap Profitability",
      "TCS Q3 Results", "Reliance Earnings", "HDFC Bank Results"
    ],

    Regulatory: [
      "SEBI circular", "SEBI order", "SEBI regulation India",
      "SEBI insider trading", "SEBI fraud order", "SEBI disclosure norms",
      "SEBI mutual fund regulation", "SEBI FPI regulation",
      "SEBI derivatives regulation", "SEBI algo trading",
      "SEBI corporate governance", "SEBI listing obligations",
      "RBI banking regulation", "RBI NBFC regulation",
      "RBI payment system regulation", "RBI foreign exchange regulation",
      "FEMA India", "RBI enforcement action",
      "CCI competition order India", "CCI merger approval India",
      "NCLT order India", "NCLAT India", "IBC insolvency order",
      "income tax order India", "GST notice India",
      "ED enforcement India", "SFIO investigation India",
      "stock exchange surveillance India", "NSE BSE circular",
      "India financial regulation update", "MCA corporate law India"
    ]
  },

  INT: {

    Headlines: [
      // US markets
      "S&P 500", "Nasdaq composite", "Dow Jones", "Russell 2000",
      "Wall Street", "US equity market", "US stock market today",
      "US market rally correction", "US market outlook",
      // Global indices
      "Euro Stoxx 600", "FTSE 100", "DAX Germany", "CAC 40 France",
      "Nikkei 225", "Hang Seng", "Shanghai composite", "ASX 200",
      "MSCI World", "MSCI emerging markets", "global equity markets",
      // Volatility & flows
      "VIX fear index", "global market volatility", "risk on risk off",
      "institutional investor flows", "hedge fund positioning",
      "short interest global", "options market sentiment",
      // Corporate actions
      "global IPO market", "stock buyback S&P 500",
      "dividend cut increase global", "corporate spin-off",
      "stock split global", "earnings driven rally",
      // Fixed income signals
      "US Treasury yield", "yield curve inversion", "bond market signal",
      "credit spread widening", "high yield market", "investment grade bonds",
      // Currency
      "dollar index DXY", "EUR USD", "JPY USD", "GBP USD",
      "currency market volatility", "safe haven flows"
    ],

    Geopolitics: [
      "US China trade war", "US China decoupling", "China Taiwan risk",
      "Russia Ukraine economic impact", "Middle East conflict oil",
      "Iran nuclear sanctions", "North Korea provocation markets",
      "global sanctions regime", "economic warfare",
      "OPEC plus geopolitics", "energy security Europe",
      "NATO defense spending", "Indo Pacific security economy",
      "South China Sea trade routes", "Red Sea shipping crisis",
      "Suez Canal disruption", "global maritime security",
      "US dollar weaponization", "SWIFT exclusion impact",
      "sovereign asset freezes", "global de-dollarization",
      "G7 sanctions coordination", "UN Security Council economy",
      "global supply chain security", "friend-shoring ally-shoring",
      "export control semiconductors", "technology decoupling",
      "critical mineral geopolitics", "rare earth supply chain",
      "global food security geopolitics", "water scarcity economy"
    ],

    Banking: [
      // Central banks
      "Federal Reserve rate decision", "FOMC meeting outcome",
      "Fed balance sheet", "quantitative tightening Fed",
      "ECB rate decision", "Bank of England MPC",
      "Bank of Japan yield curve", "BoJ policy normalization",
      "People's Bank of China", "global central bank coordination",
      "central bank pivot", "rate cut expectations global",
      // Banking sector health
      "global banking stress", "bank capital adequacy Basel",
      "systemic risk banking", "too big to fail",
      "banking sector NPA global", "commercial real estate loans",
      "US regional bank stress", "European bank profitability",
      // Credit markets
      "global credit growth", "private credit market",
      "leveraged loan market", "CLO market", "high yield spread",
      "corporate bond issuance", "sovereign bond auction",
      "emerging market debt", "global debt refinancing",
      // Digital & fintech
      "crypto regulation global", "stablecoin regulation",
      "CBDC global rollout", "global fintech regulation",
      "open banking global", "banking as a service",
      // Profitability
      "net interest income global banks", "investment banking revenue",
      "trading revenue global banks", "wealth management AUM",
      "global banking M&A", "bank cost cutting"
    ],

    Technology: [
      // AI
      "artificial intelligence economy", "AI investment global",
      "large language model market", "generative AI enterprise",
      "AI semiconductor demand", "AI data center power demand",
      "AI regulation global", "AI safety policy",
      "AI productivity impact", "AI job displacement",
      // Semiconductors
      "semiconductor supply chain", "chip shortage surplus",
      "TSMC capacity", "Intel foundry", "Samsung memory",
      "semiconductor capex cycle", "chip export controls",
      "advanced packaging semiconductor", "HBM memory demand",
      // Cloud & software
      "cloud infrastructure spending", "hyperscaler capex",
      "SaaS growth slowdown", "enterprise software demand",
      "cybersecurity spending global", "cloud migration",
      // Hardware & consumer tech
      "smartphone market global", "PC market recovery",
      "consumer electronics demand", "wearable technology market",
      // Regulation
      "big tech antitrust global", "digital markets act EU",
      "tech regulation US", "data privacy global",
      "digital services tax global", "platform regulation",
      // Emerging tech
      "quantum computing progress", "autonomous vehicle market",
      "robotics automation economy", "biotech AI drug discovery",
      "space economy commercial", "AR VR metaverse market"
    ],

    Commodities: [
      // Energy
      "Brent crude oil price", "WTI crude futures",
      "natural gas global price", "LNG spot price",
      "OPEC production cut", "US shale oil output",
      "oil demand outlook", "oil inventory data",
      "energy commodity market", "oil refining margins",
      // Metals
      "gold spot price", "silver futures", "platinum palladium",
      "copper global demand", "aluminum smelting",
      "iron ore China demand", "steel global output",
      "zinc nickel market", "lithium price",
      "cobalt supply chain", "rare earth price",
      // Agricultural
      "wheat global price", "corn futures", "soybean global",
      "agricultural commodity global", "food commodity inflation",
      "global grain supply", "fertilizer price global",
      "sugar global market", "cocoa coffee global",
      // Critical minerals
      "critical mineral supply chain", "battery metal demand",
      "uranium nuclear fuel", "copper electrification demand",
      "green energy commodity demand", "commodity supercycle",
      // Market dynamics
      "commodity trading global", "commodity ETF flows",
      "dollar commodity correlation", "commodity demand China"
    ],
    Startup: [
  // Funding & VC
  "startup funding global", "venture capital funding", "seed round raised",
  "Series A funding", "Series B funding", "mega round startup",
  "Andreessen Horowitz", "Y Combinator", "Sequoia Capital",
  "SoftBank Vision Fund", "sovereign wealth fund startups", "venture debt",

  // Valuations & exits
  "new unicorn startup", "decacorn startup", "tech IPO", "startup IPO filing",
  "SPAC startup", "startup acquisition", "down round valuation",
  "secondary sale startup",

  // Sectors
  "AI startup funding", "generative AI startup", "AI agents startup",
  "fintech startup", "crypto startup", "biotech startup funding",
  "healthtech startup", "climate tech startup", "clean energy startup",
  "EV startup", "robotics startup", "humanoid robot startup", "space startup",
  "defense tech startup", "cybersecurity startup", "SaaS startup",
  "quantum computing startup", "semiconductor startup",

  // Ecosystem & regions
  "Silicon Valley startups", "European startup ecosystem", "Southeast Asia startups",
  "China startups", "Middle East startups", "Africa startups",
  "Latin America startups", "startup accelerator", "startup regulation",
  "startup visa",

  // Founders, stories & trends
  "startup layoffs", "startup shutdown", "founder story", "serial entrepreneur",
  "first-time founders", "women founders funding", "Techstars demo day",
  "TechCrunch Disrupt", "startup pivot", "bootstrapped startup",
  "startup hiring", "startup revenue growth"
],
    "Economic Reports": [
      // US data
      "US GDP growth", "US CPI inflation", "US PCE deflator",
      "US nonfarm payrolls", "US unemployment rate",
      "US retail sales", "US consumer confidence",
      "US ISM manufacturing PMI", "US ISM services PMI",
      "US housing starts permits", "US durable goods orders",
      "US trade deficit", "US current account",
      "US federal deficit", "US debt ceiling",
      "Fed beige book", "US productivity data",
      // Eurozone
      "Eurozone GDP", "Eurozone inflation CPI",
      "Eurozone PMI", "Eurozone unemployment",
      "German economic data", "ECB economic bulletin",
      "Eurozone trade balance", "EU fiscal rules",
      // China
      "China GDP growth", "China industrial output",
      "China retail sales", "China PMI",
      "China trade surplus", "China deflation",
      "China property market economy", "China youth unemployment",
      "China credit growth", "PBOC stimulus",
      // Global
      "global PMI composite", "IMF world economic outlook",
      "World Bank global forecast", "OECD economic outlook",
      "global inflation trajectory", "global recession probability",
      "emerging market growth", "global trade volume",
      "global current account imbalances", "sovereign debt global",
      "stagflation risk global", "global disinflation"
    ],

    "Industry Reports": [
      "Global Manufacturing PMIs", "Global Industry Sector Outlooks", "Supply Chain Resilience Interventions",
      "Renewable Energy Investments", "Global Automobile Sales Forecast", "Pharmaceutical Patent Cliffs",
      "Electric Vehicle Adoption Rates", "Aviation Equipment Manufacturing", "Global Maritime Freight", "E-commerce Penetration Rates", "Brick and Mortar Retail Deflation",
      "Luxury Goods Demand Elasticity", "FMCG Pricing Power", "Global Healthcare Expenditures",
      "Biotech Clinical Trial Milestones", "Corporate Real Estate Contraction", "Global Construction Output", "Semiconductor Lithography Equipment",
      "EV Adoption Rate", "Global Tourism", "Cruise Lines",
      // Autos & mobility
      "global EV sales",
      // Healthcare & pharma
      "global pharma market", "biotech sector outlook",
      "drug pipeline clinical trials", "pharmaceutical M&A",
      "healthcare spending global", "medical device market",
      "GLP-1 obesity drug market", "biosimilar market",
      // Consumer
      "global FMCG pricing power",
      "consumer staples outlook", "e-commerce penetration global",
      "retail sales global", "consumer discretionary outlook",
      // Industrial
      "global manufacturing outlook", "industrial automation",
      "robotics market", "aerospace defense industry","Shipping Industry","Sugar Industry",
      "global construction output", "infrastructure investment global", "Semiconductor Industry",
      "Data Center Industry","Cement Industry","Speciality Chemical Industry","Petro Chemical industry",
      "Steel Industry","Copper Industry","Aluminum Industry","Zinc Industry","Non-Ferros Metals","iron Industry",
      "Jewellery Industry","Power Industry","Alcohol Industry","Tyre Industry","Automobile Industry", "Paint Industry",
      "Paper Industry","Packaging Industry","Leather Industry","Textile Industry","Apparel Industry", "Cable Industry",
      "Wire Industry", "Battery Industry","Oil Industry",
      // Energy transition
      "renewable energy investment", "solar wind project pipeline",
      "energy storage market", "green hydrogen economy",
      "carbon capture industry", "nuclear energy revival",
      // Real estate
      "commercial real estate global", "office vacancy rates",
      "data center real estate", "logistics real estate",
      "residential real estate global", "REITs outlook global",
      // Other
      "global tourism recovery", "airline industry profitability",
      "shipping freight market", "global logistics trends",
      "global agriculture outlook", "food processing industry"
    ],

    "M/A and CAPEX": [
      "Global Mergers and Acquisitions Volume", "Corporate CAPEX Supercycle", "Inorganic Corporate Growth Strategy", "Cross-border Deal Approvals",
      "Hostile Takeover Bids when:14d", "Leveraged Buyout Financing when:14d", "Private Equity Dry Powder when:14d", "Venture Capital Valuation Resets when:14d", "Corporate Spin-offs Valuation when:14d",
      "Conglomerate Divestitures when:14d", "Antitrust Blocked Mergers when:14d", "FTC Premerger Notifications when:7d", "European Commission M&A Scrutiny when:7d",
      "Corporate Capital Allocation Strategies when:14d", "Foreign Direct Investments Greenfield when:14d", "Global Infrastructure Deficit Spending when:14d",
      "Big Tech M&A consolidation when:7d", "Pharma Licensing acquisitions when:7d", "Energy Industry Consolidation when:7d", "Tech Sector Buyouts when:7d", "Broadcom VMware merger latest",
      "latest global M&A deals", "global capex cycle news today"
    ],

    Energy: [
      "Utility Scale Renewable Energy", "Global Solar Capacity", "Offshore Wind Profitability",
      "Green Hydrogen Production Costs", "Global EV Transition", "Solid State Battery Commercialization",
      "Peak Fossil Fuel Demand Scenarios", "Global Oil Majors Capex", "OPEC Production Compliance", "US Shale Output Responsiveness", "Small Modular Nuclear Reactors",
      "Uranium Enrichment Capacity", "Carbon Capture Viability",
      "Global Climate Change Commitments", "Net Zero Emissions Mandates", "Carbon Border Adjustment Mechanisms",
      "European Energy Independence", "Grid Modernization Capital", "Smart Grid Implementations",
      "ExxonMobil", "Chevron", "BP", "Shell", "Nuclear Energy Global",
      // Renewables
      "global solar capacity", "offshore wind market",
      "renewable energy investment", "green hydrogen production cost",
      "energy storage global", "battery technology advancement",
      "solar panel manufacturing global", "wind turbine market",
      // Oil & gas
      "OPEC production policy", "US shale production",
      "global oil demand forecast", "peak oil demand",
      "oil major capex", "LNG market global",
      // Grid & transition
      "power grid modernization", "electricity demand global",
      "energy transition economics", "carbon capture storage",
      "net zero emissions pathway", "carbon pricing global",
      "green premium energy", "energy security policy",
    ],

    "Globalization and Trade": [
      "Supply Chain Friendshoring", "Production Nearshoring trends", "US Reshoring Initiatives", "China Plus One Global Capital Flows",
      "Global Export Contraction", "Multilateral Trade Agreements", "Global Tariffs Imposition",
      "Protectionist Economic Policies", "WTO Trade Arbitration", "Global Logistics Capacity", "Air Freight Yields",
      "Ocean Freight Reliability", "Global Canal Transit Congestion", "Port Automation Infrastructure",
      "Cross-Border E-commerce Regulations", "Global IT Outsourcing", "Foreign Direct Investment Outflows",
      "Multinational Subsidary Operations", "Competitive Currency Devaluations", "Global De-dollarization Trends",
      "Remote Work Productivity Trends", "Structural Labor Shortages", "Maersk", "Panama Canal Congestion", "Suez Canal Shipping"
    ],

    "Politics and Macro": [
      "US election economic impact", "US presidential policy markets",
      "Congress budget gridlock", "US fiscal trajectory",
      "European election economy", "UK economic policy",
      "China political economy", "Xi Jinping economic policy",
      "Japan economic reform", "Abenomics successor",
      "emerging market political risk", "EM election calendar",
      "global populism economy", "wealth tax capital flight",
      "US dollar hegemony", "global reserve currency",
      "US debt sustainability", "sovereign debt crisis",
      "IMF bailout program", "global fiscal austerity",
      "G7 G20 economic coordination", "multilateral institution reform",
      "climate policy economics", "carbon tax global",
      "global AI governance", "tech sovereignty",
      "semiconductor export controls geopolitics",
      "strategic stockpiling critical goods",
      "global demographic trends economy",
      "aging population economy", "immigration economic impact"
    ],

    "Policies and Incentives": [
       "US Inflation Reduction Act", "IRA clean energy subsidy",
  "CHIPS Act semiconductor subsidy", "US manufacturing subsidy",
  "US defence procurement", "Pentagon contract award",
  "US infrastructure bill spending", "US clean energy tax credit",
  "US EV tax credit", "US solar subsidy",
  "US R&D tax credit", "US export subsidy",
  "US agricultural subsidy", "US farm bill",

  // EU policy & incentives
  "EU Green Deal subsidy", "EU industrial policy",
  "EU semiconductor subsidy", "EU defence spending",
  "EU clean energy incentive", "EU carbon border adjustment",
  "EU state aid approval", "EU strategic autonomy subsidy",
  "EU battery manufacturing incentive", "EU hydrogen subsidy",

  // China policy
  "China EV subsidy", "China semiconductor policy",
  "China industrial subsidy", "China state enterprise support",
  "China stimulus policy", "China tax incentive",
  "China manufacturing incentive", "China green energy subsidy",

  // Other major economies
  "Japan semiconductor subsidy", "Japan green transformation",
  "South Korea chipmaker subsidy", "India PLI global",
  "UK industrial policy", "Germany industrial subsidy",
  "Australia critical mineral subsidy",

  // Tax policy global
  "global minimum corporate tax", "Pillar Two implementation",
  "US corporate tax change", "EU digital services tax",
  "wealth tax global", "capital gains tax global",
  "carried interest tax", "financial transaction tax global",
  "R&D tax incentive global", "patent box regime",

  // Government large orders & procurement
  "US defence contract award", "NATO defence spending",
  "government large contract global", "defence procurement global",
  "infrastructure contract global", "government tender global",
  "Pentagon budget allocation", "EU defence order",

  // SEC & US market regulation
  "SEC rule making", "SEC enforcement action",
  "SEC climate disclosure rule", "SEC crypto regulation",
  "SEC short selling rule", "SEC insider trading",
  "CFTC derivatives regulation", "US financial regulation",
  "Dodd Frank revision", "US banking regulation",

  // Global antitrust & competition
  "FTC antitrust action", "DOJ antitrust suit",
  "EU competition enforcement", "EU antitrust fine",
  "big tech antitrust global", "merger blocked regulator",
  "competition regulation global", "monopoly investigation global",

  // Sectoral regulation global
  "AI regulation global", "EU AI Act",
  "crypto regulation global", "stablecoin legislation",
  "pharma pricing regulation US", "drug price negotiation",
  "data privacy regulation global", "GDPR enforcement",
  "ESG disclosure mandate", "sustainability reporting regulation",
  "carbon pricing global", "emissions regulation global",
  "platform regulation global", "digital market act",

  // Large institutional buying
  "sovereign wealth fund acquisition", "large stake purchase global",
  "institutional block trade global", "Warren Buffett buy",
  "Berkshire Hathaway stake", "activist investor stake",
  "pension fund large purchase", "sovereign fund investment"
    ],

    "Earnings Watch": [
      "S&P 500 earnings season", "Wall Street quarterly results",
      "Nasdaq earnings", "US corporate earnings",
      "European earnings season", "global earnings growth",
      "earnings per share beat miss", "revenue growth global",
      "EBITDA margin compression expansion", "operating leverage",
      "forward guidance global", "earnings revision global",
      "profit warning global", "earnings downgrade",
      "tech sector earnings", "financial sector earnings",
      "consumer earnings results", "industrial earnings",
      "healthcare earnings", "energy sector results",
      "margin squeeze input costs", "pricing power earnings",
      "buyback accretion EPS", "dividend growth global",
      "annual general meeting global", "analyst estimate revision"
    ],

    Regulatory: [
      "SEC enforcement action", "SEC rule making",
      "FTC regulation", "DOJ antitrust global",
      "EU competition enforcement", "European Central Bank supervision",
      "Basel III implementation", "global banking regulation",
      "FSOC systemic risk", "financial stability board",
      "crypto regulation SEC CFTC", "stablecoin legislation",
      "AI regulation EU US", "algorithmic trading regulation",
      "ESG disclosure mandate", "climate risk financial regulation",
      "data privacy GDPR", "data localization regulation",
      "antitrust big tech global", "digital market regulation",
      "pharmaceutical FDA approval", "drug pricing regulation",
      "healthcare regulation global", "insurance regulation global",
      "global accounting standard IFRS", "audit regulation global",
      "insider trading enforcement global", "market manipulation probe",
      "sanctions compliance global", "AML regulation global",
      "global tax enforcement OECD", "transfer pricing regulation"
    ]
  }
};

module.exports = { SECTION_QUERIES };
