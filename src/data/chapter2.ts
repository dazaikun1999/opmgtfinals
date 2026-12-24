import type { ChapterData, FormulaItem } from '../types/study';

export const chapter2Formulas: FormulaItem[] = [
  {
    id: 'ch2-f-efficiency',
    chapterId: 'ch2',
    chapterShortTitle: 'Capacity Planning',
    concept: 'Efficiency',
    category: 'Capacity Metrics',
    expression: [
      { type: 'text', value: 'Efficiency' },
      { type: 'op', symbol: '=' },
      {
        type: 'frac',
        num: [{ type: 'text', value: 'Actual Output' }],
        den: [{ type: 'text', value: 'Effective Capacity' }],
      },
      { type: 'op', symbol: '×' },
      '100',
    ],
    plainText: 'Efficiency = (Actual Output / Effective Capacity) × 100',
    htmlFormula:
      'Efficiency = <span class="frac"><span class="num">Actual Output</span><span class="den">Effective Capacity</span></span> × 100',
    variableKey: 'Result is expressed as a percentage (%)',
    quickExample: 'Bicycle Line: (60 / 80) × 100 = 75%',
    workedRef: 'ch2-bicycle-example',
  },
  {
    id: 'ch2-f-utilization',
    chapterId: 'ch2',
    chapterShortTitle: 'Capacity Planning',
    concept: 'Capacity Utilization',
    category: 'Capacity Metrics',
    expression: [
      { type: 'text', value: 'Utilization' },
      { type: 'op', symbol: '=' },
      {
        type: 'frac',
        num: [{ type: 'text', value: 'Actual Output' }],
        den: [{ type: 'text', value: 'Design Capacity' }],
      },
      { type: 'op', symbol: '×' },
      '100',
    ],
    plainText: 'Utilization = (Actual Output / Design Capacity) × 100',
    htmlFormula:
      'Utilization = <span class="frac"><span class="num">Actual Output</span><span class="den">Design Capacity</span></span> × 100',
    variableKey: 'Result is expressed as a percentage (%)',
    quickExample: 'Bicycle Line: (60 / 100) × 100 = 60%',
    workedRef: 'ch2-bicycle-example',
  },
  {
    id: 'ch2-f-cushion',
    chapterId: 'ch2',
    chapterShortTitle: 'Capacity Planning',
    concept: 'Capacity Cushion',
    category: 'Capacity Metrics',
    expression: [
      { type: 'text', value: 'Capacity Cushion' },
      { type: 'op', symbol: '=' },
      { type: 'text', value: 'Capacity' },
      { type: 'op', symbol: '−' },
      { type: 'text', value: 'Expected Demand' },
    ],
    plainText: 'Capacity Cushion = Capacity − Expected Demand',
    htmlFormula: 'Capacity Cushion = Capacity &minus; Expected Demand',
    variableKey: 'Excess capacity held for demand uncertainty',
    quickExample: 'Hospital keeps extra empty emergency beds for accident surges or flu outbreaks.',
  },
  {
    id: 'ch2-f-tc',
    chapterId: 'ch2',
    chapterShortTitle: 'Capacity Planning',
    concept: 'Total Cost (TC)',
    category: 'Cost-Volume Analysis',
    expression: [
      { type: 'text', value: 'TC' },
      { type: 'op', symbol: '=' },
      { type: 'text', value: 'FC' },
      { type: 'op', symbol: '+' },
      { type: 'text', value: 'VC' },
      { type: 'op', symbol: '=' },
      { type: 'text', value: 'FC' },
      { type: 'op', symbol: '+' },
      {
        type: 'paren',
        content: [
          { type: 'var', name: 'v' },
          { type: 'op', symbol: '×' },
          { type: 'var', name: 'Q' },
        ],
      },
    ],
    plainText: 'TC = FC + VC = FC + (v × Q)',
    htmlFormula: 'TC = FC + VC = FC + (<i>v</i> &times; <i>Q</i>)',
    variableKey: 'FC = Fixed Cost, v = Variable cost/unit, Q = Quantity',
    quickExample: 'Berry Pies at 1,000 units: $6,000 + ($2 × 1,000) = $8,000',
    workedRef: 'ch2-berry-pies',
  },
  {
    id: 'ch2-f-tr',
    chapterId: 'ch2',
    chapterShortTitle: 'Capacity Planning',
    concept: 'Total Revenue (TR)',
    category: 'Cost-Volume Analysis',
    expression: [
      { type: 'text', value: 'TR' },
      { type: 'op', symbol: '=' },
      { type: 'var', name: 'R' },
      { type: 'op', symbol: '×' },
      { type: 'var', name: 'Q' },
    ],
    plainText: 'TR = R × Q',
    htmlFormula: 'TR = <i>R</i> &times; <i>Q</i>',
    variableKey: 'R = Revenue (selling price) per unit',
    quickExample: 'Berry Pies at 1,000 units: $7 × 1,000 = $7,000',
    workedRef: 'ch2-berry-pies',
  },
  {
    id: 'ch2-f-profit',
    chapterId: 'ch2',
    chapterShortTitle: 'Capacity Planning',
    concept: 'Profit (P)',
    category: 'Cost-Volume Analysis',
    expression: [
      { type: 'text', value: 'Profit' },
      { type: 'op', symbol: '=' },
      { type: 'text', value: 'TR' },
      { type: 'op', symbol: '−' },
      { type: 'text', value: 'TC' },
      { type: 'op', symbol: '=' },
      { type: 'var', name: 'Q' },
      {
        type: 'paren',
        content: [
          { type: 'var', name: 'R' },
          { type: 'op', symbol: '−' },
          { type: 'var', name: 'v' },
        ],
      },
      { type: 'op', symbol: '−' },
      { type: 'text', value: 'FC' },
    ],
    plainText: 'Profit = TR − TC = Q(R − v) − FC',
    htmlFormula: 'Profit = TR &minus; TC = <i>Q</i>(<i>R</i> &minus; <i>v</i>) &minus; FC',
    variableKey: 'Negative result indicates a Loss',
    quickExample: 'Berry Pies at 1,000 pies: 1,000(7 − 2) − 6,000 = −$1,000 loss',
    workedRef: 'ch2-berry-pies',
  },
  {
    id: 'ch2-f-bep',
    chapterId: 'ch2',
    chapterShortTitle: 'Capacity Planning',
    concept: 'Break-Even Quantity (Q_BEP)',
    category: 'Cost-Volume Analysis',
    expression: [
      { type: 'sub', base: 'Q', sub: 'BEP' },
      { type: 'op', symbol: '=' },
      {
        type: 'frac',
        num: [{ type: 'text', value: 'FC' }],
        den: [
          { type: 'var', name: 'R' },
          { type: 'op', symbol: '−' },
          { type: 'var', name: 'v' },
        ],
      },
    ],
    plainText: 'Q_BEP = FC / (R − v)',
    htmlFormula:
      '<i>Q</i><sub>BEP</sub> = <span class="frac"><span class="num">FC</span><span class="den"><i>R</i> &minus; <i>v</i></span></span>',
    variableKey: 'Output where TR = TC (Profit = 0)',
    quickExample: 'Berry Pies: 6,000 / (7 − 2) = 1,200 pies/month',
    workedRef: 'ch2-berry-pies',
  },
  {
    id: 'ch2-f-target',
    chapterId: 'ch2',
    chapterShortTitle: 'Capacity Planning',
    concept: 'Quantity for Target Profit',
    category: 'Cost-Volume Analysis',
    expression: [
      { type: 'var', name: 'Q' },
      { type: 'op', symbol: '=' },
      {
        type: 'frac',
        num: [
          { type: 'text', value: 'Target Profit' },
          { type: 'op', symbol: '+' },
          { type: 'text', value: 'FC' },
        ],
        den: [
          { type: 'var', name: 'R' },
          { type: 'op', symbol: '−' },
          { type: 'var', name: 'v' },
        ],
      },
    ],
    plainText: 'Q = (Target Profit + FC) / (R − v)',
    htmlFormula:
      '<i>Q</i> = <span class="frac"><span class="num">Target Profit + FC</span><span class="den"><i>R</i> &minus; <i>v</i></span></span>',
    variableKey: 'Volume needed to hit a specific profit target',
    quickExample: 'Berry Pies for $4,000 profit: (4,000 + 6,000) / (7 − 2) = 2,000 pies',
    workedRef: 'ch2-berry-pies',
  },
];

