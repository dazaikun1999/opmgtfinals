import type { ChapterData } from '../types/study';

export const chapter1: ChapterData = {
  id: 'ch1',
  number: 1,
  tabLabel: 'Process & Layout',
  title: 'Process Selection & Facility Layout',
  subtitle: 'The Complete Study Guide',
  summaryIntro:
    'Decide how to organize production (Process Selection) and where to place departments, equipment, and workers (Facility Layout) across manufacturing and service operations.',
  theme: {
    id: 'ch1',
    cardBg: '#F7C6C7',
    softBg: '#FDECEC',
    darkBg: '#3A2327',
    accentTextLight: '#7E2E32',
    accentTextDark: '#F8C7C8',
    borderLight: 'rgba(126, 46, 50, 0.16)',
    borderDark: 'rgba(247, 198, 199, 0.22)',
    pillActiveLight: '#F3B4B6',
    pillActiveDark: '#513136',
  },
  sections: [
    {
      id: 'ch1-intro',
      title: 'Introduction: What Is This All About?',
      blocks: [
        {
          type: 'paragraph',
          text: 'Imagine you want to open a food business. Are you going to bake custom, one-of-a-kind wedding cakes from scratch, or are you going to run a giant factory that pops out 10,000 identical cans of soda every hour?',
        },
        {
          type: 'paragraph',
          text: 'That decision—how you organize the production of goods or services—is **Process Selection**. Once you decide *how* to make it, you have to figure out *where* to put your ovens, mixers, tables, and workers so everything flows smoothly without people bumping into each other. That physical arrangement is **Facility Layout**.',
        },
        {
          type: 'paragraph',
          lead: 'Why is this important?',
          text: 'Both decisions are driven by customer demand and have huge effects on how much capacity you have, what equipment you buy, how much money you spend, how fast customers are served, and how safe your workplace is.',
        },
        {
          type: 'example',
          text: 'A **neighborhood bakery** making small batches of cookies needs a very different setup and floor plan than an **automobile assembly plant** building thousands of identical cars.',
        },
      ],
    },
    {
      id: 'ch1-sec1',
      numberLabel: 'Section 1',
      title: 'Process Selection (Choosing How to Operate)',
      blocks: [
        {
          type: 'definition',
          term: 'Process Selection',
          text: 'means deciding the way production of goods or services will be organized. It normally happens whenever a business plans a new product or service, and it directly impacts capacity planning, facility layout, equipment choices, and job design.',
        },
        {
          type: 'subheading',
          text: 'The Two Big Questions (Volume vs. Variety)',
        },
        {
          type: 'paragraph',
          text: 'Process choice is completely **demand-driven**. To pick the right process, managers ask two key questions:',
        },
        {
          type: 'list',
          style: 'numbered',
          items: [
            {
              lead: 'How much variety',
              text: 'will the process need to handle? *(Many different products or just one?)*',
            },
            {
              lead: 'How much volume',
              text: 'will the process need to handle? *(A few items or millions?)*',
            },
          ],
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            {
              lead: 'The Inverse Rule:',
              text: 'Usually, **volume and variety move in opposite directions**. High volume usually means low variety, and high variety usually means low volume.',
            },
            {
              lead: 'The Flexibility Rule:',
              text: 'The need for **flexibility** (in both workers and equipment) moves in the *same* direction as variety.',
              subItems: [
                { text: 'Higher variety = Greater need for flexibility.' },
                { text: 'Lower variety = Less need for flexibility.' },
              ],
            },
          ],
        },
        {
          type: 'example',
          text: 'An **emergency room** handles a huge variety of medical issues at a relatively low volume per condition, so doctors and equipment must be super flexible. A **water treatment plant** handles massive volume with zero variety, so it needs no flexibility at all.',
        },
        {
          type: 'divider',
        },
        {
          type: 'subheading',
          text: 'The 5 Basic Process Types',
        },
        {
          type: 'paragraph',
          text: 'There are five fundamental ways to organize work: **Job Shop, Batch, Repetitive, Continuous,** and **Project**.',
        },
        {
          type: 'callout',
          tone: 'key',
          title: '1. Job Shop',
          text: 'Operates on a small scale to produce a **low volume** of **high-variety** goods or services.',
          items: [
            {
              lead: 'How it works:',
              text: 'Processing is **intermittent** (stop-and-start), made up of small jobs that each have different requirements. It requires **highly skilled workers** and **general-purpose equipment** for maximum flexibility.',
            },
            {
              lead: 'Manufacturing examples:',
              text: 'A **tool and die shop** that makes custom, one-of-a-kind tools; a **repair shop**.',
            },
            {
              lead: 'Service examples:',
              text: 'A **veterinarian\'s office** (treats many different animals and injuries) or a hospital **emergency room**.',
            },
          ],
        },
        {
          type: 'callout',
          tone: 'key',
          title: '2. Batch Processing',
          text: 'Used when a **moderate volume** and **moderate variety** of goods or services are needed.',
          items: [
            {
              lead: 'How it works:',
              text: 'Processing is still **intermittent** (made in groups or "batches"), though equipment doesn\'t need to be quite as flexible as a job shop. Worker skill levels can also be lower because there is less variety from job to job.',
            },
            {
              lead: 'Manufacturing examples:',
              text: '**Bakeries** (making batches of bread, cakes, or cookies), **paint, ice cream, soft drinks, beer, magazines,** and **books**.',
            },
            {
              lead: 'Service examples:',
              text: '**Movie theaters** (showing films to batches of people), **airlines** (carrying planeloads of passengers), **classroom lectures, plays, concerts, music videos, radio/TV programs,** and **public address announcements**.',
            },
          ],
        },
        {
          type: 'callout',
          tone: 'key',
          title: '3. Repetitive Processing',
          text: 'Used for **higher volumes** of **more standardized** goods or services.',
          items: [
            {
              lead: 'How it works:',
              text: 'Because output is standardized, equipment needs only **slight flexibility**, and worker skill requirements are generally **low**. You will only see **minor variations** in the product or service using the same equipment.',
            },
            {
              lead: 'Manufacturing examples:',
              text: 'Production lines and assembly lines making **automobiles** and **television sets**.',
            },
            {
              lead: 'Service example:',
              text: 'An **automatic car wash**.',
            },
          ],
        },
        {
          type: 'callout',
          tone: 'key',
          title: '4. Continuous Processing',
          text: 'Used for a **very high volume** of **non-discrete** (continuous flow, not individual countable units) and **highly standardized** output.',
          items: [
            {
              lead: 'How it works:',
              text: 'There is **almost no variety** and **no need for equipment flexibility**. Worker skills can range from low to high depending on system complexity (if equipment is highly specialized, worker skills can be lower).',
            },
            {
              lead: 'Repetitive vs. Continuous:',
              text: 'In *repetitive* systems, you may see minor variations in the product/service; in *continuous* systems, you see **almost no variation**.',
            },
            {
              lead: 'Manufacturing examples:',
              text: '**Petroleum refining/products** and **steel**.',
            },
            {
              lead: 'Service examples:',
              text: 'Supplying **electricity** and **water treatment**.',
            },
          ],
        },
        {
          type: 'callout',
          tone: 'key',
          title: '5. Project',
          text: 'Used for **nonroutine work** with a **unique set of objectives** that must be finished within a **limited time frame**.',
          items: [
            {
              lead: 'How it works:',
              text: 'Can range from simple to very complicated. Both equipment flexibility and worker skill requirements can range from **low to high**.',
            },
            {
              lead: 'Examples:',
              text: '**Building a dam** or **building a bridge, putting on a play, consulting, making a motion picture, launching a new product or service,** and **publishing a book**.',
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch1-process-matrix',
            title: 'Process Selection Matrix (Volume vs. Variety & Flexibility)',
            headers: ['Volume Level', 'Variety & Equipment Flexibility', 'Process Type', 'Real-World Examples'],
            rows: [
              ['Low or Very Low', 'High', 'Job Shop', "Repair shop, emergency room, vet's office, tool & die shop"],
              ['Moderate', 'Moderate', 'Batch', 'Commercial bakery, classroom lecture, airlines, movie theaters'],
              ['High', 'Low', 'Repetitive', 'Assembly line (cars, TVs), automatic car wash'],
              ['Very High', 'Very Low', 'Continuous Flow', 'Petroleum refining, water treatment, electricity supply'],
              ['Unique / One-Time', 'Low to High (Varies)', 'Project', 'Building a bridge/dam, making a movie, launching a product'],
            ],
          },
        },
      ],
    },
    {
      id: 'ch1-sec2',
      numberLabel: 'Section 2',
      title: 'Facility Layout (Designing the Physical Space)',
      blocks: [
        {
          type: 'definition',
          term: 'Layout',
          text: 'is the physical configuration of departments, work centers, and equipment, with special focus on how work (**customers or materials**) moves through the system.',
        },
        {
          type: 'subheading',
          text: '7 Objectives of a Good Layout',
        },
        {
          type: 'paragraph',
          text: 'A smart layout is designed to:',
        },
        {
          type: 'list',
          style: 'numbered',
          items: [
            { text: 'Help achieve high **product or service quality**.' },
            { text: 'Use **workers and space** efficiently.' },
            { text: '**Avoid bottlenecks** (places where work gets jammed up).' },
            { text: '**Minimize unnecessary material handling costs**.' },
            { text: '**Eliminate unnecessary movement** of workers or materials.' },
            { text: 'Minimize **production time** or **customer service time**.' },
            { text: '**Design for safety**.' },
          ],
        },
        {
          type: 'example',
          text: 'Placing heavy boxes close to the **shipping dock** rather than across the building saves workers from walking long distances, cuts material handling costs, speeds up shipping, and reduces back injuries.',
        },
        {
          type: 'divider',
        },
        {
          type: 'subheading',
          text: 'Types of Facility Layouts',
        },
        {
          type: 'paragraph',
          text: 'There are four main layout concepts (**Product, Process, Fixed-Position,** and **Combination**), plus **Cellular Layouts** (a specialized hybrid).',
        },
        {
          type: 'subheading',
          text: '1. Product Layout (Flow / Assembly Line)',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            { lead: 'Best for:', text: '**Repetitive** or **Continuous** processing.' },
            {
              lead: 'How it works:',
              text: 'Workstations are arranged in a straight sequence (`Raw materials/customer → Station 1 → Station 2 → Station 3 → Station 4 → Finished item`). Work is broken into standardized tasks, allowing specialized equipment and division of labor. High volume justifies big investments in machinery.',
            },
            {
              lead: 'Who sets the speed?',
              text: 'Repetitive layouts can be:',
              subItems: [
                { lead: 'Machine-paced:', text: 'Automatic car wash, automobile assembly.' },
                { lead: 'Worker-paced:', text: "Fast-food restaurants like **McDonald's** or **Burger King**." },
                { lead: 'Customer-paced:', text: 'A cafeteria line.' },
              ],
            },
            {
              lead: 'Examples:',
              text: '**Automobile assembly lines, fast-food kitchens, cafeteria lines**.',
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch1-product-pros-cons',
            title: 'Advantages vs. Disadvantages of Product Layout',
            headers: ['Advantages of Product Layout', 'Disadvantages of Product Layout'],
            rows: [
              ['High rate of output & low unit cost', 'Creates dull, repetitive jobs for workers'],
              ['Labor specialization', 'Poorly skilled workers may fail to maintain equipment or output quality'],
              ['Low material handling cost', 'Fairly inflexible to changes in volume'],
              ['High utilization of labor and equipment', 'Highly susceptible to shutdowns (if one station breaks, the whole line stops)'],
              ['Established routing and scheduling', 'Requires strict preventive maintenance'],
              ['Routine accounting and purchasing', 'Individual incentive plans are impractical'],
            ],
          },
        },
        {
          type: 'subheading',
          text: '2. Process Layout (Functional Layout)',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            { lead: 'Best for:', text: 'Intermittent processing (**Job Shop** or **Batch**).' },
            {
              lead: 'How it works:',
              text: 'Similar machines or functions are grouped together into departments (`Dept. A, Dept. B, Dept. C`, etc.). Because jobs have different requirements, items or customers move in batches from department to department in a sequence that changes from job to job.',
            },
            {
              lead: 'Key Strength:',
              text: "Because equipment is grouped by type rather than sequence, the whole facility doesn't shut down if one machine breaks or a worker is absent.",
            },
            {
              lead: 'Manufacturing examples:',
              text: 'A **machine shop** with separate areas for milling, grinding, and drilling.',
            },
            {
              lead: 'Service examples:',
              text: '**Hospitals** (departments for surgery, maternity, pediatrics, psychiatry, emergency, geriatric care), **universities** (separate schools/departments for business, engineering, science, math), **banks, auto repair shops, airlines,** and **public libraries**.',
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch1-process-pros-cons',
            title: 'Advantages vs. Disadvantages of Process Layout',
            headers: ['Advantages of Process Layout', 'Disadvantages of Process Layout'],
            rows: [
              ['Can handle a wide variety of requirements', 'In-process inventory costs can be high (items wait in batches)'],
              ['Not very vulnerable to equipment failures', 'Challenging routing and scheduling'],
              ['Equipment used is less costly (general-purpose)', 'Low equipment utilization rates'],
              ['Possible to use individual incentive plans', 'Slow and inefficient material handling'],
              ['—', 'Complexities reduce the span of supervision'],
              ['—', 'Needs special attention for each product/customer; accounting & purchasing are more involved'],
            ],
          },
        },
        {
          type: 'subheading',
          text: '3. Fixed-Position Layout',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            { lead: 'Best for:', text: 'Projects.' },
            {
              lead: 'How it works:',
              text: "The product or project stays completely stationary, while workers, materials, and equipment are brought to it. This happens because the product's **weight, size, or bulk** makes it impossible or impractical to move.",
            },
            {
              lead: 'Challenges:',
              text: 'Lack of storage space (especially in crowded urban construction sites), coordinating many diverse activities/skills, a narrow span of control, and a **much higher administrative burden** than other layouts.',
            },
            {
              lead: 'Examples:',
              text: '**Large construction projects** (buildings, power plants, dams), **shipbuilding, large aircraft, space mission rockets, farming, firefighting, road building, home building, remodeling and repair,** and **drilling for oil**.',
            },
          ],
        },
        {
          type: 'subheading',
          text: '4. Cellular Layout',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            {
              lead: 'Best for:',
              text: 'Environments with **moderate to high production volume** of **similar items**.',
            },
            {
              lead: 'How it works:',
              text: 'A **hybrid approach** that blends process and product layouts. Workstations and machines are grouped into dedicated **"cells,"** where each cell contains everything needed to produce a specific **product family** (a set of similar parts or products).',
            },
            {
              lead: 'Benefits:',
              text: 'Reduces material handling, setup times, work-in-process inventory, and lead times; promotes a smoother flow and better teamwork inside each cell.',
            },
          ],
        },
        {
          type: 'example',
          text: 'A manufacturing plant that groups all the specific machines needed to build one type of electronic component into a single dedicated cell.',
        },
        {
          type: 'subheading',
          text: '5. Combination Layout',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            {
              lead: 'What it is:',
              text: 'Real-world facilities rarely stick strictly to one "pure" layout—they mix and match them to get the best results.',
            },
            {
              lead: 'Supermarkets:',
              text: 'Primarily a *process layout*, yet they use fixed-path material-handling equipment like **roller-type conveyors** in the stockroom and **belt-type conveyors** at cash registers.',
            },
            {
              lead: 'Hospitals:',
              text: "Primarily a *process layout* (separate departments), but patient care often uses a *fixed-position* approach where doctors, nurses, medicines, and special equipment are brought directly to the patient's bed.",
            },
            {
              lead: 'Reworking defective parts:',
              text: 'A factory using a *product layout* might pull faulty parts off the line for customized off-line reworking.',
            },
            {
              lead: 'Farming & construction:',
              text: 'Basically *fixed-position*, yet they frequently use conveyors.',
            },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch1-layout-comparison',
            title: 'Quick Layout Comparison Table',
            headers: ['Layout Type', 'Best Process Match', 'What Moves?', 'Core Strength', 'Main Challenge'],
            rows: [
              ['Product', 'Repetitive / Continuous', 'Materials/customers move in a straight line', 'High output, low unit cost', 'Shutdowns stop the whole line; dull jobs'],
              ['Process', 'Job Shop / Batch', 'Materials/customers move between functional departments', 'Handles high variety; resilient to breakdowns', 'Slow material handling; tough scheduling'],
              ['Fixed-Position', 'Project', 'Workers, tools, and materials move to the stationary site', 'Handles massive/immovable projects', 'High admin burden; tight storage space'],
              ['Cellular', 'Moderate-to-High Volume (Similar families)', 'Parts move inside a dedicated mini-line ("cell")', 'Cuts setup times, inventory, & lead time', 'Requires grouping products into families'],
              ['Combination', 'Mixed operations', 'Depends on the specific zone', 'Balances flexibility with speed', 'More complex to design'],
            ],
          },
        },
      ],
    },
    {
      id: 'ch1-sec3',
      numberLabel: 'Section 3',
      title: 'Service Layouts & Automation',
      blocks: [
        {
          type: 'paragraph',
          text: 'Just like factories, service businesses can use **product layouts** (car wash, cafeteria line), **process layouts** (hospitals, banks, vehicle repair centers, supermarkets, department stores), or **fixed-position layouts** (appliance repair, roofing, landscaping, home remodeling, copier service).',
        },
        {
          type: 'paragraph',
          text: 'However, designing a service layout depends heavily on two extra factors:',
        },
        {
          type: 'list',
          style: 'numbered',
          items: [
            { lead: 'Degree of Customer Contact', text: '(Are customers physically there interacting with staff?)' },
            { lead: 'Degree of Customization', text: '(Does every customer want something unique, or the same thing?)' },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch1-service-matrix',
            title: 'Service Layout Design Matrix',
            headers: ['Customer Contact', 'Customization', 'Resulting Environment & Layout Strategy', 'Examples'],
            rows: [
              ['High', 'High', 'Job Shop: High labor content, flexible equipment, layout built to support close interaction.', 'Health care, personal care'],
              ['Low', 'High', "Worker/Equipment Focused: Arrange layout to make life easy for workers and equipment (customer isn't watching).", 'Picture framing, tailoring'],
              ['High', 'Low', 'Self-Service: Layout must prioritize how easily customers can get the service and customer safety.', 'Supermarkets, gas stations'],
              ['Low', 'Low', 'Separated Operations: Separate the core service from the customer to maximize operational efficiency.', 'Back-office processing centers'],
              ['Very Low / None', 'Highly Standardized', 'Automation: Services are standardized enough to be automated completely.', 'Web services, online banking, ATM machines'],
            ],
          },
        },
        {
          type: 'divider',
        },
        {
          type: 'subheading',
          text: 'Real-World Service Layout Examples & Rules',
        },
        {
          type: 'callout',
          tone: 'info',
          title: '1. Warehouse & Storage Layouts',
          text: "Designing a warehouse isn't like designing a factory. Key rules include:",
          items: [
            {
              lead: 'Order Frequency:',
              text: 'Put items ordered **frequently** near the entrance; put items ordered **infrequently** toward the back.',
            },
            {
              lead: 'Item Correlation:',
              text: 'If Item A is almost always ordered with Item B, place them **right next to each other** to slash picking time and cost.',
            },
            {
              lead: 'Physical Factors:',
              text: 'Number and width of aisles, height of storage racks, rail/truck loading and unloading docks, and ease of doing periodic physical inventory counts.',
            },
            {
              lead: 'Example:',
              text: 'Placing fast-selling bottled water near the loading dock while keeping seasonal holiday decorations in the rear racks.',
            },
          ],
        },
        {
          type: 'callout',
          tone: 'info',
          title: '2. Retail Layouts',
          text: 'Unlike factories (which focus only on cost and product flow), retail stores must design around the **presence of customers** to boost **sales volume** and shape **customer attitudes**.',
          items: [
            {
              lead: 'Traffic Flow:',
              text: 'Designers carefully map customer traffic patterns and flow.',
            },
            {
              lead: 'Chain Standardization:',
              text: 'Big retail chains use one **standard layout** across most stores to save design time/money and avoid confusing shoppers who visit different branches.',
            },
            {
              lead: 'Small Service Retail:',
              text: 'Small outlets like **dry cleaners, shoe repair,** and **auto service centers** have much simpler layouts.',
            },
            {
              lead: 'Examples:',
              text: 'Department stores, supermarkets, and specialty stores using standardized aisles and traffic flow.',
            },
          ],
        },
        {
          type: 'callout',
          tone: 'info',
          title: '3. Office Layouts',
          text: 'Modern office design shifts focus away from physical paper toward digital collaboration:',
          items: [
            {
              lead: 'Digital Shift:',
              text: 'As **electronic communications** replace physical paperwork, offices no longer need to seat workers solely to optimize passing paper from desk to desk.',
            },
            {
              lead: 'Openness Trend:',
              text: 'High office walls are being replaced by **low-rise partitions** to create an open feel and encourage communication among employees.',
            },
            {
              lead: 'Example:',
              text: 'Replacing closed-door cubicles with low-walled shared workspaces where teams communicate digitally.',
            },
          ],
        },
        {
          type: 'callout',
          tone: 'info',
          title: '4. Restaurant Layouts',
          text: 'Food-service layouts revolve around an uninterrupted operational sequence:',
          items: [
            {
              lead: 'Chain vs. Independent:',
              text: 'Chain/franchise restaurants follow strict company floor plans, while independent restaurants and bars design their own (with mixed success).',
            },
            {
              lead: 'The Golden Rule (Ed Norman, MVP Services Group):',
              text: 'The single most important element is **process workflow**. Food and non-food products must transition smoothly from the **receiving door → storage → pre-preparation → cooking → holding → service** to the customer, without bottlenecks.',
            },
            {
              lead: 'Example:',
              text: 'Anything from a compact **food truck** to a posh fine-dining restaurant placing its walk-in fridge near the back receiving door, leading directly to prep tables and then the stove.',
            },
          ],
        },
        {
          type: 'callout',
          tone: 'info',
          title: '5. Hospital Layouts',
          text: 'Healthcare layouts balance rapid clinical response with patient comfort:',
          items: [
            {
              lead: 'Top Priorities:',
              text: 'Patient care and safety, plus easy access to critical medical resources like **X-ray, CAT scan,** and **MRI** equipment.',
            },
            {
              lead: 'Two Levels:',
              text: 'Designers plan both the **general layout of the entire hospital** and the **layout of individual patient rooms**.',
            },
            {
              lead: 'Example:',
              text: 'Locating the emergency room close to X-ray and MRI imaging rooms so critical patients don\'t have to be wheeled across the building.',
            },
          ],
        },
        {
          type: 'divider',
        },
        {
          type: 'subheading',
          text: 'Automation in Services',
        },
        {
          type: 'paragraph',
          text: 'To boost productivity and cut costs, service businesses increasingly try to **remove the customer from the process** as much as possible using automation.',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            {
              lead: 'Financial Services:',
              text: '**ATMs**, automated call answering, **online banking**, and **electronic funds transfers (EFT)**.',
            },
            {
              lead: 'Retail Stores:',
              text: '**Optical scanning** (barcode scanners) at checkout.',
            },
            {
              lead: 'Travel Industry:',
              text: 'Electronic reservation systems.',
            },
            {
              lead: 'Other Sectors:',
              text: 'Shipping, mail processing, communication, and health care services.',
            },
          ],
        },
      ],
    },
  ],
  formulas: [],
  examTables: [
    {
      id: 'ch1-process-matrix',
      title: 'Process Selection Matrix (Volume vs. Variety & Flexibility)',
      headers: ['Volume Level', 'Variety & Equipment Flexibility', 'Process Type', 'Real-World Examples'],
      rows: [
        ['Low or Very Low', 'High', 'Job Shop', "Repair shop, emergency room, vet's office, tool & die shop"],
        ['Moderate', 'Moderate', 'Batch', 'Commercial bakery, classroom lecture, airlines, movie theaters'],
        ['High', 'Low', 'Repetitive', 'Assembly line (cars, TVs), automatic car wash'],
        ['Very High', 'Very Low', 'Continuous Flow', 'Petroleum refining, water treatment, electricity supply'],
        ['Unique / One-Time', 'Low to High (Varies)', 'Project', 'Building a bridge/dam, making a movie, launching a product'],
      ],
    },
    {
      id: 'ch1-product-pros-cons',
      title: 'Product Layout: 6 Advantages vs. 6 Disadvantages',
      headers: ['Advantages of Product Layout', 'Disadvantages of Product Layout'],
      rows: [
        ['High rate of output & low unit cost', 'Creates dull, repetitive jobs for workers'],
        ['Labor specialization', 'Poorly skilled workers may fail to maintain equipment or output quality'],
        ['Low material handling cost', 'Fairly inflexible to changes in volume'],
        ['High utilization of labor and equipment', 'Highly susceptible to shutdowns (if one station breaks, the whole line stops)'],
        ['Established routing and scheduling', 'Requires strict preventive maintenance'],
        ['Routine accounting and purchasing', 'Individual incentive plans are impractical'],
      ],
    },
    {
      id: 'ch1-process-pros-cons',
      title: 'Process Layout: 4 Advantages vs. 6 Disadvantages',
      headers: ['Advantages of Process Layout', 'Disadvantages of Process Layout'],
      rows: [
        ['Can handle a wide variety of requirements', 'In-process inventory costs can be high (items wait in batches)'],
        ['Not very vulnerable to equipment failures', 'Challenging routing and scheduling'],
        ['Equipment used is less costly (general-purpose)', 'Low equipment utilization rates'],
        ['Possible to use individual incentive plans', 'Slow and inefficient material handling'],
        ['—', 'Complexities reduce the span of supervision'],
        ['—', 'Needs special attention for each product/customer; accounting & purchasing are more involved'],
      ],
    },
    {
      id: 'ch1-layout-comparison',
      title: 'Quick Layout Comparison Table',
      headers: ['Layout Type', 'Best Process Match', 'What Moves?', 'Core Strength', 'Main Challenge'],
      rows: [
        ['Product', 'Repetitive / Continuous', 'Materials/customers move in a straight line', 'High output, low unit cost', 'Shutdowns stop the whole line; dull jobs'],
        ['Process', 'Job Shop / Batch', 'Materials/customers move between functional departments', 'Handles high variety; resilient to breakdowns', 'Slow material handling; tough scheduling'],
        ['Fixed-Position', 'Project', 'Workers, tools, and materials move to the stationary site', 'Handles massive/immovable projects', 'High admin burden; tight storage space'],
        ['Cellular', 'Moderate-to-High Volume (Similar families)', 'Parts move inside a dedicated mini-line ("cell")', 'Cuts setup times, inventory, & lead time', 'Requires grouping products into families'],
        ['Combination', 'Mixed operations', 'Depends on the specific zone', 'Balances flexibility with speed', 'More complex to design'],
      ],
    },
    {
      id: 'ch1-service-matrix',
      title: 'Service Layout Design Matrix',
      headers: ['Customer Contact', 'Customization', 'Resulting Environment & Layout Strategy', 'Examples'],
      rows: [
        ['High', 'High', 'Job Shop: High labor content, flexible equipment, layout built to support close interaction.', 'Health care, personal care'],
        ['Low', 'High', "Worker/Equipment Focused: Arrange layout to make life easy for workers and equipment (customer isn't watching).", 'Picture framing, tailoring'],
        ['High', 'Low', 'Self-Service: Layout must prioritize how easily customers can get the service and customer safety.', 'Supermarkets, gas stations'],
        ['Low', 'Low', 'Separated Operations: Separate the core service from the customer to maximize operational efficiency.', 'Back-office processing centers'],
        ['Very Low / None', 'Highly Standardized', 'Automation: Services are standardized enough to be automated completely.', 'Web services, online banking, ATM machines'],
      ],
    },
  ],
  takeaways: [
    '**Demand drives process choice:** Always balance **Volume vs. Variety**. High variety requires high **flexibility** in workers and machines.',
    '**Know the 5 Processes:** **Job Shop** (low vol/high variety) → **Batch** (moderate) → **Repetitive** (high vol/minor variations) → **Continuous** (massive vol/no variation/non-discrete) — plus **Projects** (unique, timed, nonroutine).',
    '**Match Layout to Process:** Use **Product Layouts** for Repetitive/Continuous flow (fast & cheap per unit, but fragile if a machine breaks); **Process Layouts** for Job Shop/Batch (flexible & resilient, but slower material handling); **Fixed-Position Layouts** for huge Projects (bring workers & gear to the site); **Cellular Layouts** as a hybrid for families of similar products; and **Combination Layouts** (like supermarkets and hospitals) when one pure type isn\'t enough.',
    '**Service Layouts are Customer-Centric:** Design depends heavily on **customer contact** and **customization**. From warehouses (frequency & correlation) to restaurants (smooth workflow) and banks (automation), smart layouts cut costs, improve safety, and keep customers happy!',
  ],
  flashcards: [
    {
      id: 'ch1-fc1',
      chapterId: 'ch1',
      topic: 'Inverse Rule',
      front: 'How do volume and variety typically relate in process selection?',
      back: 'They move in opposite directions (The Inverse Rule). High volume usually means low variety, and high variety usually means low volume.',
    },
    {
      id: 'ch1-fc2',
      chapterId: 'ch1',
      topic: 'Flexibility Rule',
      front: 'What drives the need for flexibility in workers and equipment?',
      back: 'Variety. Higher variety = greater need for flexibility; lower variety = less need for flexibility.',
    },
    {
      id: 'ch1-fc3',
      chapterId: 'ch1',
      topic: 'Repetitive vs. Continuous',
      front: 'What is the key difference between Repetitive and Continuous processing?',
      back: 'Repetitive systems produce higher volumes of discrete standardized items with minor variations (cars, TVs, car wash). Continuous systems process very high volumes of non-discrete flow with almost no variation (petroleum refining, water treatment, electricity).',
    },
    {
      id: 'ch1-fc4',
      chapterId: 'ch1',
      topic: 'Restaurant Golden Rule',
      front: 'What is Ed Norman\'s (MVP Services Group) Golden Rule for restaurant layouts?',
      back: 'Process workflow: food and non-food products must transition smoothly from receiving door → storage → pre-preparation → cooking → holding → service to the customer, without bottlenecks.',
    },
    {
      id: 'ch1-fc5',
      chapterId: 'ch1',
      topic: 'Warehouse Layout',
      front: 'What are the two core placement rules for warehouse & storage layouts?',
      back: '1. Order Frequency: place frequently ordered items near the entrance, infrequent items toward the back. 2. Item Correlation: place items frequently ordered together right next to each other to slash picking time and cost.',
    },
    {
      id: 'ch1-fc6',
      chapterId: 'ch1',
      topic: 'Cellular Layout',
      front: 'What is a Cellular Layout and when is it best used?',
      back: 'A hybrid layout that blends process and product layouts by grouping machines into dedicated cells for a specific product family. Best for moderate-to-high volume of similar items.',
    },
    {
      id: 'ch1-fc7',
      chapterId: 'ch1',
      topic: 'Service Layout Matrix',
      front: 'What layout strategy fits High Customer Contact + Low Customization?',
      back: 'Self-Service (e.g., supermarkets, gas stations). The layout must prioritize how easily customers can get the service and customer safety.',
    },
    {
      id: 'ch1-fc8',
      chapterId: 'ch1',
      topic: 'Service Layout Matrix',
      front: 'What layout strategy fits Low Customer Contact + High Customization?',
      back: 'Worker/Equipment Focused (e.g., picture framing, tailoring). Arrange the layout to make work easy for staff and equipment since customers are not watching.',
    },
  ],
  quiz: [
    {
      id: 'ch1-q1',
      chapterId: 'ch1',
      question: 'Which process type is used for a very high volume of non-discrete, highly standardized output with almost no variation?',
      options: ['Job Shop', 'Batch Processing', 'Repetitive Processing', 'Continuous Processing'],
      correctIndex: 3,
      explanation: 'Continuous processing handles very high volumes of non-discrete flow (like petroleum refining, water treatment, or electricity supply) with almost no variation.',
    },
    {
      id: 'ch1-q2',
      chapterId: 'ch1',
      question: 'In a Product Layout, which of the following is considered a key disadvantage?',
      options: [
        'Low equipment utilization rates',
        'Highly susceptible to shutdowns if one station breaks',
        'High in-process inventory costs',
        'Challenging routing and scheduling',
      ],
      correctIndex: 1,
      explanation: 'Product layouts arrange workstations in sequence, so if one station breaks down, the entire line stops.',
    },
    {
      id: 'ch1-q3',
      chapterId: 'ch1',
      question: 'According to the Service Layout Design Matrix, picture framing and tailoring belong to which strategy?',
      options: [
        'Job Shop (High Contact, High Customization)',
        'Worker/Equipment Focused (Low Contact, High Customization)',
        'Self-Service (High Contact, Low Customization)',
        'Separated Operations (Low Contact, Low Customization)',
      ],
      correctIndex: 1,
      explanation: 'Picture framing and tailoring involve low customer contact but high customization, so the layout focuses on worker and equipment convenience.',
    },
    {
      id: 'ch1-q4',
      chapterId: 'ch1',
      question: 'Fast-food restaurants like McDonald\'s or Burger King are examples of what kind of Product Layout speed?',
      options: ['Machine-paced', 'Worker-paced', 'Customer-paced', 'Batch-paced'],
      correctIndex: 1,
      explanation: 'Automatic car washes and auto assembly are machine-paced; McDonald\'s and Burger King are worker-paced; cafeteria lines are customer-paced.',
    },
    {
      id: 'ch1-q5',
      chapterId: 'ch1',
      question: 'Which of the following is NOT listed as a Batch Processing service example in the study guide?',
      options: ['Movie theaters', 'Classroom lectures', 'Airlines', 'Automatic car wash'],
      correctIndex: 3,
      explanation: 'An automatic car wash is a Repetitive service process. Movie theaters, airlines, classroom lectures, plays, concerts, music videos, radio/TV programs, and PA announcements are Batch services.',
    },
  ],
};
