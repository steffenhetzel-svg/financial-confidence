// 22 new learning modules for Mindvest — drop these into data.ts alongside the existing 8
// Format matches existing modules exactly: id, category, title, description, duration, objectives[], body[], checklist[]
// Categories: "savings" | "retirement" | "investing" | "expat" | "decision" | "protection"

export const newModules = [

  // ─── SAVINGS ────────────────────────────────────────────────────────────────

  {
    id: "sav-2",
    category: "savings",
    title: "Setting Your Savings Rate",
    description: "How much of your income should you actually save — and how to decide.",
    duration: "10 min",
    objectives: ["Calculate a realistic savings rate", "Separate fixed from variable savings", "Build a savings rate review habit"],
    body: [
      "A savings rate is not an arbitrary target. It is the percentage of your net income that you consistently move out of your spending account before lifestyle decisions consume it. The reason it matters is compounding: a higher rate started early creates a gap between where you end up and where a lower rate would have taken you that no later effort can fully close.",
      "There is no universal savings rate that applies to every situation. A common starting point is 20% of net income, but for expats in high-cost locations with school fees, home-country remittances, or large housing costs, 10–15% is more realistic in the early years. The more important variable is consistency, not the exact number. A savings rate you sustain beats a target you abandon.",
      "Separate your savings into fixed and variable. Fixed savings are non-negotiable: emergency fund contributions, pension or EOSB replacement savings, and any contractual savings commitments. Variable savings are discretionary — they flex with income windfalls, bonuses, or one-off high-expense months. Treating fixed savings as a bill due on salary day removes the willpower requirement.",
      "For expats, the savings rate calculation is complicated by currency. If you earn in AED but plan to retire or return to Germany, the UK, or Australia, a portion of your savings needs to be denominated in or correlated to the currency of your future spending. Saving 20% in AED while planning to spend in EUR creates a hidden currency mismatch that only surfaces when you need the money.",
      "Review your savings rate every 6 months or after any salary change. Most expat professionals underestimate how much their lifestyle cost expands as income grows — annual raises get absorbed by lifestyle before savings increase. Set a rule: at least half of every pay increase goes to savings before it touches the spending account."
    ],
    checklist: [
      "Calculate your net monthly income after tax and mandatory deductions",
      "List your fixed savings commitments (emergency fund, pension, contractual) — these are non-negotiable",
      "Calculate your current savings rate as a percentage of net income",
      "Decide what your target rate is and when you will reach it",
      "Set a standing transfer for fixed savings on the day after salary arrives",
      "Schedule a 6-month savings rate review — ideally after your annual salary review"
    ]
  },

  {
    id: "sav-3",
    category: "savings",
    title: "Multi-Currency Savings",
    description: "Managing savings when your income, obligations, and future spending span different currencies.",
    duration: "13 min",
    objectives: ["Map your currency exposure", "Choose the right currency for each savings goal", "Reduce currency mismatch risk"],
    body: [
      "Multi-currency savings is not about speculation on exchange rates. It is about matching the currency of your savings to the currency of the expense it is intended to fund. When there is a mismatch — savings in AED, future school fees in GBP — you carry exchange rate risk as a background cost that most people ignore until it surfaces at the worst moment.",
      "Start by mapping your currency exposures. Income currency, emergency fund currency, day-to-day spending currency, home-country obligations (mortgage, maintenance, family transfers), and long-term goal currencies (retirement destination, education country, property market). Most expats in the UAE have 2–4 currency exposures simultaneously. Each requires a conscious decision.",
      "The practical rule: hold savings in the currency you will spend them in, unless you have a reason to hold a different one. Your emergency fund should be in your primary spending currency — the one your rent, food, and school fees are invoiced in. If that is AED, hold AED. A globally accessible currency like USD or EUR is an acceptable proxy if your primary spending currency is less liquid, but introduces an extra conversion step in an emergency.",
      "For long-term goals — retirement, property purchase in another country — the currency question becomes more complex. You need to either accept the exchange rate risk (and plan for it) or hedge it by holding assets denominated in or correlated to the target currency. Holding European equity funds for a planned European retirement, or UK property for a planned UK return, is a form of natural currency matching.",
      "Transaction costs on currency conversion compound silently. Bank transfer fees, exchange rate spreads, and conversion costs on international transfers erode savings over time. Using a multi-currency account or a transfer service with transparent rates for regular home-country remittances reduces this friction significantly compared to standard bank transfers."
    ],
    checklist: [
      "List every currency in which you currently have income, savings, or obligations",
      "For each savings goal, identify the currency it will ultimately be spent in",
      "Check that your emergency fund is held in your primary spending currency",
      "Identify any savings goals where your current currency does not match the future spending currency",
      "Review the cost of your regular international transfers — compare your current bank rate to a dedicated transfer service",
      "If you have significant long-term savings in a mismatched currency, note this as a risk to address"
    ]
  },

  {
    id: "sav-4",
    category: "savings",
    title: "Goal-Based Savings",
    description: "How to organise savings around specific goals so money reaches the right place at the right time.",
    duration: "11 min",
    objectives: ["Define and name each savings goal", "Assign timelines and amounts", "Separate goal pots to avoid cross-contamination"],
    body: [
      "A savings account with an undifferentiated balance is an invitation to spend. Without a named purpose and a target, it functions as a reservoir that any expense can draw from. Goal-based savings replaces that reservoir with a set of named pots, each with a specific purpose, timeline, and target balance.",
      "The most common goals for internationally mobile professionals: emergency fund (3–9 months expenses, shortest timeline), children's education (medium term, 5–15 years, large absolute amount), property (medium-to-long term, highly variable), retirement (longest timeline, requires most capital), and transition buffer (short-to-medium term — the money you need if you lose your job or choose to leave the UAE on your own terms).",
      "For each goal, define three things: the target amount in the target currency, the deadline (or approximate window), and the monthly contribution required to get there. This is a straightforward calculation, but most people never do it explicitly. The result is that savings are vague and spending is concrete — which means spending wins.",
      "Separate accounts for separate goals is a practical mechanism, not a bureaucratic one. When the money for your children's school fees sits in the same account as your investment capital, both are available to both purposes. Separation makes it structurally harder to redirect savings from one goal to another without a conscious decision.",
      "Goals change. A child born, a country change, a job loss, a salary jump — any of these shifts the target or the timeline. Review your goal list and contribution levels annually, not just when something changes. The most common failure mode is setting up a goal structure and then never updating it as life moves forward."
    ],
    checklist: [
      "List every financial goal you have in the next 1, 5, and 15 years",
      "Assign a target amount (in the relevant currency) and a target date to each goal",
      "Calculate the monthly contribution needed to reach each goal from today",
      "Identify which goals should be in separate accounts or savings pots",
      "Check that your current savings contributions are allocated to specific goals, not a single undifferentiated balance",
      "Schedule an annual review to update goal amounts, timelines, and contribution levels"
    ]
  },

  {
    id: "sav-5",
    category: "savings",
    title: "From Saving to Investing",
    description: "When savings in cash stops being enough — and how to make the transition without the common mistakes.",
    duration: "12 min",
    objectives: ["Understand what cash savings cannot do", "Identify the right trigger to start investing", "Avoid the most common transition errors"],
    body: [
      "Cash savings serve a purpose: stability, accessibility, and zero downside. They are the right tool for your emergency fund, your short-term goals, and your liquidity reserve. They are the wrong tool for long-term wealth building because inflation slowly erodes their purchasing power. A cash savings account paying 3% when inflation runs at 3.5% is a holding pattern, not a growth engine.",
      "The transition from saving to investing should not happen before certain conditions are met. You need a fully funded emergency fund (do not invest money you may need in an emergency — markets do not offer a withdrawal option at the moment you most need cash). You need no high-interest consumer debt. You have a stable income and your basic protection (health, life, income protection) is in place. Only then does capital for long-term investment make sense.",
      "The most common mistake at this transition point is treating investing as a single decision rather than a structure. People open a brokerage account, transfer money, feel good, and then have no plan for what to do next. Investing is a system: regular contributions on a defined schedule, to a defined allocation, reviewed at defined intervals. The initial decision matters far less than the ongoing process.",
      "For internationally mobile professionals, the platform choice for investing carries more long-term weight than it does for people who will remain in one country. Some platforms close accounts when you move countries. Some are inaccessible from certain jurisdictions. Some have unfavourable tax treatment that depends on your residency. Choosing a portable, internationally accessible platform — and understanding its rules — is a structural decision that is worth taking slowly.",
      "Starting small is better than waiting. The psychological barrier of the 'right time' or the 'right amount' to start is the most common reason people with savings do not invest. A monthly contribution of any size, into a low-cost diversified fund, started today, beats the same contribution started a year from now. The gap is not just one year of returns — it is one year of habit formation."
    ],
    checklist: [
      "Confirm your emergency fund is fully funded before moving capital to investments",
      "Confirm you have no high-interest consumer debt outstanding",
      "Define your investment horizon for the capital you plan to invest — is it 5 years, 15 years, 30 years?",
      "Research which investment platforms are accessible from your current and likely future countries of residence",
      "Start with a simple allocation — a globally diversified equity index fund is a reasonable starting point for most long-term investors",
      "Set a regular contribution on a fixed schedule — monthly, on the day after salary arrives"
    ]
  },

  // ─── RETIREMENT ─────────────────────────────────────────────────────────────

  {
    id: "ret-1",
    category: "retirement",
    title: "Retirement Planning for Expats",
    description: "Why standard retirement advice doesn't apply — and what a cross-border retirement plan actually looks like.",
    duration: "14 min",
    objectives: ["Understand why expat retirement is structurally different", "Map your retirement income sources", "Identify the biggest gaps"],
    body: [
      "Standard retirement planning assumes a simple structure: one country, one pension, a defined retirement age, and a predictable state pension underneath. For internationally mobile professionals, none of these assumptions hold. Pensions from three previous countries, an EOSB from the UAE, no state pension from the country you are in now, and uncertainty about where you will actually retire — this is the real landscape for most long-term expats.",
      "The first task is to take stock of what you actually have. This means listing every pension, provident fund, or retirement savings vehicle from every country you have worked in. For each one: the current value, whether it is still growing or frozen, the rules for when and how you can access it, and what happens if you die before drawing it. Most expats have at least two of these and have not checked on one of them in years.",
      "The second task is to project your retirement income in the currency and country you expect to retire in. This is harder than it sounds because the answer involves assumptions: which country, at what age, with what lifestyle cost, in what currency. The temptation is to skip this because the future is uncertain. The cost of skipping is that you arrive at retirement with capital that is the wrong size for the life you actually want.",
      "Gaps in retirement savings are common and specific. The UAE does not contribute to any pension system on your behalf — EOSB is a severance payment, not a pension. If you spent your peak earning years in the UAE, you likely have a gap where a home-country pension would have been accumulating but wasn't. That gap needs to be filled with voluntary contributions, self-directed savings, or a realistic adjustment to retirement age or lifestyle.",
      "The most important structural decision for expat retirement planning is not which fund to choose. It is deciding where you will retire and what currency your income needs to be in. Everything else — contribution levels, platform choice, asset allocation — flows from that decision. If you do not have an answer yet, planning to 'retire in the UAE' is not an answer either, as retirement visa structures here are limited and changing."
    ],
    checklist: [
      "List every pension or retirement savings vehicle from every country you have worked in — include current value and access rules",
      "Identify how much (if any) state pension you are entitled to from home country contributions",
      "Estimate your EOSB at current service length and basic salary",
      "Calculate the gap between what you have projected and what you need for the retirement you want",
      "Decide (even provisionally) in which country and at what age you plan to retire — this anchors everything else",
      "Identify the currency your retirement income needs to be primarily in"
    ]
  },

  {
    id: "ret-3",
    category: "retirement",
    title: "What to Do With a Frozen Pension",
    description: "Understanding your options when you have pensions in countries you no longer live in.",
    duration: "13 min",
    objectives: ["Understand what 'frozen' means for each pension type", "Evaluate transfer vs. retain decisions", "Know when to get professional advice"],
    body: [
      "A frozen pension is a pension pot in a country where you no longer work and are not actively contributing to. The pension exists — the money is there — but it is not growing in the active sense. In reality, most workplace pensions continue to be invested even when contributions stop, so 'frozen' is slightly misleading. What has stopped is the employer and employee contribution flow. The underlying assets continue to compound (or decline) according to the investment strategy.",
      "The primary decision with a frozen pension is: leave it where it is, transfer it to another pension vehicle, or draw it down early (where the rules allow). Each option has costs, tax consequences, and jurisdictional complexity. The decision that is right for a UK pension being considered for transfer to a QROPS (Qualifying Recognised Overseas Pension Scheme) is completely different from a German Riester account or an Australian superannuation fund.",
      "Leaving a frozen pension in place is often the correct answer, particularly for defined-benefit (final salary) schemes where the promised income is the valuable asset, not the underlying pot. Transferring out of a defined-benefit scheme gives you a lump sum today but permanently surrenders the guaranteed income stream. That trade is usually unfavourable except in specific circumstances that a specialist pension adviser needs to evaluate.",
      "For defined-contribution pensions (where you have a pot, not a promised income), the transfer calculation is more straightforward but still involves costs — transfer charges, potential loss of platform-specific benefits, and re-registration of assets. Currency conversion on transfer adds a layer of timing risk. If the pension is small (under £25,000 or equivalent), the administrative cost of a transfer often outweighs the benefit.",
      "The most common mistake with frozen pensions is ignoring them. If you have not checked on a pension from a previous country in more than 3 years, you may not know its current value, whether the provider has changed, whether you need to update beneficiary information, or whether the platform is still accessible from your current country. These are maintenance tasks, not investment decisions, but they matter."
    ],
    checklist: [
      "List every pension from previous countries with current approximate value",
      "Identify whether each is defined-benefit (promised income) or defined-contribution (pot of money)",
      "Confirm that you are registered with the current provider and that your contact details are up to date",
      "Update beneficiary nominations on each pension if they have not been reviewed in 3+ years",
      "For any pension over £50,000 (or equivalent) you are considering transferring, consult a specialist cross-border pension adviser before acting",
      "Note the earliest access age for each pension and the tax treatment in the country where it is held"
    ]
  },

  {
    id: "ret-4",
    category: "retirement",
    title: "Projecting Your Retirement Income",
    description: "How to build a realistic picture of the income you will have in retirement across multiple sources.",
    duration: "15 min",
    objectives: ["Aggregate all expected income sources", "Project in the right currency", "Stress-test for realistic scenarios"],
    body: [
      "Retirement income projection is not a single number — it is a map. The map shows what income arrives, from where, in which currency, starting when, and under what conditions. Without this map, you are guessing. Most people guess too optimistically: they remember their best-case scenario and plan as if it is guaranteed.",
      "Start with the sources. For most long-term expats, retirement income comes from a combination of: state pensions (from one or more countries, each with different eligibility rules), defined-benefit pension schemes, defined-contribution pension pots converted to income, EOSB or equivalent lump sums invested to generate income, and personal investment assets. Each source needs its own projection: how much, in what currency, from what age, and with what certainty.",
      "State pensions are often underestimated and under-checked. If you paid social security contributions in Germany, the UK, Australia, or another country for several years, you may have a partial state pension entitlement. This is worth quantifying because it requires no additional investment — it is already earned. Contact each relevant authority to get a pension statement.",
      "The currency dimension of retirement income is critical. If your German pension pays in EUR, your UK pension pays in GBP, and your Australian superannuation draws in AUD, but you plan to retire in the UAE and spend in AED — you have four exchange rate risks running simultaneously in retirement. This is not insurmountable, but it requires conscious planning for how to manage currency conversion on an ongoing basis.",
      "Stress test your projection. The base case is not the only case. What if you retire 5 years earlier than planned — what is the shortfall? What if inflation in your retirement country runs at 4% rather than 2% for a decade? What if exchange rates move 20% unfavourably? A robust retirement plan survives at least a moderate adverse scenario without catastrophic reduction in lifestyle. If your plan only works in the best case, it is not a plan — it is a hope."
    ],
    checklist: [
      "List every expected retirement income source with projected amount, currency, and start date",
      "Request a pension statement from every country's social security authority where you have paid contributions",
      "Project your total expected monthly retirement income in your planned retirement currency",
      "Compare total projected income to your estimated retirement lifestyle cost — identify any gap",
      "Model at least two stress scenarios (earlier retirement, higher inflation, unfavourable exchange rate)",
      "Identify which income sources are fixed/guaranteed and which are variable/dependent on market returns"
    ]
  },

  {
    id: "ret-5",
    category: "retirement",
    title: "Retirement Income Sequencing",
    description: "Which income sources to draw first, and how to sequence them to make your money last.",
    duration: "12 min",
    objectives: ["Understand the sequencing logic", "Identify tax-efficient drawdown order", "Plan for longevity"],
    body: [
      "Retirement income sequencing is the decision about which sources of money you draw from first, which you preserve for later, and why. The order matters because different income sources have different tax treatment, different growth potential if left untouched, and different risk profiles. Drawing from the wrong source first can reduce total lifetime income significantly.",
      "The general sequencing principle is: draw taxable accounts first (to allow tax-advantaged accounts to keep compounding), then tax-deferred accounts (pensions, superannuation), and finally tax-free accounts last (ISAs, Roth accounts, specific wrappers depending on jurisdiction). This is a general rule with many country-specific exceptions — the actual optimal sequence for your situation depends on your specific income sources and the tax rules in your retirement country.",
      "For expats with EOSB, the lump sum nature of the payment creates a sequencing question at the point of departure from the UAE. Investing the lump sum strategically — rather than spending it or leaving it in a current account — is the first sequencing decision. The investment should be structured with the retirement income drawdown plan in mind, not just as an isolated capital allocation decision.",
      "State pensions, where they exist, are typically best deferred as long as possible if you can fund early retirement years from other sources. Deferring a state pension by a year often increases it by 5–8% per year in perpetuity. Over a 20-year retirement, that compounding effect is substantial. The trade-off is the income you forgo in the deferral period.",
      "Longevity is the most underestimated variable in retirement income planning. Living to 90 or 95 is no longer unusual. A retirement at 60 may need to fund 35 years of expenses. Most people plan for 20–25 years and run out of capital in their late 70s or early 80s — precisely when they are least able to return to work. Building a longevity buffer, whether through an annuity for a base income floor or by deliberately over-saving relative to a conservative life expectancy, is one of the most important structural decisions."
    ],
    checklist: [
      "List your expected income sources in retirement and categorise each as taxable, tax-deferred, or tax-free",
      "Identify the tax rules in your planned retirement country for each income type",
      "Decide whether to defer state pension(s) and by how long — model the trade-off",
      "For EOSB, have a written plan for how the lump sum will be invested and drawn down",
      "Plan for a minimum 30-year retirement horizon even if you expect less",
      "Review your sequencing plan every 5 years as tax rules, account balances, and life expectancy assumptions change"
    ]
  },

  // ─── INVESTING ───────────────────────────────────────────────────────────────

  {
    id: "inv-2",
    category: "investing",
    title: "Asset Allocation Basics",
    description: "How to divide your portfolio across asset types — and why it matters more than fund selection.",
    duration: "12 min",
    objectives: ["Understand the main asset classes", "Grasp the risk-return trade-off", "Build a simple allocation framework"],
    body: [
      "Asset allocation is the decision about how to divide your investment portfolio across different types of assets: equities (shares in companies), bonds (loans to governments or companies), real estate (directly or via funds), and cash equivalents. It is the most consequential investment decision you make — research consistently shows that the majority of portfolio returns are explained by allocation, not by individual security selection.",
      "The core trade-off in asset allocation is between risk and return. Equities have historically delivered the highest long-term returns of the main asset classes, but they also have the highest short-term volatility — your portfolio can fall 30–40% in a bad year. Bonds are more stable but offer lower long-term returns. Cash is the most stable and offers the lowest return, often below inflation. The right mix depends on your time horizon and your genuine tolerance for seeing your portfolio decline in value without selling.",
      "Time horizon is the primary variable. Money you will not need for 20 years can tolerate more equity volatility than money you will need in 3 years. A simple rule: the closer the money's purpose, the more conservative the allocation. Long-term retirement capital can sustain a high equity allocation. A house deposit needed in 4 years should not be in equities.",
      "Geographic diversification is as important as asset class diversification. Concentrating in one country's equities exposes you to that country's economic cycle, currency, and political risk. Globally diversified equity funds — those that own companies across many countries — reduce this risk without adding complexity. For expats already concentrated in one region by income and lifestyle, consciously diversifying investment geography has additional value.",
      "Starting simple is not a compromise. A portfolio of two or three broadly diversified, low-cost index funds covering global equities and global bonds can match or outperform the vast majority of actively managed portfolios over a 20-year horizon. Complexity in portfolio construction often creates costs — trading costs, adviser fees, and the cognitive cost of monitoring — that reduce net returns rather than improve them."
    ],
    checklist: [
      "List your current investment holdings and estimate the percentage in equities, bonds, and cash",
      "Identify your investment time horizon for each major pool of capital",
      "Check that your equity allocation is globally diversified, not concentrated in one country or sector",
      "Review the total annual cost of your current investments (management fees, platform fees, adviser fees)",
      "If your allocation is not deliberate, decide on a target allocation aligned to your time horizon and risk tolerance",
      "Set a rebalancing trigger — for example, rebalance when any allocation drifts more than 10% from target"
    ]
  },

  {
    id: "inv-3",
    category: "investing",
    title: "Investment Platforms for Expats",
    description: "How to choose platforms that won't close your account when you move countries.",
    duration: "11 min",
    objectives: ["Identify portability risks with common platforms", "Evaluate platforms on the right criteria", "Understand account closure scenarios"],
    body: [
      "One of the most disruptive financial events for internationally mobile professionals is discovering that a well-established investment platform has closed their account because they moved to a different country. This happens more often than most people expect and is an almost invisible risk when choosing where to invest. Selecting a platform without assessing its geographic portability is a common and costly mistake.",
      "The problem is compliance-driven. Investment platforms are regulated in their home jurisdiction and are permitted to serve clients in a defined set of countries. When you move to a country they are not authorised to serve, they are typically required to close your account. The most common version of this: a UK ISA or investment account that cannot legally remain open once the holder becomes non-UK resident. Some platforms give months of notice; others act with minimal warning.",
      "Evaluating platform portability requires asking specific questions: In which countries can you maintain an account as a non-resident? If you leave a covered country, how much notice do you get? Can you continue to hold existing investments even if you cannot make new contributions? What happens to your account in the event of death while living in a non-covered country?",
      "Internationally accessible platforms and accounts do exist. Some global custodians and international brokers are authorised to serve clients across a wide range of jurisdictions and are specifically designed for mobile professionals. These often have higher minimums, less sophisticated UI, and fewer local product options — but they solve the portability problem.",
      "For DIFC and UAE-based professionals, DIFC-regulated investment platforms have a specific regulatory structure that may offer different portability characteristics than onshore UAE accounts. Understanding which regulatory wrapper your investments sit in — and what that wrapper implies for geographic portability — is essential due diligence before committing capital."
    ],
    checklist: [
      "For each investment platform you currently use, check which countries you can maintain an account from as a non-resident",
      "Identify any platforms where your account would need to be closed if you moved to your most likely next country",
      "Ask your platform specifically: what happens to my account if I move to [next country]?",
      "Research whether there are globally portable alternatives for your primary investment accounts",
      "If you have a UK ISA that you cannot contribute to as a non-UK resident, understand what you can and cannot do with it",
      "Document your platform choices with the portability rationale — this saves time when you next consider moving"
    ]
  },

  {
    id: "inv-4",
    category: "investing",
    title: "Risk, Time Horizon, and Volatility",
    description: "Matching your investments to your goals — the framework that underpins every sound allocation decision.",
    duration: "10 min",
    objectives: ["Define your true risk tolerance", "Understand how time horizon changes the equation", "Stop confusing risk with volatility"],
    body: [
      "Risk tolerance is one of the most misused concepts in personal finance. In most contexts, it is treated as a personality trait — some people are risk-tolerant, others are not. In reality, risk tolerance is goal-dependent. The same person can have a high tolerance for risk with retirement savings they will not touch for 25 years and a very low tolerance for risk with money needed in 12 months for school fees. One person, two different risk tolerances, because two different goals.",
      "Volatility is not the same as risk. Volatility is the degree to which an investment fluctuates in value over time. Risk, properly defined, is the probability that you will not have the money you need when you need it. An investment that is highly volatile over 1 year is not necessarily high-risk over 20 years — global equities have been volatile in every single year for the past century and have still delivered positive real returns over every 20-year period in that history. Confusing short-term volatility with long-term risk leads to selling in downturns and buying at peaks.",
      "The time horizon principle: the longer your horizon, the more volatility you can absorb without real risk to your outcome. This is because markets, despite short-term unpredictability, tend to mean-revert over long periods. A 30% drawdown in year 2 of a 25-year investment horizon has essentially no bearing on outcomes in year 25, provided you do not sell. The same 30% drawdown 2 years before you need the money is a genuine catastrophe.",
      "Stress testing your emotional response to loss is as important as modelling returns. If you have never seen a 30% decline in a portfolio you own, you do not know how you will behave. Most people believe they are comfortable with volatility until they experience it. A portfolio you will not sell during a downturn is worth more than a theoretically optimal portfolio you will abandon at the first decline.",
      "Practical calibration: review your allocation annually. If you cannot sleep because of market movements, your allocation is too aggressive for your actual (not theoretical) risk tolerance. If you are not invested in line with your time horizon because you are afraid of short-term declines, you are leaving long-term returns on the table. The right allocation is one you will stick to through a bad year."
    ],
    checklist: [
      "For each major pool of capital, write down the specific purpose and the date you will need the money",
      "Assign a risk tolerance to each pool based on its time horizon, not your general personality",
      "Review your current allocation against the time horizons you just identified — are they aligned?",
      "Ask yourself: if this portfolio dropped 25% tomorrow, would I sell? If yes, it is too aggressive",
      "Ensure money needed within 3 years is not in equities",
      "Commit to a written rebalancing plan rather than reacting emotionally to market movements"
    ]
  },

  {
    id: "inv-5",
    category: "investing",
    title: "The Real Cost of Investment Fees",
    description: "How fees compound against you — and what to look for before choosing any investment product.",
    duration: "10 min",
    objectives: ["Understand how fees compound over time", "Identify all layers of cost in your investments", "Choose lower-cost alternatives where available"],
    body: [
      "Investment fees do not feel like much in any single year. A 1.5% annual management fee on a £50,000 portfolio costs £750 — an inconvenient but tolerable amount. Over 25 years, however, at a 7% average return, the difference between a 0.2% total cost product and a 1.5% total cost product is approximately £80,000 in final portfolio value. The fee did not just cost you the 1.3% per year — it cost you the compounded returns on that 1.3% every year for 25 years.",
      "Most investors do not know the total cost of their investments. This is partly by design — fees are disclosed but rarely presented in a way that makes their compounded impact obvious. The layers to look for: management fee of the fund (the ongoing charge figure or OCF), platform fee, adviser fee (if any), transaction costs (dealing charges and bid-ask spreads), and performance fees where applicable. Each layer seems small; combined they can easily exceed 2% per year.",
      "The most common high-fee product targeted at expats is a regular savings plan or investment bond sold by a financial adviser. These products often carry front-end charges of 5–8% of contributions in the first years, followed by ongoing charges and surrender penalties that lock you in. The adviser receives a high upfront commission and an ongoing trail commission. The investment case rarely justifies the fee structure. If you hold one of these products, understanding exactly what you are paying is an urgent priority.",
      "Low-cost alternatives are widely available. Global equity index funds from major providers have total ongoing charges between 0.1% and 0.5% per year. Platform fees for self-directed investors are typically 0.1–0.45% per year. A simple self-directed portfolio of 2–3 index funds on a low-cost platform can deliver market returns at a fraction of the cost of an actively managed portfolio sold through an adviser.",
      "Lower cost is not always better. A higher-fee product with genuine features — access to asset classes not available elsewhere, tax advantages specific to your situation, reliable international portability — may justify a premium. The discipline is not automatic rejection of fees but a requirement to know exactly what you are paying and what you are getting in return."
    ],
    checklist: [
      "Calculate the total annual cost of your investments — fund charge + platform fee + adviser fee + trading costs",
      "If you hold a regular savings plan or investment bond, ask for the full fee disclosure document and surrender value schedule",
      "Compare your current total cost to the cost of an equivalent index fund on a low-cost platform",
      "If your total investment cost exceeds 1% per year, identify what specific value justifies the premium",
      "For any investment product you are considering adding, require a written total cost disclosure before committing",
      "Review fees annually — platforms and fund providers sometimes increase charges without prominent notification"
    ]
  },

  // ─── EXPAT ───────────────────────────────────────────────────────────────────

  {
    id: "exp-3",
    category: "expat",
    title: "Banking Setup in the UAE",
    description: "Opening accounts, understanding the local landscape, and managing money across multiple banks.",
    duration: "11 min",
    objectives: ["Choose the right account structure", "Understand what UAE banks can and cannot offer", "Manage multi-bank complexity"],
    body: [
      "Banking in the UAE as an expat is more complex than in many countries because the market is fragmented across many banks, account types, and product offerings, and because your banking relationship is typically tied to your employment status. The most important thing to understand at the outset: most UAE bank accounts require your Emirates ID, your visa status, and often a salary transfer or minimum balance to remain open. Leaving employment can trigger account restrictions.",
      "For daily banking, the major banks — Emirates NBD, ADCB, FAB, Mashreq, RAKBank — all offer standard current and savings accounts for residents. The differences between them matter more than people realise: monthly fees, minimum balance requirements to avoid fees, the quality and reliability of international transfer services, and the terms under which your account can be restricted or closed. Reading the account terms before opening, rather than after, saves significant friction later.",
      "Digital and fintech banking options have expanded significantly. Wio (a local digital bank) and Pemo (for business spend) offer features designed for mobile-first users. For frequent international transfers, a traditional UAE bank is rarely the cheapest option — multi-currency transfer services typically offer better exchange rates and lower fees for home-country remittances or international money movements. Many UAE-based professionals maintain a traditional bank for salary and local payments, and a separate service for international transfers.",
      "Holding multiple bank accounts across countries adds complexity but also resilience. A UAE account for local spending, a home-country account for home-country obligations, and a globally accessible multi-currency account for flexibility creates optionality that a single-country banking relationship cannot. The cost of maintaining multiple accounts (fees, minimum balance requirements) is typically lower than the cost of being locked into a single relationship when circumstances change.",
      "DIFC banking deserves a separate note. Banks operating within the DIFC are regulated by the Dubai Financial Services Authority rather than the UAE Central Bank, which means different regulatory protections, different account types, and sometimes different rules for non-residents and internationally mobile clients. If you have investments or more complex financial products, a DIFC-regulated institution may offer structures not available onshore."
    ],
    checklist: [
      "Document every bank account you hold, including institution, account type, country, and purpose",
      "Check the terms under which your UAE account can be restricted if you change employer or visa status",
      "Review the cost of your most recent 3 international transfers — compare to a dedicated transfer service",
      "Confirm that your home-country bank account is still active and accessible from the UAE",
      "If you do not have a globally accessible multi-currency account, research options",
      "Ensure your banking documentation (account statements, salary certificates) is current — you will need it for future applications"
    ]
  },

  {
    id: "exp-5",
    category: "expat",
    title: "Estate Planning for Expats",
    description: "Wills, guardianship, and what happens to your assets when you have financial ties to multiple countries.",
    duration: "15 min",
    objectives: ["Understand how UAE law differs from home country", "Create or update a will valid in the UAE", "Map your cross-border estate structure"],
    body: [
      "Estate planning for expats involves a level of complexity that estate planning for single-country residents does not. You may have assets in 3 or 4 jurisdictions, family members in 2 or 3 countries, and a will (or no will) that was written under the laws of a country you no longer primarily live in. Each of these variables matters because different jurisdictions apply different rules to what happens to your assets when you die.",
      "In the UAE, Islamic inheritance law (Sharia) applies to the estates of Muslims and, by default, to the assets of non-Muslims held in the UAE unless a valid will has been registered with a recognised authority. For non-Muslim expats, this is a critical practical point: without a valid UAE will, your UAE assets may be distributed according to rules that are very different from what you would choose. The DIFC Courts Wills Service allows non-Muslims to register a will governed by their chosen law (English law is commonly used) covering UAE assets and guardianship of minor children.",
      "A DIFC will does not replace wills in other jurisdictions — it covers UAE assets only. If you have assets in Germany, the UK, Australia, or elsewhere, each jurisdiction requires its own approach. The EU Succession Regulation, for example, allows EU citizens to elect the law of their nationality to govern their estate across EU member states — a provision that is worth understanding if you have assets in multiple EU countries.",
      "Guardianship is a distinct issue from asset distribution. If you have minor children living with you in the UAE and you die, who has legal responsibility for them? UAE law has specific rules for this, and the default may not align with your wishes. Naming a guardian explicitly in a DIFC will, and ensuring that the named guardian knows and accepts the responsibility, is an urgent action if you have children and do not have this in place.",
      "Estate planning is not a one-time event. It requires review whenever a major life event occurs: you have a child, you marry or divorce, you add a significant asset in a new country, or you change your intended retirement country. It also requires the practical step of ensuring that your spouse, partner, or a trusted person knows where all documents are and how to access them — the most beautifully constructed estate plan is useless if it cannot be found."
    ],
    checklist: [
      "Identify every country where you hold assets — each may require its own legal instrument",
      "If you are a non-Muslim expat with UAE assets or children in the UAE, check whether you have a valid DIFC will",
      "If you do not have a DIFC will, research the DIFC Courts Wills Service and the cost of registration",
      "Review any existing wills from your home country — are they still valid and do they reflect your current wishes?",
      "Name a guardian for minor children explicitly in your UAE will if applicable",
      "Ensure your spouse or partner and at least one trusted person knows where all estate documents are held"
    ]
  },

  // ─── DECISION ────────────────────────────────────────────────────────────────

  {
    id: "dec-2",
    category: "decision",
    title: "Sequencing Financial Decisions",
    description: "Which financial decisions to make first — and why order matters as much as the decisions themselves.",
    duration: "11 min",
    objectives: ["Understand the priority logic of financial decisions", "Identify your current bottleneck", "Stop optimising the wrong layer"],
    body: [
      "Financial decisions exist in a hierarchy. Some decisions provide the foundation that makes all subsequent decisions more valuable — getting these right early has compounding benefits. Other decisions are optimisation within an already sound foundation — valuable, but far less impactful than fixing the underlying structure. Most financial mistakes happen when people optimise at the wrong level: fine-tuning an investment portfolio while carrying high-interest debt, or choosing between pension providers while they have no emergency fund.",
      "The sequencing logic works approximately as follows. First: eliminate catastrophic risk — this means having an emergency fund and the basic insurance coverage (health, life if you have dependants) that prevents a single bad event from destroying your financial position. Second: eliminate expensive debt — high-interest consumer debt (credit cards, personal loans above 8%) costs more than most investments return. Repaying it is a guaranteed return. Third: capture guaranteed returns — employer pension matching, tax-advantaged savings, EOSB optimisation. Fourth: long-term investment. Fifth: optimisation within each layer.",
      "The UAE context adds specific sequencing decisions that do not apply in most home countries. EOSB planning should happen from your first day of employment, not just before you leave — decisions about contract type, basic salary vs. allowances structure, and voluntary savings schemes affect your entitlement. The order in which you structure your remuneration package can be more valuable than the investment decisions you make later.",
      "One of the most common sequencing mistakes is investing while holding expensive debt. If you have a personal loan at 10% and are investing in equities hoping for 7% returns, you are losing 3% per year with certainty while gaining market exposure with uncertainty. Repaying the loan first is both mathematically superior and psychologically cleaner.",
      "Clarity about your current bottleneck is the most useful output of this module. The question to answer is not 'what is the optimal financial plan in theory?' but 'what is the single constraint that most limits my financial progress right now?' Solving the right constraint — the actual bottleneck — produces more progress than optimising anything that is not the bottleneck."
    ],
    checklist: [
      "Identify whether you have a fully funded emergency fund — if not, this is your current bottleneck",
      "List all debt with interest rate above 5% — in most cases, this should be paid before investing",
      "Check whether you are receiving the maximum employer match on any pension or savings scheme — if not, this is a free return you are leaving behind",
      "Identify one financial decision you are currently spending mental energy on — is it a foundational decision or an optimisation?",
      "Write your financial bottleneck in one sentence — the single constraint that most limits your progress",
      "Make one decision that addresses your actual bottleneck before moving to any layer above it"
    ]
  },

  {
    id: "dec-3",
    category: "decision",
    title: "When to Get Professional Help",
    description: "How to identify what you can handle yourself — and what genuinely needs a specialist.",
    duration: "10 min",
    objectives: ["Distinguish DIY from specialist territory", "Identify the right type of adviser for your situation", "Avoid common adviser selection mistakes"],
    body: [
      "Not every financial decision requires a paid adviser. Many are straightforward enough that a clear framework, a reliable source of information, and some discipline will produce as good an outcome as any adviser could. The discipline is knowing which decisions are in which category. Paying for advice you do not need is a cost. Not paying for advice you do need is a larger cost.",
      "Decisions you can generally handle yourself with a good framework: setting a savings rate, building an emergency fund, opening a straightforward investment account, choosing between low-cost index funds, reviewing insurance coverage against a checklist. These are decisions where the information required is freely available, the trade-offs are reasonably clear, and the consequences of a moderate mistake are recoverable.",
      "Decisions that typically require specialist input: transferring or drawing down a pension (especially from a final salary scheme), cross-border tax filing (if you have income or assets in multiple jurisdictions), UAE will and estate planning (requires a qualified legal adviser), structuring a business across multiple countries, decisions involving significant tax optimisation. These involve jurisdiction-specific rules that change frequently, and the consequences of errors are often disproportionate to the cost of advice.",
      "Choosing the right type of adviser matters as much as choosing the right adviser. For investment advice, a fee-only independent financial adviser is preferable to a commission-based adviser — the former is paid by you, the latter is paid by the products they sell you. For tax, a specialist in expat or cross-border taxation (not a generalist) is worth the premium for any non-trivial situation. For wills and estate planning, a solicitor or legal adviser with UAE jurisdiction expertise is essential.",
      "Red flags in adviser selection: pressure to decide quickly, vague fee disclosure, reluctance to provide credentials or regulatory registration details, products with high surrender charges or long lock-in periods recommended for your situation. A good adviser explains their fees clearly, discloses conflicts of interest, and is comfortable with you taking time to compare their recommendation with alternatives."
    ],
    checklist: [
      "List your most pressing financial decisions — categorise each as DIY or specialist territory",
      "If you need tax advice, identify whether your situation is single-country (simpler) or multi-country (requires a cross-border specialist)",
      "For any adviser you are considering, ask: How are you paid? Are you independent? What is your regulatory registration?",
      "For investment advice, ask whether the adviser is fee-only or commission-based",
      "Check the regulatory register of any adviser recommending UAE-based products",
      "Never commit to a financial product with surrender penalties without understanding the full cost of exit"
    ]
  },

  {
    id: "dec-4",
    category: "decision",
    title: "Financial Triggers — Life Events That Require a Review",
    description: "The specific life events that should prompt a complete financial review — and what to check each time.",
    duration: "11 min",
    objectives: ["Identify the triggers that change your financial picture", "Build a review habit around events, not calendars", "Know what to check at each trigger"],
    body: [
      "Annual financial reviews are useful but insufficient. The most important reviews happen not on a calendar schedule but in response to specific life events that materially change your financial situation. These events shift income, obligations, risk exposure, and legal status in ways that a once-a-year check misses if it happens to fall in the wrong month.",
      "The primary financial triggers are: changing employer (affects EOSB accrual, insurance, pension arrangements, and potentially your UAE visa status), marriage or divorce (affects beneficiaries, joint financial planning, tax status in home country, and estate planning), having a child (affects insurance needs, emergency fund size, education savings, will and guardianship), buying or selling property (affects net worth, liquidity, debt, and tax in the jurisdiction of the property), and changing country of residence (affects virtually everything — banking, pensions, tax, insurance, estate).",
      "Each trigger has a specific review checklist. Changing employer: recalculate EOSB entitlement and confirm final payment, review insurance coverage gap between old and new employer, update pension nominations, check UAE visa continuity. Having a child: increase life insurance sum assured, add child to health insurance, update wills and guardianship designations, start education savings. Changing country: review banking portability, check pension access rules from new country, understand new country's tax treatment of existing assets.",
      "The 'leaving the UAE' trigger deserves particular emphasis because it comes with a compressing timeline. You may have 30 days from employment termination to leave the country. Within that period you need to: receive and plan EOSB, close or restructure bank accounts, confirm portability of investment accounts, update address on all financial accounts and correspondence, and begin tax registration processes in your destination country. Planning this in advance — before the trigger fires — is materially better than scrambling after.",
      "Build a personal trigger list. The events that apply to your life are not identical to everyone else's. If you have a mortgage in Germany, a review trigger might be an interest rate reset date. If you have a partner with a different nationality, a visa status change for either of you might be a trigger. Your list should be specific to your situation."
    ],
    checklist: [
      "List your personal financial triggers for the next 12 months — which life events are you expecting?",
      "For each expected trigger, write down the 3 most important financial actions it requires",
      "If you are planning to leave the UAE at any point, write the 'leaving' checklist and know where it is",
      "Confirm that all beneficiary nominations on pensions, insurance, and investments are current",
      "After every major life event in the past 12 months, identify any financial actions that should have happened but did not",
      "Add a review calendar event 30 days before any expected trigger (contract end, visa renewal, lease end)"
    ]
  },

  {
    id: "dec-5",
    category: "decision",
    title: "Common Financial Mistakes for Expats",
    description: "The most frequent decision errors — and how to avoid each one.",
    duration: "12 min",
    objectives: ["Recognise the most common expat financial mistakes", "Understand why each one happens", "Build specific defences against each"],
    body: [
      "Financial mistakes for expats cluster around a few specific patterns that repeat across cultures, income levels, and career stages. They are not random. They emerge from predictable combinations of complexity, time pressure, information gaps, and the specific incentives of the UAE financial market. Recognising the pattern is the first line of defence.",
      "The most damaging single mistake: buying a high-commission regular savings plan through an adviser without understanding the fee structure. These products — common in the Dubai market — charge front-end fees of 5–8% in the first years and ongoing fees that significantly reduce net returns. They are often sold under the framing of 'discipline' or 'forced savings', and the commission to the adviser is high enough to ensure motivated selling. If you hold one, request the full fee schedule and surrender value chart before your next contribution.",
      "The second most common mistake: not dealing with EOSB proactively. Many expats treat EOSB as a surprise bonus on the way out, rather than as a predictable capital event that should be planned for. Not knowing your current entitlement, not having a plan for the lump sum, and receiving it under time pressure while managing an international move, typically results in the money sitting in a current account for months or years, losing purchasing power.",
      "The third: leaving home-country financial obligations on autopilot. Pensions not reviewed, ISAs not contributed to (or contributed to when they cannot be), standing orders running to accounts that are no longer used, insurance policies lapsing without notice, bank accounts that become dormant and accrue fees. The complexity of expat life makes it easy to lose track of the home-country financial picture. A quarterly check on home-country accounts and obligations prevents this from compounding.",
      "The fourth: no will, or an outdated will. The proportion of UAE-based expats with children and no valid UAE will is high. The consequences of dying without a will in the UAE are serious, particularly for non-Muslims whose assets may be distributed under rules they would not have chosen. This is a fixable problem with a known cost and a known solution. If you have assets or dependants in the UAE, this should not be deferred."
    ],
    checklist: [
      "Check: do you hold a regular savings plan with a commission-based adviser? If yes, request the full fee schedule now",
      "Calculate your current EOSB entitlement and write a one-page plan for what you will do with it when you leave",
      "Log in to every home-country financial account and confirm it is active, accessible, and up to date",
      "Check: do you have a valid UAE will (DIFC or otherwise) if you are a non-Muslim expat with UAE assets or children?",
      "Review every insurance policy for lapse risk — particularly employer-tied policies",
      "Identify the one financial mistake from this list that is most likely to apply to your situation, and make one concrete action to address it"
    ]
  },

  // ─── PROTECTION ──────────────────────────────────────────────────────────────

  {
    id: "pro-2",
    category: "protection",
    title: "Life and Critical Illness Cover",
    description: "What you need when your family is in a different country — and how to structure it.",
    duration: "13 min",
    objectives: ["Size life insurance correctly for your situation", "Understand critical illness cover", "Identify cross-border policy risks"],
    body: [
      "Life insurance for an expat is complicated by geography in ways that domestic life insurance is not. Your dependants may be in a different country from where the policy is issued. The payout currency may not match where the money will ultimately be needed. The policy may be valid only while you are resident in a specific country or employed by a specific employer. Getting the structure right matters as much as getting the sum assured right.",
      "The sum assured — the amount paid on death — should be calculated from your dependants' actual financial needs, not from a general rule of thumb. The starting calculation: the income your dependants would lose each year, multiplied by the number of years they will need it (to the youngest child's financial independence), plus any specific liabilities (mortgage, school fees, home-country obligations). The result is typically a large number that surprises people who have not done the calculation. Employer-provided life cover of 2–3 times salary is rarely sufficient.",
      "Critical illness cover pays a lump sum on diagnosis of specified serious illnesses (typically including cancer, heart attack, stroke, and a defined list of others). It is distinct from income protection (which replaces salary) and from health insurance (which covers treatment costs). The lump sum covers the financial shock of a serious illness: paying off debts, covering care costs not covered by health insurance, and bridging the period of reduced earning capacity. For expats with dependants and a single income, this is often an important gap.",
      "The cross-border risks with life insurance are: policies that lapse when you leave a country, policies that require continuation of employment with a specific employer, payout processes that are slow or complex when the beneficiary is in a different country from the policy, and policies that are denominated in a currency that does not match where the money will be spent. Each of these risks can be managed with the right policy structure — but only if you are aware of them.",
      "Employer-provided life insurance warrants specific attention. It is the most common form of life cover for UAE-based expats, and it disappears the moment you leave your employer. The gap between the end of one job and the start of the next — even if it is only 30 days — is a period of no cover. Understanding this and having a plan to bridge it (even temporarily with a standalone term policy) is basic risk management."
    ],
    checklist: [
      "Calculate the sum assured you actually need based on your dependants' financial needs, not a rule of thumb",
      "Identify whether your life insurance is employer-provided, standalone, or a combination",
      "Check whether your employer-provided cover lapses immediately on leaving employment",
      "Review whether your life insurance payout currency matches where your dependants' financial needs are denominated",
      "If you do not have critical illness cover, assess whether the gap is material for your situation",
      "Ensure your beneficiary designations are current and your beneficiaries know the policy details"
    ]
  },

  {
    id: "pro-3",
    category: "protection",
    title: "Income Protection",
    description: "How to replace your income if you are unable to work — the protection gap most expats overlook.",
    duration: "12 min",
    objectives: ["Understand what income protection covers", "Calculate your income replacement need", "Identify the gap in your current protection"],
    body: [
      "Income protection is the insurance that replaces a portion of your salary if you are unable to work due to illness or injury. It is the most commonly overlooked protection for expats, despite being one of the most financially damaging risks. The scenario it covers — extended inability to work due to serious illness, injury, or mental health — is neither unusual nor short-lived. Recovery periods of 6, 12, or 24 months are common for serious conditions, and the financial impact of losing your income for that period, while also potentially incurring medical costs, can be severe.",
      "In the UAE, there is no state income protection or sickness benefit equivalent to what exists in the UK, Germany, Australia, or many other countries. UAE unemployment insurance (Nafis scheme) provides a limited payout for a limited period, and it does not cover inability to work due to illness — it covers job loss. If you cannot work for 12 months due to a serious illness, there is no government safety net in the UAE. Your only protection is your savings, your employer's sick pay policy, and any income protection insurance you hold.",
      "Employer sick pay policies vary enormously and are typically much shorter in duration than expats assume. Most UAE employment contracts specify a statutory minimum sick leave entitlement: 15 days full pay, 30 days half pay, then unpaid leave, after which the contract can be terminated. A 6-month serious illness would exhaust most employer sick pay arrangements well before recovery. The gap between sick pay ending and recovery completing is exactly what income protection covers.",
      "Sizing income protection correctly: the typical policy replaces 60–75% of gross income (reflecting the fact that some expenses reduce when you are not working) after a deferred period (the time between being unable to work and the policy paying — typically 3, 6, or 12 months). The deferred period you choose should match your emergency fund and employer sick pay combined — if you have 6 months of employer sick pay and a 3-month emergency fund, a 6-month deferred period is appropriate.",
      "International income protection policies exist but carry specific restrictions — some exclude pre-existing conditions, some have geographic coverage limitations, and some are only available from providers not present in all markets. If you have an income protection policy from a previous country, check that it remains valid from the UAE, and what happens to it when you move again."
    ],
    checklist: [
      "Check your employer's sick pay policy — exactly how many days and at what percentage of salary?",
      "Calculate how many months your emergency fund would sustain your lifestyle if income stopped",
      "Identify whether you currently hold any income protection insurance and check its terms",
      "If you have no income protection, calculate the monthly income you would need to replace and research policy options",
      "Choose a deferred period that aligns with your combined emergency fund and employer sick pay coverage",
      "For any income protection policy, confirm international portability and coverage from the UAE"
    ]
  },

  {
    id: "pro-4",
    category: "protection",
    title: "Health Insurance in the UAE",
    description: "Understanding what your mandatory cover provides — and the gaps you need to fill.",
    duration: "11 min",
    objectives: ["Understand the UAE mandatory health insurance framework", "Identify common coverage gaps", "Evaluate whether supplementary cover is necessary"],
    body: [
      "Health insurance in the UAE is mandatory for all residents and is linked to your visa sponsorship. In Dubai, employers are required by law to provide health insurance to their employees; the Dubai Health Authority (DHA) regulates the minimum required plan (the Essential Benefits Plan, or EBP). Abu Dhabi has its own system administered through the Department of Health. The mandatory nature of health insurance means most expats in the UAE are covered — but covered for what, and to what limit, varies significantly.",
      "The Essential Benefits Plan in Dubai covers basic inpatient and outpatient treatment at a network of approved providers, with annual coverage limits and co-payment requirements. It does not cover dental treatment beyond emergency care, does not cover optical, does not cover maternity beyond a basic level in some plans, and typically has sub-limits that apply to specific treatments. High-cost specialised treatments — certain cancer treatments, advanced surgeries, complex procedures — may be partially or fully excluded or subject to pre-approval processes that add time and friction.",
      "Employer-sponsored health insurance varies in quality from basic EBP-equivalent plans to comprehensive international plans that cover treatment anywhere in the world. Understanding exactly which plan you are on — the annual limit, the network, the exclusions, the co-payment structure — is worth doing before you need to use it. Most people discover the limitations of their plan at the worst possible moment.",
      "The gaps most commonly encountered: dental and optical (almost universally excluded from basic plans), maternity (covered but often with low sub-limits), pre-existing conditions (often excluded for a defined period after joining), mental health treatment (coverage varies significantly between plans), and treatment outside the UAE (often not covered on basic plans, covered on more comprehensive international plans). Supplementary cover for some of these gaps may be worth considering if your employer's plan is basic.",
      "Medical evacuation cover is a separate category from standard health insurance. If you are seriously injured or fall critically ill in a country with limited medical facilities — or want to be treated in your home country — evacuation can cost tens of thousands of dollars. International health insurance plans often include evacuation cover; domestic UAE plans typically do not. Standalone evacuation insurance is an inexpensive supplement if your standard plan does not include it."
    ],
    checklist: [
      "Identify which health insurance plan you are on and request the full benefits summary document",
      "Note your annual coverage limit and any major sub-limits for specific treatments",
      "Check whether your plan includes dental, optical, and maternity coverage — and at what levels",
      "Confirm whether your plan covers treatment outside the UAE",
      "Check whether pre-existing conditions are excluded and for how long",
      "Confirm whether medical evacuation cover is included in your plan or whether you need to add it separately"
    ]
  },

  {
    id: "pro-5",
    category: "protection",
    title: "Legal Protection Across Borders",
    description: "Wills, powers of attorney, and the legal structure you need when your life crosses multiple jurisdictions.",
    duration: "13 min",
    objectives: ["Understand your legal exposure in the UAE", "Identify the documents you need", "Know which jurisdiction governs which asset"],
    body: [
      "Legal protection for internationally mobile professionals is not a single document — it is a set of jurisdiction-specific instruments that together cover your assets, your decision-making capacity, and the care of your dependants. No single will or power of attorney covers everything when your life spans multiple countries. The starting point is a map: which country governs which asset, and what legal instrument is valid in each?",
      "In the UAE, non-Muslims face a specific legal gap if they die without a UAE will. Without a registered will, UAE courts may apply Sharia inheritance law to UAE assets — which distributes them in a way that may not reflect the wishes of someone from a different legal and cultural background. The DIFC Courts Wills Service is the most commonly used solution for non-Muslims: it allows you to register a will governing UAE assets and guardianship of minor children, under English law (or a choice from several other systems), which UAE courts will recognise and enforce.",
      "A power of attorney is a document authorising another person to act on your behalf in legal and financial matters. If you are incapacitated — seriously ill, unable to communicate, or temporarily inaccessible — and you do not have a valid power of attorney, your spouse or family members may be unable to manage your finances or make decisions on your behalf. In the UAE, a notarised power of attorney is required for many banking and property transactions. A home-country power of attorney may not be recognised in the UAE without apostille and translation.",
      "Home-country estate documents need to be reviewed for continued validity after moving abroad. A UK will remains valid but may no longer reflect your wishes if your circumstances have changed significantly. Certain types of assets — property, pension funds, shares — may require separate legal instruments in the country where they are held, particularly in countries outside the EU (where EU inheritance regulation can simplify multi-country estates for EU citizens).",
      "Beneficiary designations on financial accounts and pension funds operate separately from wills in most jurisdictions. The designated beneficiary on a pension or life insurance policy receives those assets regardless of what your will says. Keeping beneficiary designations current — particularly after major life events — is a maintenance task that prevents unintended outcomes and is often overlooked in the focus on formal estate documents."
    ],
    checklist: [
      "Map every country where you hold significant assets — identify the legal instrument needed in each",
      "If you are a non-Muslim expat with UAE assets or children, confirm whether you have a valid DIFC will",
      "Check whether you have a valid power of attorney in the UAE and in your home country",
      "Review your home-country will for continued relevance to your current situation",
      "Update beneficiary designations on all pension funds, life insurance, and investment accounts",
      "Ensure your partner and at least one trusted person knows where all legal documents are stored and how to access them"
    ]
  }

];