export const chapter2: ChapterData = {
  id: 'ch2',
  number: 2,
  tabLabel: 'Capacity Planning',
  title: 'Capacity Planning',
  subtitle: 'The Complete Study Guide',
  summaryIntro:
    'Match long-term supply capabilities to predicted demand by measuring design vs. effective capacity, managing bottlenecks, choosing in-house vs. outsourcing, and running cost-volume break-even analysis.',
  theme: {
    id: 'ch2',
    cardBg: '#F6D7B0',
    softBg: '#FEF2E2',
    darkBg: '#382B1E',
    accentTextLight: '#7A4A16',
    accentTextDark: '#F8D9B4',
    borderLight: 'rgba(122, 74, 22, 0.16)',
    borderDark: 'rgba(246, 215, 176, 0.24)',
    pillActiveLight: '#F0C58F',
    pillActiveDark: '#4D3B29',
  },
  sections: [
    {
      id: 'ch2-intro',
      title: 'Introduction: What Is Capacity Planning?',
      blocks: [
        {
          type: 'paragraph',
          text: 'Imagine you own a busy pizza shop. Your oven can only bake 20 pizzas an hour. That ceiling—**20 pizzas per hour**—is your **capacity**.',
        },
        {
          type: 'definition',
          term: 'Capacity',
          text: 'refers to an **upper limit or ceiling on the load** that an operating unit can handle.',
          items: [
            { lead: 'The Load:', text: 'Can be measured as physical units produced or services performed.' },
            { lead: 'The Operating Unit:', text: 'Might be a plant, department, machine, store, or worker.' },
            { lead: 'Capacity Needs:', text: 'Include equipment, space, and employee skills.' },
          ],
        },
        {
          type: 'definition',
          term: 'Strategic Capacity Planning',
          text: 'has one main goal: **to achieve a match between the long-term supply capabilities of an organization and the predicted level of long-term demand.** Organizations do capacity planning mainly because of:',
          items: [
            { text: 'Changes in **demand**' },
            { text: 'Changes in **technology**' },
            { text: 'Changes in the **environment**' },
            { text: 'Perceived **threats or opportunities**' },
          ],
        },
        {
          type: 'paragraph',
          text: 'When there is a gap between current and desired capacity, things fall out of balance:',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            { lead: 'Overcapacity →', text: 'Operating costs are too high.' },
            { lead: 'Undercapacity →', text: 'Resources are strained and you risk losing customers.' },
          ],
        },
        {
          type: 'example',
          text: 'Capacity can be measured as **bicycles assembled per hour** (goods) or **computers upgraded per hour** (services). If a factory can assemble 500 bikes/hour but customers only want 100, it suffers from *overcapacity*. If customers want 1,000, it suffers from *undercapacity*.',
        },
      ],
    },
    {
      id: 'ch2-sec1',
      numberLabel: 'Section 1',
      title: 'Why Capacity Planning Matters',
      blocks: [
        {
          type: 'paragraph',
          text: 'Capacity decisions are critical to a business for **8 major reasons**:',
        },
        {
          type: 'list',
          style: 'numbered',
          items: [
            {
              lead: 'Ability to Meet Future Demands:',
              text: 'Capacity essentially limits the rate of output possible. Having enough capacity lets a company capture huge benefits; falling short causes lost sales.',
              example:
                'When Microsoft introduced its new **Xbox in late 2005**, insufficient supplies caused lost sales and unhappy customers. Similarly, production problems have caused **flu vaccine shortages**, limiting vaccine availability.',
            },
            {
              lead: 'Operating Costs:',
              text: 'Matching capacity and demand minimizes operating costs. Because actual demand often differs from expected demand or varies cyclically, managers try to balance the costs of overcapacity and undercapacity.',
            },
            {
              lead: 'Initial Cost:',
              text: 'Greater capacity usually means higher initial cost—but **not a 1-to-1 relationship**. Larger units tend to cost *proportionately less* than smaller units.',
            },
            {
              lead: 'Long-Term Commitment:',
              text: 'Capacity decisions tie up resources for the long term and are difficult or impossible to change later without major costs.',
            },
            {
              lead: 'Competitiveness:',
              text: 'Having excess capacity (or the ability to add capacity quickly) can act as a **barrier to entry** against competitors. Capacity also affects **delivery speed**, which can be a competitive advantage.',
            },
            {
              lead: 'Ease of Management:',
              text: 'Appropriate capacity makes managing operations much easier than dealing with mismatched capacity.',
            },
            {
              lead: 'Globalization:',
              text: 'Far-flung supply chains and distant markets add uncertainty, increasing both the importance and complexity of capacity decisions.',
            },
            {
              lead: 'Long Planning Horizons:',
              text: "Because capacity decisions involve huge financial and resource commitments, they must be planned far in advance—which increases the risk that actual demand won't match by the time the capacity is ready.",
              example:
                'It can take years to build a new **power-generating plant** before it becomes operational, creating a risk that demand changes during construction.',
            },
          ],
        },
      ],
    },
    {
      id: 'ch2-sec2',
      numberLabel: 'Section 2',
      title: 'Defining & Measuring Capacity',
      blocks: [
        {
          type: 'paragraph',
          text: 'No single capacity measure fits every situation—it must be tailored to the operation. Most importantly, pick a measure that **does not require constant updating**.',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            {
              lead: 'Poor Measure:',
              text: '**Dollar amounts** (e.g., capacity of "$30 million a year") because price changes force you to keep updating the number.',
            },
            {
              lead: 'Good Measure:',
              text: 'Physical or service units (e.g., cars washed per hour, tons of steel per day).',
            },
          ],
        },
        {
          type: 'subheading',
          text: '1. Design Capacity vs. Effective Capacity',
        },
        {
          type: 'table',
          table: {
            id: 'ch2-capacity-measures',
            title: 'Design Capacity vs. Effective Capacity vs. Actual Output',
            headers: ['Capacity Measure', 'Simple Meaning', 'What Reduces It?'],
            rows: [
              [
                'Design Capacity',
                'The maximum output rate or service capacity an operation, process, or facility is designed for (under ideal conditions).',
                'None—it is the theoretical ideal limit.',
              ],
              [
                'Effective Capacity',
                'Design capacity minus allowances such as personal time and maintenance. Always less than design capacity.',
                'Changing product mix, periodic equipment maintenance, lunch breaks, coffee breaks, and scheduling/balancing problems.',
              ],
              [
                'Actual Output',
                'What the system actually produces (cannot exceed effective capacity, and is often lower).',
                "Machine breakdowns, absenteeism, material shortages, quality problems, and outside factors beyond managers' control.",
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: '2. Efficiency & Capacity Utilization',
        },
        {
          type: 'paragraph',
          text: 'We measure system effectiveness using two percentages:',
        },
        {
          type: 'formulaBlock',
          title: 'Efficiency',
          label: 'Actual output compared to Effective capacity, expressed as a percentage',
          expression: [
            { type: 'text', value: 'Efficiency' },
            { type: 'op', symbol: '=' },
            {
              type: 'frac',
              num: [{ type: 'text', value: 'Actual Output' }],
              den: [{ type: 'text', value: 'Effective Capacity' }],
            },
            { type: 'op', symbol: '×' },
            '100',
          ],
          plainText: 'Efficiency = (Actual Output / Effective Capacity) × 100',
        },
        {
          type: 'formulaBlock',
          title: 'Capacity Utilization',
          label: 'Actual output compared to Design capacity, expressed as a percentage',
          expression: [
            { type: 'text', value: 'Utilization' },
            { type: 'op', symbol: '=' },
            {
              type: 'frac',
              num: [{ type: 'text', value: 'Actual Output' }],
              den: [{ type: 'text', value: 'Design Capacity' }],
            },
            { type: 'op', symbol: '×' },
            '100',
          ],
          plainText: 'Utilization = (Actual Output / Design Capacity) × 100',
        },
        {
          type: 'workedExample',
          example: {
            id: 'ch2-bicycle-example',
            title: 'Example: Bicycle Assembly Line',
            setup:
              'Suppose a bicycle assembly line has a **Design Capacity of 100 bikes/day**. After accounting for lunch breaks and machine maintenance, its **Effective Capacity is 80 bikes/day**. Due to a brief parts delay today, **Actual Output is 60 bikes/day**:',
            steps: [
              {
                label: 'Efficiency',
                formula: [
                  { type: 'text', value: 'Efficiency' },
                  { type: 'op', symbol: '=' },
                  { type: 'frac', num: ['60'], den: ['80'] },
                  { type: 'op', symbol: '×' },
                  '100',
                  { type: 'op', symbol: '=' },
                  { type: 'text', value: '75 percent', bold: true },
                ],
              },
              {
                label: 'Utilization',
                formula: [
                  { type: 'text', value: 'Utilization' },
                  { type: 'op', symbol: '=' },
                  { type: 'frac', num: ['60'], den: ['100'] },
                  { type: 'op', symbol: '×' },
                  '100',
                  { type: 'op', symbol: '=' },
                  { type: 'text', value: '60 percent', bold: true },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: 'ch2-sec3',
      numberLabel: 'Section 3',
      title: 'Determinants of Effective Capacity & Capacity Cushion',
      blocks: [
        {
          type: 'paragraph',
          text: 'Seven main factors determine how much work a system can effectively handle:',
        },
        {
          type: 'table',
          table: {
            id: 'ch2-determinants',
            title: '7 Determinants of Effective Capacity',
            headers: ['Determinant', 'How It Affects Effective Capacity', 'Example'],
            rows: [
              [
                '1. Facilities',
                'Design, size, and room for expansion; location factors (transportation costs, distance to market, labor supply, energy sources); workspace layout; and environment (heating, lighting, ventilation).',
                'Poor lighting or cramped aisles force workers to struggle, lowering output.',
              ],
              [
                '2. Product & Service Factors',
                'Similar, uniform items allow standardization of methods and materials, increasing capacity. Varied product mixes have different output rates.',
                'A restaurant with a limited menu prepares and serves meals faster than one with an extensive menu.',
              ],
              [
                '3. Process Factors',
                'Quantity capability, output quality (bad quality slows output via inspection and rework), productivity improvements, and batch changeover/setup times.',
                'Frequently switching batch equipment settings between different products cuts into production time.',
              ],
              [
                '4. Human Factors',
                'Job tasks, variety of activities, training, skill, experience, employee motivation, absenteeism, and labor turnover.',
                'Skilled, motivated workers produce more with fewer errors than poorly trained staff.',
              ],
              [
                '5. Policy Factors',
                'Management policies that allow or prohibit capacity options like overtime or second/third shifts.',
                'Banning overtime prevents management from temporarily boosting output.',
              ],
              [
                '6. Operational Factors',
                'Scheduling mismatches across machines, inventory stocking, late deliveries, purchasing rules, material acceptability, and quality inspections.',
                'Running out of even one component halts assembly of computers, refrigerators, or automobiles—showing how insufficient capacity in one area hurts overall capacity.',
              ],
              [
                '7. Supply Chain Factors',
                'How major capacity changes affect suppliers, warehousing, transportation, and distributors (can they handle an increase, or survive a cut?).',
                'Doubling factory capacity fails if suppliers cannot deliver double the raw materials.',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Capacity Cushion',
        },
        {
          type: 'definition',
          term: 'Capacity Cushion',
          text: 'is an **amount of capacity in excess of expected demand** kept when demand is uncertain:',
        },
        {
          type: 'formulaBlock',
          title: 'Capacity Cushion',
          expression: [
            { type: 'text', value: 'Capacity Cushion' },
            { type: 'op', symbol: '=' },
            { type: 'text', value: 'Capacity' },
            { type: 'op', symbol: '−' },
            { type: 'text', value: 'Expected Demand' },
          ],
          plainText: 'Capacity Cushion = Capacity − Expected Demand',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            { lead: 'Greater demand uncertainty →', text: '**Larger** capacity cushion.' },
            { lead: 'Standard products or services →', text: '**Smaller** capacity cushion.' },
          ],
        },
        {
          type: 'example',
          text: 'A hospital keeps extra emergency beds empty above average daily patient numbers as a *capacity cushion* for sudden accident surges or flu outbreaks.',
        },
      ],
    },
    {
      id: 'ch2-sec4',
      numberLabel: 'Section 4',
      title: 'Do It In-House or Outsource It?',
      blocks: [
        {
          type: 'paragraph',
          text: 'Organizations often decide whether to make parts/perform services in-house or buy/subcontract them (**outsourcing**) based on **6 key factors**:',
        },
        {
          type: 'list',
          style: 'numbered',
          items: [
            {
              lead: 'Available Capacity:',
              text: 'If you already have the equipment, skills, and time, doing it in-house adds relatively small extra cost. However, outsourcing can quickly increase capacity and flexibility.',
            },
            {
              lead: 'Expertise:',
              text: 'If a firm lacks the expertise to do a job well, buying from a specialist makes sense.',
            },
            {
              lead: 'Quality Considerations:',
              text: 'Specialists can often offer higher quality—but unique quality needs or a desire to closely monitor quality may keep the work in-house.',
            },
            {
              lead: 'Nature of Demand:',
              text: '**High and steady demand** favors doing the work in-house. **Wide fluctuations or small orders** are better handled by specialists who combine orders from multiple buyers to create steady, higher volume.',
            },
            {
              lead: 'Cost:',
              text: "Compare item and transportation cost savings. Watch out for fixed costs of making an item that can't be reallocated if outsourced—though outsourcing can also help avoid new fixed costs.",
            },
            {
              lead: 'Risks:',
              text: "Outsourcing brings risks like loss of direct control, knowledge sharing, disclosing proprietary information, legal liability (if a supplier's product harms customers or the environment), and **reputation damage** if a supplier uses substandard working conditions.",
            },
          ],
        },
        {
          type: 'example',
          text: 'A company with **high, steady demand** for a core part manufactures it **in-house** to protect proprietary designs and control quality, while **outsourcing** irregular, small specialty orders to experienced contractors (after vetting their labor practices).',
        },
      ],
    },
    {
      id: 'ch2-sec5',
      numberLabel: 'Section 5',
      title: 'Developing Capacity Strategies',
      blocks: [
        {
          type: 'paragraph',
          text: 'Smart organizations follow key principles when building long-term capacity strategies:',
        },
        {
          type: 'subheading',
          text: '1. Design Flexibility into Systems',
        },
        {
          type: 'paragraph',
          text: 'Because long-term forecasts are risky, designing flexibility into a facility upfront is much cheaper than remodeling later.',
        },
        {
          type: 'example',
          text: 'Installing **water lines, power hookups, and waste disposal lines** when first building a restaurant makes future expansion easy. Likewise, a **9-hole golf course** can obtain options on adjacent land to expand into an **18-hole course** later. Flexibility also applies to layout, equipment selection, scheduling, and inventory policies.',
        },
        {
          type: 'subheading',
          text: '2. Match Strategy to the Stage of Life Cycle',
        },
        {
          type: 'table',
          table: {
            id: 'ch2-life-cycle',
            title: 'Match Capacity Strategy to Product Life Cycle',
            headers: ['Life Cycle Stage', 'What Happens to the Market', 'Capacity Strategy'],
            rows: [
              [
                'Introduction',
                'Hard to predict total market size and your future market share.',
                'Be cautious! Avoid large and/or inflexible capacity investments.',
              ],
              [
                'Growth',
                'Rapid overall market growth; watch how fast your share grows and what competitors do (risk of industry overcapacity and higher unit costs).',
                'Expand to grow share and profits, or compete on nonprice features (technology and process improvements).',
              ],
              [
                'Maturity',
                'Market levels off; market shares stabilize.',
                'Focus on cutting costs and making full use of capacity (only add capacity if maturity will last a long time or expansion costs are small).',
              ],
              [
                'Decline',
                'Falling demand leaves capacity underutilized.',
                'Sell excess capacity, introduce new products/services, or transfer capacity to a location with lower labor costs to stay profitable longer.',
              ],
            ],
          },
        },
        {
          type: 'example',
          text: 'During the *Introduction* phase of a new electronics product, a firm avoids building a giant dedicated factory; years later in *Decline*, it may sell off extra machines or move production to a lower-labor-cost region.',
        },
        {
          type: 'subheading',
          text: '3. Take a "Big-Picture" (Systems) Approach & Watch for Bottlenecks',
        },
        {
          type: 'paragraph',
          text: 'Capacity decisions affect every linked part of an operation and its supply chain (suppliers, distributors, transporters). Ignoring how parts connect creates an **unbalanced system** and **bottlenecks**.',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            {
              lead: 'Big-Picture Example:',
              text: 'Adding more rooms to a **motel** also requires checking capacity for **parking, entertainment, food, and housekeeping**.',
            },
          ],
        },
        {
          type: 'definition',
          term: 'Bottleneck Operation',
          text: "An operation in a sequence of operations whose **capacity is lower than the capacities of the other operations**. The capacity of the entire system drops to match the bottleneck's capacity!",
        },
        {
          type: 'example',
          label: 'Example (from the textbook)',
          text: 'Three linked flow facts:',
          items: [
            {
              text: 'Imagine **4 parallel operations** (Operations 1, 2, 3, and 4) each producing **10 units/hour** (**40 units/hour total**), all feeding into a **5th Bottleneck Operation** that can only process **30 units/hour**.',
            },
            {
              lead: 'Result:',
              text: 'Total system output is stuck at **30 units/hour**, and a waiting line builds up in front of the bottleneck at **10 units/hour**.',
            },
            {
              lead: 'Note:',
              text: 'In a 3-step line where Step 2 is a bottleneck at **10 units/hour** and Step 3 is **15 units/hour**, fixing Step 2 can only raise total capacity by **5 units/hour** (to 15/hour), after which Step 3 becomes the new limit!',
            },
          ],
        },
        {
          type: 'subheading',
          text: '4. Smooth Out Demand Variability',
        },
        {
          type: 'paragraph',
          text: 'Expanding facility size just for peak seasons reduces flexibility and adds fixed costs. Instead, managers can:',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            { text: 'Use **overtime work**' },
            { text: '**Subcontract** some work' },
            {
              text: 'Draw down **finished goods inventories** during peak demand and replenish them during slow periods',
            },
            {
              text: 'Pair products with **Complementary Demand Patterns** (demands that offset each other across seasons using the same resources).',
            },
          ],
        },
        {
          type: 'example',
          text: 'Producing **snow skis** (peak demand in fall/winter) and **water skis** (peak demand in spring/summer), or **heating and air-conditioning equipment**, keeps capacity and inventory levels stable year-round.',
        },
        {
          type: 'subheading',
          text: '5. Identify the Optimal Operating Level (Economies vs. Diseconomies of Scale)',
        },
        {
          type: 'paragraph',
          text: 'Production units have an **ideal operating level** where the **average cost per unit is at its minimum** (a U-shaped cost curve):',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            {
              lead: 'Economies of Scale:',
              text: 'When output is *below* the optimal level, increasing output **decreases average unit costs**.',
              subItems: [
                {
                  lead: 'Reasons:',
                  text: 'Fixed costs spread over more units; construction costs rise at a decreasing rate compared to facility size; standardized operations lower processing costs.',
                },
              ],
            },
            {
              lead: 'Diseconomies of Scale:',
              text: 'When output goes *beyond* the optimal level, increasing output **increases average unit costs**.',
              subItems: [
                {
                  lead: 'Reasons:',
                  text: 'Higher distribution costs (traffic congestion and shipping from one huge centralized facility vs. smaller decentralized ones); complexity hurts control and communication; inflexibility; extra bureaucracy slows decisions; plus worker fatigue and equipment breakdowns.',
                },
              ],
            },
          ],
        },
        {
          type: 'callout',
          tone: 'info',
          text: '*Note: Larger plants generally have a higher optimal output rate and a lower minimum cost per unit than smaller plants.*',
        },
        {
          type: 'example',
          text: 'A small bottling plant operating far below capacity pays high rent per bottle (*high unit cost*). Increasing output spreads rent across more bottles (*economies of scale*). Pushing way past the optimal rate causes machine breakdowns, worker fatigue, and shipping gridlock—driving unit costs back up (*diseconomies of scale*).',
        },
      ],
    },
    {
      id: 'ch2-sec6',
      numberLabel: 'Section 6',
      title: 'Evaluating Capacity Alternatives',
      blocks: [
        {
          type: 'paragraph',
          text: 'Managers use **4 main tools** to evaluate and compare capacity choices:',
        },
        {
          type: 'table',
          table: {
            id: 'ch2-eval-tools',
            title: '4 Tools for Evaluating Capacity Alternatives',
            headers: ['Tool', 'What It Focuses On', 'Example'],
            rows: [
              [
                '1. Cost-Volume Analysis',
                'Finding the Break-Even Point (BEP) and Point of Indifference based on fixed costs, variable costs, and revenue.',
                'Calculating how many pies a bakery must sell monthly to cover leasing a new oven.',
              ],
              [
                '2. Financial Analysis',
                'Cash Flow (cash received from sales/other sources minus cash outflow for labor, material, overhead, taxes) and Present Value (the sum, in today\'s value, of all future cash flows of an investment).',
                'Comparing the Present Value of future profits from two competing factory expansion plans.',
              ],
              [
                '3. Decision Theory',
                'Financial comparison of alternatives under conditions of risk or uncertainty.',
                'Choosing between a small or large store when future demand could be either high or low.',
              ],
              [
                '4. Waiting-Line Analysis',
                'Designing or modifying service systems where bottlenecks cause queues; balances the cost of customers waiting against the cost of adding capacity.',
                'Deciding whether adding a new bank teller costs less than losing impatient customers in long lines.',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: 'Deep Dive: Cost-Volume Analysis & Break-Even Point (BEP)',
        },
        {
          type: 'paragraph',
          text: 'Cost-volume analysis relies on **6 core assumptions**:',
        },
        {
          type: 'list',
          style: 'numbered',
          items: [
            { text: 'One product is involved.' },
            { text: 'Everything produced can be sold.' },
            { text: 'Variable cost per unit stays the same regardless of volume.' },
            { text: 'Fixed costs do not change with volume.' },
            { text: 'Revenue per unit is constant with volume.' },
            { text: 'Revenue per unit exceeds variable cost per unit.' },
          ],
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            {
              lead: 'Break-Even Point (BEP):',
              text: 'The volume of output where **Total Cost = Total Revenue**.',
              subItems: [
                { text: 'Production **below BEP → Loss**' },
                { text: 'Production **above BEP → Profit**' },
                { text: 'Production **at BEP →** No profit, no loss' },
              ],
            },
            {
              lead: 'Point of Indifference:',
              text: 'The output quantity at which a decision maker is indifferent between two competing alternatives (both give equal cost/profit).',
            },
          ],
        },
        {
          type: 'workedExample',
          example: {
            id: 'ch2-berry-pies',
            title: 'Worked Example 1: Old-Fashioned Berry Pies',
            setup: 'The owner is considering a new line of pies with these numbers:',
            inputs: [
              'Fixed Cost (FC): $6,000 per month (equipment lease)',
              'Variable Cost (v): $2 per pie',
              'Revenue / Retail Price (R): $7 per pie',
            ],
            steps: [
              {
                label: 'a. How many pies must be sold to break even?',
                formula: [
                  { type: 'sub', base: 'Q', sub: 'BEP' },
                  { type: 'op', symbol: '=' },
                  {
                    type: 'frac',
                    num: [{ type: 'text', value: 'FC' }],
                    den: [
                      { type: 'var', name: 'R' },
                      { type: 'op', symbol: '−' },
                      { type: 'var', name: 'v' },
                    ],
                  },
                  { type: 'op', symbol: '=' },
                  {
                    type: 'frac',
                    num: ['6,000'],
                    den: ['7', { type: 'op', symbol: '−' }, '2'],
                  },
                  { type: 'op', symbol: '=' },
                  { type: 'text', value: '1,200 pies/month', bold: true },
                ],
              },
              {
                label: 'b. What is the profit (or loss) if 1,000 pies are made and sold in a month?',
                formula: [
                  { type: 'text', value: 'Profit' },
                  { type: 'op', symbol: '=' },
                  { type: 'var', name: 'Q' },
                  {
                    type: 'paren',
                    content: [
                      { type: 'var', name: 'R' },
                      { type: 'op', symbol: '−' },
                      { type: 'var', name: 'v' },
                    ],
                  },
                  { type: 'op', symbol: '−' },
                  { type: 'text', value: 'FC' },
                  { type: 'op', symbol: '=' },
                  '1,000',
                  { type: 'paren', content: ['7', { type: 'op', symbol: '−' }, '2'] },
                  { type: 'op', symbol: '−' },
                  '6,000',
                  { type: 'op', symbol: '=' },
                  { type: 'text', value: '−1,000 dollars', bold: true },
                  { type: 'text', value: ' (a loss of 1,000 dollars)' },
                ],
              },
              {
                label: 'c. How many pies must be sold to realize a profit of $4,000?',
                formula: [
                  { type: 'var', name: 'Q' },
                  { type: 'op', symbol: '=' },
                  {
                    type: 'frac',
                    num: [
                      { type: 'text', value: 'Profit' },
                      { type: 'op', symbol: '+' },
                      { type: 'text', value: 'FC' },
                    ],
                    den: [
                      { type: 'var', name: 'R' },
                      { type: 'op', symbol: '−' },
                      { type: 'var', name: 'v' },
                    ],
                  },
                  { type: 'op', symbol: '=' },
                  {
                    type: 'frac',
                    num: ['4,000', { type: 'op', symbol: '+' }, '6,000'],
                    den: ['7', { type: 'op', symbol: '−' }, '2'],
                  },
                  { type: 'op', symbol: '=' },
                  { type: 'text', value: '2,000 pies', bold: true },
                ],
              },
              {
                label: 'd. If 2,000 pies can be sold and the profit target is $5,000, what price (R) should be charged per pie?',
                formula: [
                  '5,000',
                  { type: 'op', symbol: '=' },
                  '2,000',
                  {
                    type: 'paren',
                    content: [{ type: 'var', name: 'R' }, { type: 'op', symbol: '−' }, '2'],
                  },
                  { type: 'op', symbol: '−' },
                  '6,000',
                  { type: 'arrow' },
                  '11,000',
                  { type: 'op', symbol: '=' },
                  '2,000',
                  {
                    type: 'paren',
                    content: [{ type: 'var', name: 'R' }, { type: 'op', symbol: '−' }, '2'],
                  },
                  { type: 'arrow' },
                  { type: 'var', name: 'R' },
                  { type: 'op', symbol: '=' },
                  { type: 'text', value: '7.50 dollars per pie', bold: true },
                ],
              },
            ],
          },
        },
        {
          type: 'workedExample',
          example: {
            id: 'ch2-step-fixed-costs',
            title: 'Worked Example 2: Break-Even with Step Fixed Costs',
            setup:
              'A manager can buy 1, 2, or 3 machines. Each extra machine increases annual fixed costs in a "step" and expands output capacity. Here, **Variable Cost (v) = $10 per unit** and **Revenue (R) = $40 per unit**.',
            table: {
              id: 'ch2-step-fixed-table',
              title: 'Step Fixed Costs Break-Even Feasibility Table',
              headers: [
                'Number of Machines',
                'Annual Fixed Cost (FC)',
                'Output Range (Units)',
                'Break-Even Calculation',
                'Feasible?',
              ],
              rows: [
                [
                  '1',
                  '$9,600',
                  '0 to 300',
                  'Q_BEP = 9,600 / (40 − 10) = 320 units',
                  { text: 'No (320 is outside the 0–300 range, so there is no BEP)', highlight: 'negative' },
                ],
                [
                  '2',
                  '$15,000',
                  '301 to 600',
                  'Q_BEP = 15,000 / (40 − 10) = 500 units',
                  { text: 'Yes (inside 301–600)', highlight: 'positive' },
                ],
                [
                  '3',
                  '$20,000',
                  '601 to 900',
                  'Q_BEP = 20,000 / (40 − 10) = 666.67 units',
                  { text: 'Yes (inside 601–900)', highlight: 'positive' },
                ],
              ],
            },
            decision: {
              answer: 'Buy 2 machines and supply up to 600 units.',
              why: 'If projected annual demand is between 580 and 660 units: With 2 machines, BEP is **500 units**, which easily falls below the 580–660 demand. With 3 machines, BEP is **666.67 units**, but demand will never exceed **660 units**—so 3 machines would not be feasible!',
            },
          },
        },
      ],
    },
  ],
  formulas: chapter2Formulas,
  examTables: [
    {
      id: 'ch2-capacity-measures',
      title: 'Design Capacity vs. Effective Capacity vs. Actual Output',
      headers: ['Capacity Measure', 'Simple Meaning', 'What Reduces It?'],
      rows: [
        [
          'Design Capacity',
          'The maximum output rate or service capacity an operation, process, or facility is designed for (under ideal conditions).',
          'None—it is the theoretical ideal limit.',
        ],
        [
          'Effective Capacity',
          'Design capacity minus allowances such as personal time and maintenance. Always less than design capacity.',
          'Changing product mix, periodic equipment maintenance, lunch breaks, coffee breaks, and scheduling/balancing problems.',
        ],
        [
          'Actual Output',
          'What the system actually produces (cannot exceed effective capacity, and is often lower).',
          "Machine breakdowns, absenteeism, material shortages, quality problems, and outside factors beyond managers' control.",
        ],
      ],
    },
    {
      id: 'ch2-determinants',
      title: '7 Determinants of Effective Capacity',
      headers: ['Determinant', 'How It Affects Effective Capacity', 'Example'],
      rows: [
        [
          '1. Facilities',
          'Design, size, and room for expansion; location factors (transportation costs, distance to market, labor supply, energy sources); workspace layout; and environment (heating, lighting, ventilation).',
          'Poor lighting or cramped aisles force workers to struggle, lowering output.',
        ],
        [
          '2. Product & Service Factors',
          'Similar, uniform items allow standardization of methods and materials, increasing capacity. Varied product mixes have different output rates.',
          'A restaurant with a limited menu prepares and serves meals faster than one with an extensive menu.',
        ],
        [
          '3. Process Factors',
          'Quantity capability, output quality (bad quality slows output via inspection and rework), productivity improvements, and batch changeover/setup times.',
          'Frequently switching batch equipment settings between different products cuts into production time.',
        ],
        [
          '4. Human Factors',
          'Job tasks, variety of activities, training, skill, experience, employee motivation, absenteeism, and labor turnover.',
          'Skilled, motivated workers produce more with fewer errors than poorly trained staff.',
        ],
        [
          '5. Policy Factors',
          'Management policies that allow or prohibit capacity options like overtime or second/third shifts.',
          'Banning overtime prevents management from temporarily boosting output.',
        ],
        [
          '6. Operational Factors',
          'Scheduling mismatches across machines, inventory stocking, late deliveries, purchasing rules, material acceptability, and quality inspections.',
          'Running out of even one component halts assembly of computers, refrigerators, or automobiles—showing how insufficient capacity in one area hurts overall capacity.',
        ],
        [
          '7. Supply Chain Factors',
          'How major capacity changes affect suppliers, warehousing, transportation, and distributors (can they handle an increase, or survive a cut?).',
          'Doubling factory capacity fails if suppliers cannot deliver double the raw materials.',
        ],
      ],
    },
    {
      id: 'ch2-life-cycle',
      title: 'Match Capacity Strategy to Product Life Cycle',
      headers: ['Life Cycle Stage', 'What Happens to the Market', 'Capacity Strategy'],
      rows: [
        [
          'Introduction',
          'Hard to predict total market size and your future market share.',
          'Be cautious! Avoid large and/or inflexible capacity investments.',
        ],
        [
          'Growth',
          'Rapid overall market growth; watch how fast your share grows and what competitors do (risk of industry overcapacity and higher unit costs).',
          'Expand to grow share and profits, or compete on nonprice features (technology and process improvements).',
        ],
        [
          'Maturity',
          'Market levels off; market shares stabilize.',
          'Focus on cutting costs and making full use of capacity (only add capacity if maturity will last a long time or expansion costs are small).',
        ],
        [
          'Decline',
          'Falling demand leaves capacity underutilized.',
          'Sell excess capacity, introduce new products/services, or transfer capacity to a location with lower labor costs to stay profitable longer.',
        ],
      ],
    },
    {
      id: 'ch2-eval-tools',
      title: '4 Tools for Evaluating Capacity Alternatives',
      headers: ['Tool', 'What It Focuses On', 'Example'],
      rows: [
        [
          '1. Cost-Volume Analysis',
          'Finding the Break-Even Point (BEP) and Point of Indifference based on fixed costs, variable costs, and revenue.',
          'Calculating how many pies a bakery must sell monthly to cover leasing a new oven.',
        ],
        [
          '2. Financial Analysis',
          'Cash Flow (cash received from sales/other sources minus cash outflow for labor, material, overhead, taxes) and Present Value (the sum, in today\'s value, of all future cash flows of an investment).',
          'Comparing the Present Value of future profits from two competing factory expansion plans.',
        ],
        [
          '3. Decision Theory',
          'Financial comparison of alternatives under conditions of risk or uncertainty.',
          'Choosing between a small or large store when future demand could be either high or low.',
        ],
        [
          '4. Waiting-Line Analysis',
          'Designing or modifying service systems where bottlenecks cause queues; balances the cost of customers waiting against the cost of adding capacity.',
          'Deciding whether adding a new bank teller costs less than losing impatient customers in long lines.',
        ],
      ],
    },
    {
      id: 'ch2-step-fixed-table',
      title: 'Step Fixed Costs Break-Even Feasibility Table',
      headers: ['Number of Machines', 'Annual Fixed Cost (FC)', 'Output Range (Units)', 'Break-Even Calculation', 'Feasible?'],
      rows: [
        ['1', '$9,600', '0 to 300', 'Q_BEP = 9,600 / (40 − 10) = 320 units', { text: 'No (outside 0–300)', highlight: 'negative' }],
        ['2', '$15,000', '301 to 600', 'Q_BEP = 15,000 / (40 − 10) = 500 units', { text: 'Yes (inside 301–600)', highlight: 'positive' }],
        ['3', '$20,000', '601 to 900', 'Q_BEP = 20,000 / (40 − 10) = 666.67 units', { text: 'Yes (inside 601–900)', highlight: 'positive' }],
      ],
    },
  ],
  takeaways: [
    '**Capacity** is the upper limit on load an operating unit can handle. **Strategic capacity planning** matches long-term supply with predicted long-term demand to prevent costly **overcapacity** or customer-losing **undercapacity**.',
    'Measure capacity with stable units (not dollar sales). Track **Design Capacity** (ideal max), **Effective Capacity** (after allowances), and **Actual Output** using **Efficiency** and **Utilization**.',
    '**Seven factors** govern effective capacity (facilities, product/service mix, process quality, human skills, policies, operations, and supply chain). Keep a **capacity cushion** when demand is uncertain.',
    'Weigh **in-house vs. outsourcing** across capacity, expertise, quality, demand stability, fixed/variable costs, and risks.',
    'Build **flexible systems**, match capacity to the **product life cycle**, eliminate **bottlenecks** with a systems view, smooth seasonal peaks, and target the **optimal operating level** between economies and diseconomies of scale.',
    'Compare alternatives using **Cost-Volume Analysis (BEP & Step Fixed Costs)**, **Financial Analysis (Cash Flow & Present Value)**, **Decision Theory**, and **Waiting-Line Analysis**.',
  ],
  flashcards: [
    {
      id: 'ch2-fc1',
      chapterId: 'ch2',
      topic: 'Efficiency vs. Utilization',
      front: 'What is the difference between Efficiency and Capacity Utilization?',
      back: 'Efficiency = (Actual Output / Effective Capacity) × 100. Utilization = (Actual Output / Design Capacity) × 100. Effective capacity accounts for allowances like breaks and maintenance.',
    },
    {
      id: 'ch2-fc2',
      chapterId: 'ch2',
      topic: 'Capacity Measure',
      front: 'Why is "$30 million a year" considered a poor measure of capacity?',
      back: 'Because price changes force you to constantly update the number. Good measures use stable physical or service units (e.g., cars washed per hour, tons of steel per day).',
    },
    {
      id: 'ch2-fc3',
      chapterId: 'ch2',
      topic: 'Capacity Cushion',
      front: 'When should a firm keep a larger Capacity Cushion?',
      back: 'When demand uncertainty is greater (e.g., hospitals keeping empty emergency beds for accident surges or flu outbreaks). Standard products/services need a smaller cushion.',
    },
    {
      id: 'ch2-fc4',
      chapterId: 'ch2',
      topic: 'Bottleneck Operation',
      front: 'In the textbook bottleneck example, 4 parallel operations produce 10 units/hr each into a 5th bottleneck at 30 units/hr. What happens?',
      back: 'Total system output is stuck at 30 units/hour, and a waiting line builds up in front of the bottleneck at 10 units/hour.',
    },
    {
      id: 'ch2-fc5',
      chapterId: 'ch2',
      topic: 'Complementary Demand',
      front: 'What are Complementary Demand Patterns?',
      back: 'Products whose seasonal demands offset each other using the same resources (e.g., snow skis in winter & water skis in summer, or heating & air-conditioning equipment).',
    },
    {
      id: 'ch2-fc6',
      chapterId: 'ch2',
      topic: 'Economies vs. Diseconomies',
      front: 'What happens to average unit cost on either side of the optimal operating level?',
      back: 'Below optimal (Economies of Scale): increasing output decreases average unit cost. Beyond optimal (Diseconomies of Scale): increasing output increases average unit cost.',
    },
    {
      id: 'ch2-fc7',
      chapterId: 'ch2',
      topic: 'Break-Even Point',
      front: 'What is the Break-Even Quantity (Q_BEP) formula?',
      back: 'Q_BEP = FC / (R − v), where FC = Fixed Cost, R = Revenue/price per unit, and v = Variable cost per unit.',
    },
    {
      id: 'ch2-fc8',
      chapterId: 'ch2',
      topic: 'Step Fixed Costs',
      front: 'In Worked Example 2 (v=$10, R=$40), why is buying 2 machines better than 3 machines for demand of 580–660 units?',
      back: 'With 2 machines, BEP is 500 units (inside 301–600 and below 580–660 demand). With 3 machines, BEP is 666.67 units, which exceeds the maximum projected demand of 660 units.',
    },
  ],
  quiz: [
    {
      id: 'ch2-q1',
      chapterId: 'ch2',
      question: 'A bicycle assembly line has Design Capacity = 100 bikes/day, Effective Capacity = 80 bikes/day, and Actual Output = 60 bikes/day. What are Efficiency and Utilization?',
      options: [
        'Efficiency 60%, Utilization 75%',
        'Efficiency 75%, Utilization 60%',
        'Efficiency 80%, Utilization 60%',
        'Efficiency 75%, Utilization 80%',
      ],
      correctIndex: 1,
      explanation: 'Efficiency = 60/80 × 100 = 75%. Utilization = 60/100 × 100 = 60%.',
    },
    {
      id: 'ch2-q2',
      chapterId: 'ch2',
      question: 'For the Old-Fashioned Berry Pies example (FC = $6,000, v = $2, R = $7), how many pies must be sold to realize a profit of $4,000?',
      options: ['1,200 pies', '1,600 pies', '2,000 pies', '2,200 pies'],
      correctIndex: 2,
      explanation: 'Q = (Target Profit + FC) / (R − v) = (4,000 + 6,000) / (7 − 2) = 10,000 / 5 = 2,000 pies.',
    },
    {
      id: 'ch2-q3',
      chapterId: 'ch2',
      question: 'In a 3-step line where Step 2 is a bottleneck at 10 units/hr and Step 3 is 15 units/hr, fixing Step 2 can raise total capacity by how much before Step 3 becomes the new limit?',
      options: ['5 units/hour', '10 units/hour', '15 units/hour', '25 units/hour'],
      correctIndex: 0,
      explanation: 'Fixing Step 2 lifts capacity from 10 to 15 units/hour (an increase of 5 units/hour), after which Step 3 becomes the new bottleneck.',
    },
    {
      id: 'ch2-q4',
      chapterId: 'ch2',
      question: 'Which product life cycle stage calls for being cautious and avoiding large, inflexible capacity investments?',
      options: ['Introduction', 'Growth', 'Maturity', 'Decline'],
      correctIndex: 0,
      explanation: 'During Introduction, it is hard to predict total market size and future market share, so managers avoid large and/or inflexible capacity investments.',
    },
    {
      id: 'ch2-q5',
      chapterId: 'ch2',
      question: 'Which determinant of effective capacity covers banning overtime or second/third shifts?',
      options: ['Operational Factors', 'Human Factors', 'Policy Factors', 'Process Factors'],
      correctIndex: 2,
      explanation: 'Policy Factors involve management policies that allow or prohibit capacity options like overtime or second/third shifts.',
    },
  ],
};
