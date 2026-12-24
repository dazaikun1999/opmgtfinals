import type { ChapterData, FormulaItem } from '../types/study';

export const chapter3Formulas: FormulaItem[] = [
  {
    id: 'ch3-f-ef',
    chapterId: 'ch3',
    chapterShortTitle: 'Project Management',
    concept: 'Earliest Finish (Forward Pass)',
    category: 'CPM Scheduling',
    expression: [
      { type: 'text', value: 'EF' },
      { type: 'op', symbol: '=' },
      { type: 'text', value: 'ES' },
      { type: 'op', symbol: '+' },
      { type: 'var', name: 't' },
    ],
    plainText: 'EF = ES + t',
    htmlFormula: 'EF = ES + <i>t</i>',
    variableKey: 'ES = Earliest Start, t = Activity duration',
    quickExample: 'House Building Activity 1: EF = 0 + 3 = 3 months',
    workedRef: 'ch3-house-schedule',
  },
  {
    id: 'ch3-f-es-multi',
    chapterId: 'ch3',
    chapterShortTitle: 'Project Management',
    concept: 'Earliest Start (Multiple Predecessors)',
    category: 'CPM Scheduling',
    expression: [
      { type: 'text', value: 'ES' },
      { type: 'op', symbol: '=' },
      { type: 'text', value: 'max' },
      {
        type: 'paren',
        content: [{ type: 'text', value: 'EF of immediate predecessors' }],
      },
    ],
    plainText: 'ES = max(EF of immediate predecessors)',
    htmlFormula: 'ES = max(EF of immediate predecessors)',
    variableKey: 'Use largest EF of preceding tasks; start nodes have ES = 0',
    quickExample: 'Activity 4 (predecessors 2 EF=5, 3 EF=4): ES = max(5, 4) = 5',
    workedRef: 'ch3-house-schedule',
  },
  {
    id: 'ch3-f-ls',
    chapterId: 'ch3',
    chapterShortTitle: 'Project Management',
    concept: 'Latest Start (Backward Pass)',
    category: 'CPM Scheduling',
    expression: [
      { type: 'text', value: 'LS' },
      { type: 'op', symbol: '=' },
      { type: 'text', value: 'LF' },
      { type: 'op', symbol: '−' },
      { type: 'var', name: 't' },
    ],
    plainText: 'LS = LF − t',
    htmlFormula: 'LS = LF &minus; <i>t</i>',
    variableKey: 'LF = Latest Finish, t = Activity duration',
    quickExample: 'House Building Activity 3: LS = 5 − 1 = 4 months',
    workedRef: 'ch3-house-schedule',
  },
  {
    id: 'ch3-f-lf-multi',
    chapterId: 'ch3',
    chapterShortTitle: 'Project Management',
    concept: 'Latest Finish (Multiple Followers)',
    category: 'CPM Scheduling',
    expression: [
      { type: 'text', value: 'LF' },
      { type: 'op', symbol: '=' },
      { type: 'text', value: 'min' },
      {
        type: 'paren',
        content: [{ type: 'text', value: 'LS of immediate following activities' }],
      },
    ],
    plainText: 'LF = min(LS of immediate following activities)',
    htmlFormula: 'LF = min(LS of immediate following activities)',
    variableKey: 'Use smallest LS of following tasks; end nodes have LF = max EF',
    quickExample: 'Activity 3 (followers 4 LS=5, 5 LS=6): LF = min(5, 6) = 5',
    workedRef: 'ch3-house-schedule',
  },
  {
    id: 'ch3-f-slack',
    chapterId: 'ch3',
    chapterShortTitle: 'Project Management',
    concept: 'Activity Slack',
    category: 'CPM Scheduling',
    expression: [
      { type: 'text', value: 'Slack' },
      { type: 'op', symbol: '=' },
      { type: 'text', value: 'LS' },
      { type: 'op', symbol: '−' },
      { type: 'text', value: 'ES' },
      { type: 'op', symbol: '=' },
      { type: 'text', value: 'LF' },
      { type: 'op', symbol: '−' },
      { type: 'text', value: 'EF' },
    ],
    plainText: 'Slack = LS − ES = LF − EF',
    htmlFormula: 'Slack = LS &minus; ES = LF &minus; EF',
    variableKey: 'Critical path activities always have Slack = 0',
    quickExample: 'Activity 3: Slack = 4 − 3 = 1 month (also 5 − 4 = 1 month)',
    workedRef: 'ch3-house-schedule',
  },
  {
    id: 'ch3-f-path-slack',
    chapterId: 'ch3',
    chapterShortTitle: 'Project Management',
    concept: 'Path Slack',
    category: 'CPM Scheduling',
    expression: [
      { type: 'text', value: 'Path Slack' },
      { type: 'op', symbol: '=' },
      { type: 'text', value: 'Critical Path Length' },
      { type: 'op', symbol: '−' },
      { type: 'text', value: 'Path Length' },
    ],
    plainText: 'Path Slack = Critical Path Length − Path Length',
    htmlFormula: 'Path Slack = Critical Path Length &minus; Path Length',
    variableKey: 'Allowable delay along a non-critical path',
    quickExample: 'Office Relocation Path 1-2-4-5-6: 20 − 18 = 2 weeks',
    workedRef: 'ch3-office-relocation',
  },
  {
    id: 'ch3-f-pert-mean',
    chapterId: 'ch3',
    chapterShortTitle: 'Project Management',
    concept: 'PERT Expected Time (Beta Mean)',
    category: 'Probabilistic PERT',
    expression: [
      { type: 'sub', base: 't', sub: 'e' },
      { type: 'op', symbol: '=' },
      {
        type: 'frac',
        num: [
          { type: 'sub', base: 't', sub: 'o' },
          { type: 'op', symbol: '+' },
          '4',
          { type: 'sub', base: 't', sub: 'm' },
          { type: 'op', symbol: '+' },
          { type: 'sub', base: 't', sub: 'p' },
        ],
        den: ['6'],
      },
      { type: 'op', symbol: '=' },
      {
        type: 'frac',
        num: [
          { type: 'var', name: 'a' },
          { type: 'op', symbol: '+' },
          '4',
          { type: 'var', name: 'm' },
          { type: 'op', symbol: '+' },
          { type: 'var', name: 'b' },
        ],
        den: ['6'],
      },
    ],
    plainText: 't_e = (t_o + 4t_m + t_p) / 6 = (a + 4m + b) / 6',
    htmlFormula:
      '<i>t</i><sub>e</sub> = <span class="frac"><span class="num"><i>t</i><sub>o</sub> + 4<i>t</i><sub>m</sub> + <i>t</i><sub>p</sub></span><span class="den">6</span></span> = <span class="frac"><span class="num"><i>a</i> + 4<i>m</i> + <i>b</i></span><span class="den">6</span></span>',
    variableKey: 'a (t_o) = Optimistic, m (t_m) = Most likely, b (t_p) = Pessimistic',
    quickExample: 'IT Project Activity 1 (a=6, m=8, b=10): (6 + 32 + 10) / 6 = 8 weeks',
    workedRef: 'ch3-it-changeover',
  },
  {
    id: 'ch3-f-variance',
    chapterId: 'ch3',
    chapterShortTitle: 'Project Management',
    concept: 'Activity Variance',
    category: 'Probabilistic PERT',
    expression: [
      { type: 'sup', base: 'σ', sup: '2' },
      { type: 'op', symbol: '=' },
      {
        type: 'frac',
        num: [
          {
            type: 'sup',
            base: {
              type: 'paren',
              content: [
                { type: 'sub', base: 't', sub: 'p' },
                { type: 'op', symbol: '−' },
                { type: 'sub', base: 't', sub: 'o' },
              ],
            },
            sup: '2',
          },
        ],
        den: ['36'],
      },
      { type: 'op', symbol: '=' },
      {
        type: 'sup',
        base: {
          type: 'paren',
          tall: true,
          content: [
            {
              type: 'frac',
              num: [
                { type: 'var', name: 'b' },
                { type: 'op', symbol: '−' },
                { type: 'var', name: 'a' },
              ],
              den: ['6'],
            },
          ],
        },
        sup: '2',
      },
    ],
    plainText: 'σ² = (t_p − t_o)² / 36 = ((b − a) / 6)²',
    htmlFormula:
      '&sigma;<sup>2</sup> = <span class="frac"><span class="num">(<i>t</i><sub>p</sub> &minus; <i>t</i><sub>o</sub>)<sup>2</sup></span><span class="den">36</span></span> = (<span class="frac"><span class="num"><i>b</i> &minus; <i>a</i></span><span class="den">6</span></span>)<sup>2</sup>',
    variableKey: 'Spread/uncertainty of an individual activity',
    quickExample: 'IT Project Activity 1 (a=6, b=10): (4/6)² = 16/36 ≈ 0.44',
    workedRef: 'ch3-it-changeover',
  },
  {
    id: 'ch3-f-project-var',
    chapterId: 'ch3',
    chapterShortTitle: 'Project Management',
    concept: 'Total Project Variance',
    category: 'Probabilistic PERT',
    expression: [
      { type: 'subsup', base: 'σ', sub: 'project', sup: '2' },
      { type: 'op', symbol: '=' },
      {
        type: 'sum',
        content: [{ type: 'subsup', base: 'σ', sub: 'critical path', sup: '2' }],
      },
    ],
    plainText: 'σ²_project = ∑ σ²_critical path',
    htmlFormula:
      '&sigma;<sup>2</sup><sub>project</sub> = &sum; &sigma;<sup>2</sup><sub>critical path</sub>',
    variableKey: 'Sum variances of critical path activities only',
    quickExample: 'IT Changeover Path 2–5–8–11: 1.00 + 0.11 + 1.78 + 4.00 = 6.89',
    workedRef: 'ch3-it-changeover',
  },
  {
    id: 'ch3-f-stddev',
    chapterId: 'ch3',
    chapterShortTitle: 'Project Management',
    concept: 'Project Standard Deviation',
    category: 'Probabilistic PERT',
    expression: [
      { type: 'var', name: 'σ' },
      { type: 'op', symbol: '=' },
      {
        type: 'sqrt',
        content: [{ type: 'subsup', base: 'σ', sub: 'project', sup: '2' }],
      },
    ],
    plainText: 'σ = √(σ²_project)',
    htmlFormula:
      '&sigma; = &radic;<span style="border-top:1.3px solid currentColor;padding:0 3px;">&sigma;<sup>2</sup><sub>project</sub></span>',
    variableKey: 'Square root of total critical path variance',
    quickExample: 'IT Changeover: σ = √6.89 = 2.62 weeks',
    workedRef: 'ch3-it-changeover',
  },
  {
    id: 'ch3-f-zscore',
    chapterId: 'ch3',
    chapterShortTitle: 'Project Management',
    concept: 'Completion Probability (Z-Score)',
    category: 'Probabilistic PERT',
    expression: [
      { type: 'var', name: 'Z' },
      { type: 'op', symbol: '=' },
      {
        type: 'frac',
        num: [
          { type: 'var', name: 'x' },
          { type: 'op', symbol: '−' },
          { type: 'var', name: 'μ' },
        ],
        den: [{ type: 'var', name: 'σ' }],
      },
    ],
    plainText: 'Z = (x − μ) / σ',
    htmlFormula:
      '<i>Z</i> = <span class="frac"><span class="num"><i>x</i> &minus; &mu;</span><span class="den">&sigma;</span></span>',
    variableKey: 'x = Target time, μ = Critical path mean time',
    quickExample: 'IT Changeover ≤ 30 wks: (30 − 25) / 2.62 = 1.91 → 97.19%',
    workedRef: 'ch3-it-changeover',
  },
  {
    id: 'ch3-f-crash-days',
    chapterId: 'ch3',
    chapterShortTitle: 'Project Management',
    concept: 'Available Crash Days',
    category: 'Project Crashing',
    expression: [
      { type: 'text', value: 'Available Crash Days' },
      { type: 'op', symbol: '=' },
      { type: 'text', value: 'Normal Time' },
      { type: 'op', symbol: '−' },
      { type: 'text', value: 'Crash Time' },
    ],
    plainText: 'Available Crash Days = Normal Time − Crash Time',
    htmlFormula: 'Available Crash Days = Normal Time &minus; Crash Time',
    variableKey: 'Max periods an activity can be shortened',
    quickExample: 'Activity d: Normal 4 − Crash 1 = 3 available crash days',
    workedRef: 'ch3-crashing-example',
  },
];

export const chapter3: ChapterData = {
  id: 'ch3',
  number: 3,
  tabLabel: 'Project Management',
  title: 'Project Management',
  subtitle: 'The Complete Study Guide',
  summaryIntro:
    'Plan, schedule, and control unique, time-limited operations using WBS, Gantt/Kanban, PERT/CPM critical path analysis, probabilistic Z-scores, and project crashing.',
  theme: {
    id: 'ch3',
    cardBg: '#DDD4FC',
    softBg: '#F0ECFE',
    darkBg: '#28233D',
    accentTextLight: '#493787',
    accentTextDark: '#D7CEFC',
    borderLight: 'rgba(73, 55, 135, 0.16)',
    borderDark: 'rgba(221, 212, 252, 0.24)',
    pillActiveLight: '#CBC0FA',
    pillActiveDark: '#3B325C',
  },
  sections: [
    {
      id: 'ch3-intro',
      title: 'Introduction: What Is Project Management?',
      blocks: [
        {
          type: 'paragraph',
          text: "Think about the difference between **making burgers every day at a restaurant** versus **building a brand-new restaurant from scratch**. Making burgers is a routine job you repeat forever. Building the restaurant has a clear goal, a fixed budget, a team of specialists, and an opening-day deadline—once it's built, that job is over.",
        },
        {
          type: 'definition',
          term: 'A Project',
          text: 'is a **unique, one-time operation designed to accomplish a specific set of objectives in a limited time frame.**',
        },
        {
          type: 'paragraph',
          lead: 'Why is Project Management important?',
          text: 'Companies use project management when they have special needs or face pressure to create new or improved products and services. Unlike everyday operations, project management has a **limited time frame**, a **narrow focus with specific objectives**, and is **less bureaucratic**.',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            { lead: '3 Key Metrics:', text: '**Time, Cost,** and **Performance** objectives.' },
            {
              lead: '5 Key Success Factors:',
              text: 'Top-down commitment, a capable project manager, enough time to plan, careful tracking and control, and good communications.',
            },
          ],
        },
        {
          type: 'example',
          text: '**Building a house, launching a new mobile app,** or **moving a company into a new office** are all projects because they happen once, follow specific deadlines, and end when the goal is achieved.',
        },
      ],
    },
    {
      id: 'ch3-sec1',
      numberLabel: 'Section 1',
      title: 'Project Characteristics, Nonprojects & Organizational Setup',
      blocks: [
        {
          type: 'subheading',
          text: '1. Six Core Characteristics of a Project',
        },
        {
          type: 'list',
          style: 'numbered',
          items: [
            {
              lead: 'Importance:',
              text: 'Must be important enough to senior management to justify creating a special unit outside the routine company structure—otherwise, it is doomed to fail.',
            },
            {
              lead: 'Performance:',
              text: 'A one-time activity with well-defined end results, broken into subtasks that need careful coordination of timing, sequence (precedence), cost, and quality.',
            },
            {
              lead: 'Life Cycle with a Finite Due Date:',
              text: 'Like living things, projects start small, grow, peak, decline, and must end on a due date *(and also like living things, projects often resist ending!)*.',
            },
            {
              lead: 'Interdependencies:',
              text: "Projects interact with other simultaneous projects (competing for scarce resources) AND always interact with the parent company's everyday ongoing operations.",
            },
            {
              lead: 'Uniqueness:',
              text: 'No two projects are exactly alike (even though **construction projects** are usually more routine than **R&D projects**, both still have unique elements).',
            },
            {
              lead: 'Resources:',
              text: 'Strictly limited budgets for both people (personnel) and materials/money.',
            },
          ],
        },
        {
          type: 'subheading',
          text: '2. Project vs. Nonproject vs. Quasi-Project',
        },
        {
          type: 'table',
          table: {
            id: 'ch3-project-types',
            title: 'True Project vs. Nonproject vs. Quasi-Project',
            headers: ['Category', 'Definition', 'Examples from the Files'],
            rows: [
              [
                'True Project',
                'Unique, one-time effort with clear goals, budget, and finite deadline.',
                'Designing and building a house, upgrading an IT system, planning a large banquet.',
              ],
              [
                'Nonproject',
                'Routine tasks performed over and over again—not defined by uniqueness.',
                'Manufacturing standard products, weekly employment reports, preparing school lunches, mail delivery, Flight Delta-1288 (Dallas to Dulles), checking email.',
              ],
              [
                'Quasi-Project',
                'An imprecise project with conflicts between timeframes, goals, budgets, and deadlines.',
                'Arranging a birthday party, fixing an office printer, collecting donations for flood victims.',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: '3. Administrative Issues, Key Decisions & the Project Manager',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            {
              lead: 'Executive Responsibilities:',
              text: 'Choosing which projects to run, selecting a project manager, and picking the organizational structure.',
            },
            {
              lead: '3 Organizational Alternatives:',
              text: '(1) Manage within a regular functional unit, (2) Assign a coordinator, or (3) Use a **matrix organization** with a dedicated project leader.',
            },
            {
              lead: 'Key Decisions:',
              text: 'Deciding which projects to implement, selecting the project manager and team, planning/designing the project, managing/controlling resources, and deciding if and when a project should be terminated.',
            },
            {
              lead: "Project Manager's 6 Responsibilities:",
              text: '**Work, Human Resources, Communications, Quality, Time,** and **Costs.**',
            },
          ],
        },
        {
          type: 'example',
          text: 'In a **matrix organization**, a company launching a new smartphone pulls an engineer, a marketer, and a finance analyst from their regular departments to report to a single **Project Manager** until launch day.',
        },
      ],
    },
    {
      id: 'ch3-sec2',
      numberLabel: 'Section 2',
      title: 'The Project Life Cycle',
      blocks: [
        {
          type: 'paragraph',
          text: 'Projects vary in size and length, but they all follow a life cycle. Depending on the textbook model, this is described as either **5 Phases** or a **4-Stage Effort Curve**:',
        },
        {
          type: 'subheading',
          text: '1. The 5 Phases of the Project Life Cycle',
        },
        {
          type: 'list',
          style: 'numbered',
          items: [
            {
              lead: 'Initiating:',
              text: 'Outlines expected costs, benefits, and risks; defines major project goals; chooses the project manager.',
            },
            {
              lead: 'Planning:',
              text: 'Details deliverables, scope, budget, schedule and milestones, performance objectives, required resources, quality plan, and risk plan. Selects the project team. *(These documents guide execution and monitoring.)*',
            },
            {
              lead: 'Executing:',
              text: 'Carries out the actual work—completing activities, using resources, and hitting milestones. Covers the **PMI (Project Management Institute) 9 Management Areas:** integration, scope, human resources, communications, time, risk, quality, cost, and procurement.',
            },
            {
              lead: 'Monitoring and Controlling:',
              text: 'Happens *at the same time as execution*. Compares actual progress against planned progress, takes corrective action when needed, and verifies it worked.',
            },
            {
              lead: 'Closing:',
              text: 'Ends the project—hands off deliverables, gets customer acceptance, documents **lessons learned**, and releases resources.',
            },
          ],
        },
        {
          type: 'subheading',
          text: '2. The 4-Stage Effort Curve (Definition → Planning → Execution → Delivery)',
        },
        {
          type: 'paragraph',
          text: 'Effort starts low, peaks heavily during **Execution**, and drops during **Delivery**:',
        },
        {
          type: 'table',
          table: {
            id: 'ch3-effort-curve',
            title: '4-Stage Effort Curve',
            headers: ['Stage', 'Key Activities Done in This Stage'],
            rows: [
              ['1. Definition', '1. Goals, 2. Specifications, 3. Feasibility, 4. Tasks, 5. Responsibilities, 6. Teams'],
              ['2. Planning', '1. Schedules, 2. Budgets, 3. Resources, 4. Risks, 5. Staffing'],
              ['3. Execution', '1. Status reports, 2. Changes, 3. Quality'],
              ['4. Delivery', '1. Train customer, 2. Transfer documents, 3. Release resources, 4. Reassign staff, 5. Lessons learned'],
            ],
          },
        },
        {
          type: 'example',
          label: 'Example (Mobile App Project)',
          text: "In *Initiating/Definition*, you decide the app's goals and pick a project manager; in *Planning*, you set the budget and schedule; in *Executing*, programmers write code while *Monitoring* checks for delays; in *Closing/Delivery*, you launch the app, train the client, and document lessons learned.",
        },
      ],
    },
    {
      id: 'ch3-sec3',
      numberLabel: 'Section 3',
      title: 'Basic Project Management Tools (WBS, Gantt, Kanban & Calendars)',
      blocks: [
        {
          type: 'paragraph',
          text: 'The four basic tools of project management are **Work Breakdown Structures (WBS)**, **Gantt Charts**, **Network Diagrams**, and **Risk Management**.',
        },
        {
          type: 'subheading',
          text: '1. Work Breakdown Structure (WBS)',
        },
        {
          type: 'definition',
          term: 'A WBS',
          text: 'breaks a large project down into smaller, well-defined components (Levels 1, 2, 3, 4) to aid cost estimation, task scheduling, and resource allocation.',
        },
        {
          type: 'paragraph',
          lead: '5 Steps to Create a WBS (e.g., for a mobile app):',
          text: '',
        },
        {
          type: 'list',
          style: 'numbered',
          items: [
            { lead: 'Identify project deliverables', text: '(clarify scope and tangible outcomes).' },
            { lead: 'Break down deliverables into work packages', text: '(manageable components).' },
            { lead: 'Define task relationships', text: '(which tasks depend on earlier ones finishing).' },
            { lead: 'Assign resources and durations', text: '(people, tools, and time estimates).' },
            { lead: 'Review and refine', text: '(update as the project evolves).' },
          ],
        },
        {
          type: 'example',
          label: 'Example (Banquet WBS from Slides)',
          text: 'Hierarchical breakdown across Levels 1–3:',
          items: [
            { lead: 'Level 1:', text: '`1.0 Banquet`' },
            {
              lead: 'Level 2:',
              text: '`1.1 Planning & Supervision, 1.2 Dinner, 1.3 Room & Equipment, 1.4 Guests, 1.5 Staff, 1.6 Speakers`',
            },
            {
              lead: 'Level 3 (under Dinner):',
              text: 'Menu, Shopping List, Shopping, Cooking, Serving. *(Under Guests: Guest List, RSVPs, Name Tags, Special Needs.)*',
            },
          ],
        },
        {
          type: 'subheading',
          text: '2. Visual Planning Tools: Gantt Chart vs. Kanban vs. Calendars',
        },
        {
          type: 'table',
          table: {
            id: 'ch3-visual-tools',
            title: 'Gantt Chart vs. Kanban Board vs. Calendars',
            headers: ['Tool', 'What It Is & How It Works', 'Best Used For', 'Examples from the Files'],
            rows: [
              [
                'Gantt Chart',
                'A bar chart showing task timelines, start/end dates, task status, and dependencies. Popular for simple projects or initial planning of complex ones. Closely linked to PERT and shows slack.',
                'Fixed schedules where you want a clean visual timeline of tasks and overlaps.',
                'Office Move: Locate facilities (Mar–Jun), Interview staff (Mar–Apr), Hire/train (May–Aug), Order furniture (Jul–Sep), Remodel/phones (Jul–Nov), Move in (Dec).',
              ],
              [
                'Kanban Board',
                'Visual board displaying tasks as cards organized into columns by status (e.g., To Do, Doing, Done).',
                'Agile environments, continuous delivery, dynamic priorities, and evolving requirements.',
                'Software/IT/Marketing; Manufacturing & Supply Chain (JIT production, inventory, logistics); Healthcare (patient workflows, appointments, lab tests, records).',
              ],
              [
                'Calendars',
                'Calendar-based schedule tracking deadlines, milestones, and when phases start/end.',
                'Projects with fixed timeframes, dates, and resource shifts.',
                'Product launch dates, work shifts/rotations, weekly meetings, organizing training sessions.',
              ],
            ],
          },
        },
      ],
    },
    {
      id: 'ch3-sec4',
      numberLabel: 'Section 4',
      title: 'PERT, CPM & Network Diagrams',
      blocks: [
        {
          type: 'definition',
          term: 'PERT',
          text: '*(Program Evaluation and Review Technique)* and **CPM** *(Critical Path Method)* are the most widely used tools for large-scale projects. Though invented separately, they now work practically the same way and give managers **4 key insights**:',
          items: [
            { text: 'A **graphical display** of project activities.' },
            { text: 'An estimate of **how long the project will take**.' },
            { text: 'Which activities are **most critical** to finishing on time.' },
            { text: 'How long any activity can be delayed (**slack**) without delaying the project.' },
          ],
        },
        {
          type: 'subheading',
          text: '1. Network Diagram Conventions: AOA vs. AON',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            { lead: 'Activities:', text: 'Steps in the project that consume **resources and/or time**.' },
            { lead: 'Events:', text: 'Starting and finishing points in time (consume **neither resources nor time**).' },
          ],
        },
        {
          type: 'table',
          table: {
            id: 'ch3-aoa-aon',
            title: 'Network Diagram Conventions: AOA vs. AON',
            headers: ['Convention', 'Full Name', 'What Arrows Represent', 'What Nodes (Circles) Represent'],
            rows: [
              [
                'AOA',
                'Activity-on-Arrow',
                'Activities (e.g., "Locate facilities", "Remodel")',
                'Events (start/finish points numbered 1, 2, 3...)',
              ],
              [
                'AON',
                'Activity-on-Node',
                'Sequential precedence relationships (arrows just show order)',
                'Activities (each circle/box is an actual task)',
              ],
            ],
          },
        },
        {
          type: 'subheading',
          text: '2. Core Network Terms',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            { lead: 'Path:', text: 'A sequence of activities leading from the starting node to the finishing node.' },
            {
              lead: 'Critical Path:',
              text: 'The **longest path** through the network; it determines the **minimum (expected) project completion time**.',
            },
            { lead: 'Critical Activities:', text: 'Activities sitting on the critical path.' },
            {
              lead: 'Slack:',
              text: 'Allowable slippage (delay) for a path or activity without delaying the whole project. **Critical path items always have zero slack!**',
            },
          ],
        },
        {
          type: 'example',
          label: 'Example (House Building AON Project — Months)',
          text: 'Activities: 1 = Design/finance (3 mo), 2 = Lay foundation (2 mo), 3 = Order materials (1 mo), 4 = Build house (3 mo), 5 = Select paint (1 mo), 6 = Select carpet (1 mo), 7 = Finish work (1 mo).',
          items: [
            { lead: 'Path A (1–2–4–7):', text: '3 + 2 + 3 + 1 = **9 months → Critical Path (Longest!)**' },
            { lead: 'Path B (1–2–5–6–7):', text: '3 + 2 + 1 + 1 + 1 = **8 months** (Slack = 9 − 8 = 1 month)' },
            { lead: 'Path C (1–3–4–7):', text: '3 + 1 + 3 + 1 = **8 months** (Slack = 9 − 8 = 1 month)' },
            { lead: 'Path D (1–3–5–6–7):', text: '3 + 1 + 1 + 1 + 1 = **7 months** (Slack = 9 − 7 = 2 months)' },
          ],
        },
      ],
    },
    {
      id: 'ch3-sec5',
      numberLabel: 'Section 5',
      title: 'Activity Scheduling (Forward Pass, Backward Pass & Slack)',
      blocks: [
        {
          type: 'paragraph',
          text: 'To find the exact start/finish window and slack for every task, we calculate **4 numbers** for each activity (with duration **t**):',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            { lead: 'ES (Earliest Start):', text: 'Earliest time an activity can start.' },
            { lead: 'EF (Earliest Finish):', text: 'Earliest time an activity can finish.' },
            { lead: 'LS (Latest Start):', text: 'Latest time an activity can start without delaying the critical path.' },
            { lead: 'LF (Latest Finish):', text: 'Latest time an activity can finish without delaying the critical path.' },
          ],
        },
        {
          type: 'subheading',
          text: '1. Step 1: Forward Pass (Left → Right) — Find ES and EF',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            { text: 'Start at the left side: beginning activities have **ES = 0**.' },
            { text: 'Calculate Earliest Finish:' },
          ],
        },
        {
          type: 'formulaBlock',
          title: 'Earliest Finish',
          expression: [
            { type: 'text', value: 'EF' },
            { type: 'op', symbol: '=' },
            { type: 'text', value: 'ES' },
            { type: 'op', symbol: '+' },
            { type: 'var', name: 't' },
          ],
          plainText: 'EF = ES + t',
        },
        {
          type: 'paragraph',
          text: 'For the next activity, **ES = EF** of its preceding activity. If an activity has **multiple immediate predecessors**, take the **largest (maximum) EF**:',
        },
        {
          type: 'formulaBlock',
          title: 'Earliest Start (Multiple Predecessors)',
          expression: [
            { type: 'text', value: 'ES' },
            { type: 'op', symbol: '=' },
            { type: 'text', value: 'max' },
            { type: 'paren', content: [{ type: 'text', value: 'EF of immediate predecessors' }] },
          ],
          plainText: 'ES = max(EF of immediate predecessors)',
        },
        {
          type: 'subheading',
          text: '2. Step 2: Backward Pass (Right ← Left) — Find LF and LS',
        },
        {
          type: 'list',
          style: 'bullet',
          items: [
            { text: 'Start at the right side: set **LF** for ending activities equal to the **largest EF** (the project completion time).' },
            { text: 'Calculate Latest Start:' },
          ],
        },
        {
          type: 'formulaBlock',
          title: 'Latest Start',
          expression: [
            { type: 'text', value: 'LS' },
            { type: 'op', symbol: '=' },
            { type: 'text', value: 'LF' },
            { type: 'op', symbol: '−' },
            { type: 'var', name: 't' },
          ],
          plainText: 'LS = LF − t',
        },
        {
          type: 'paragraph',
          text: 'For a preceding activity, **LF = LS** of its following activity. If an activity has **multiple immediate following activities**, take the **smallest (minimum) LS**:',
        },
        {
          type: 'formulaBlock',
          title: 'Latest Finish (Multiple Followers)',
          expression: [
            { type: 'text', value: 'LF' },
            { type: 'op', symbol: '=' },
            { type: 'text', value: 'min' },
            { type: 'paren', content: [{ type: 'text', value: 'LS of immediate following activities' }] },
          ],
          plainText: 'LF = min(LS of immediate following activities)',
        },
        {
          type: 'subheading',
          text: '3. Step 3: Calculate Slack',
        },
        {
          type: 'formulaBlock',
          title: 'Activity Slack',
          expression: [
            { type: 'text', value: 'Slack' },
            { type: 'op', symbol: '=' },
            { type: 'text', value: 'LS' },
            { type: 'op', symbol: '−' },
            { type: 'text', value: 'ES' },
            { type: 'op', symbol: '=' },
            { type: 'text', value: 'LF' },
            { type: 'op', symbol: '−' },
            { type: 'text', value: 'EF' },
          ],
          plainText: 'Slack = LS − ES = LF − EF',
        },
        {
          type: 'workedExample',
          example: {
            id: 'ch3-house-schedule',
            title: 'Worked Example 1: House Building Schedule & Slack Table',
            setup: 'Using the House Building project above (Total duration = **9 months**):',
            table: {
              id: 'ch3-house-table',
              title: 'House Building Schedule & Slack Table (7 Activities)',
              headers: ['Activity', 'Duration (t)', 'Predecessors', 'ES', 'EF', 'LS', 'LF', 'Slack', 'Critical?'],
              rows: [
                ['1. Design & Finance', '3', '—', '0', '3', '0', '3', '0', { text: 'Yes', highlight: 'positive' }],
                ['2. Lay Foundation', '2', '1', '3', '5', '3', '5', '0', { text: 'Yes', highlight: 'positive' }],
                ['3. Order Materials', '1', '1', '3', '4', '4', '5', '1', 'No'],
                ['4. Build House', '3', '2, 3', '5', '8', '5', '8', '0', { text: 'Yes', highlight: 'positive' }],
                ['5. Select Paint', '1', '2, 3', '5', '6', '6', '7', '1', 'No'],
                ['6. Select Carpet', '1', '5', '6', '7', '7', '8', '1', 'No'],
                ['7. Finish Work', '1', '4, 6', '8', '9', '8', '9', '0', { text: 'Yes', highlight: 'positive' }],
              ],
            },
            steps: [
              {
                label: 'Slide Question Answered — "Why is Activity 3\'s LF equal to 5?"',
                explanation:
                  'Activity 3 is immediately followed by **Activity 4** (LS = 5) and **Activity 5** (LS = 6). During the Backward Pass, we pick the **minimum LS** of following activities: **min(5, 6) = 5!** And its slack is:',
                formula: [
                  { type: 'sub', base: 'Slack', sub: '3' },
                  { type: 'op', symbol: '=' },
                  { type: 'sub', base: 'LS', sub: '3' },
                  { type: 'op', symbol: '−' },
                  { type: 'sub', base: 'ES', sub: '3' },
                  { type: 'op', symbol: '=' },
                  '4',
                  { type: 'op', symbol: '−' },
                  '3',
                  { type: 'op', symbol: '=' },
                  { type: 'text', value: '1 month', bold: true },
                ],
              },
            ],
          },
        },
        {
          type: 'workedExample',
          example: {
            id: 'ch3-office-relocation',
            title: 'Worked Example 2: Deterministic Office Relocation (AOA)',
            setup:
              '**Deterministic estimates** are time estimates that are fairly certain. In the Office Relocation project (with fixed week estimates: 1→2 Locate facilities = 8 wks, 2→4 Order furniture = 6 wks, 4→5 Furniture setup = 3 wks, 2→5 Remodel = 11 wks, 1→3 Interview = 4 wks, 3→5 Hire/train = 9 wks, 5→6 Move in = 1 wk):',
            table: {
              id: 'ch3-office-table',
              title: 'Office Relocation AOA Paths Table',
              headers: ['Path', 'Calculation (Weeks)', 'Total Length', 'Path Slack'],
              rows: [
                ['1–2–4–5–6 (labeled 1–2–3–4–5–6 on slide)', '8 + 6 + 3 + 1', '18 weeks', '20 − 18 = 2 weeks'],
                ['1–2–5–6', '8 + 11 + 1', { text: '20 weeks', highlight: 'positive' }, { text: '0 weeks (Critical Path!)', highlight: 'positive' }],
                ['1–3–5–6', '4 + 9 + 1', '14 weeks', '20 − 14 = 6 weeks'],
              ],
            },
          },
        },
      ],
    },
    {
      id: 'ch3-sec6',
      numberLabel: 'Section 6',
      title: 'Probabilistic Time Estimates (PERT / Beta Distribution & Z-Scores)',
      blocks: [
        {
          type: 'paragraph',
          text: 'In real life, task times often vary (**probabilistic estimates**). PERT handles uncertainty using the **Beta distribution** and **3 time estimates** for each activity:',
        },
        {
          type: 'list',
          style: 'numbered',
          items: [
            { lead: 'Optimistic time (t_o or a):', text: 'Time required under optimal (best-case) conditions.' },
            { lead: 'Most likely time (t_m or m):', text: 'Most probable length of time required.' },
            { lead: 'Pessimistic time (t_p or b):', text: 'Time required under worst-case conditions.' },
          ],
        },
        {
          type: 'subheading',
          text: '1. Expected Time & Activity Variance',
        },
        {
          type: 'formulaBlock',
          title: 'Mean (Expected Time)',
          expression: [
            { type: 'sub', base: 't', sub: 'e' },
            { type: 'op', symbol: '=' },
            {
              type: 'frac',
              num: [
                { type: 'sub', base: 't', sub: 'o' },
                { type: 'op', symbol: '+' },
                '4',
                { type: 'sub', base: 't', sub: 'm' },
                { type: 'op', symbol: '+' },
                { type: 'sub', base: 't', sub: 'p' },
              ],
              den: ['6'],
            },
            { type: 'op', symbol: '=' },
            {
              type: 'frac',
              num: [
                { type: 'var', name: 'a' },
                { type: 'op', symbol: '+' },
                '4',
                { type: 'var', name: 'm' },
                { type: 'op', symbol: '+' },
                { type: 'var', name: 'b' },
              ],
              den: ['6'],
            },
          ],
          plainText: 't_e = (t_o + 4t_m + t_p) / 6 = (a + 4m + b) / 6',
        },
        {
          type: 'formulaBlock',
          title: 'Activity Variance',
          expression: [
            { type: 'sup', base: 'σ', sup: '2' },
            { type: 'op', symbol: '=' },
            {
              type: 'frac',
              num: [
                {
                  type: 'sup',
                  base: {
                    type: 'paren',
                    content: [
                      { type: 'sub', base: 't', sub: 'p' },
                      { type: 'op', symbol: '−' },
                      { type: 'sub', base: 't', sub: 'o' },
                    ],
                  },
                  sup: '2',
                },
              ],
              den: ['36'],
            },
            { type: 'op', symbol: '=' },
            {
              type: 'sup',
              base: {
                type: 'paren',
                tall: true,
                content: [
                  {
                    type: 'frac',
                    num: [
                      { type: 'var', name: 'b' },
                      { type: 'op', symbol: '−' },
                      { type: 'var', name: 'a' },
                    ],
                    den: ['6'],
                  },
                ],
              },
              sup: '2',
            },
          ],
          plainText: 'σ² = (t_p − t_o)² / 36 = ((b − a) / 6)²',
        },
        {
          type: 'subheading',
          text: '2. Project Variance & Completion Probability (Z-Score)',
        },
        {
          type: 'paragraph',
          lead: 'Key Rule:',
          text: 'To get **Total Project Variance**, add the variances of **only the activities on the critical path**:',
        },
        {
          type: 'formulaBlock',
          title: 'Total Project Variance',
          expression: [
            { type: 'subsup', base: 'σ', sub: 'project', sup: '2' },
            { type: 'op', symbol: '=' },
            { type: 'sum', content: [{ type: 'subsup', base: 'σ', sub: 'critical path', sup: '2' }] },
          ],
          plainText: 'σ²_project = ∑ σ²_critical path',
        },
        {
          type: 'formulaBlock',
          title: 'Project Standard Deviation',
          label: 'Take the square root of project variance',
          expression: [
            { type: 'var', name: 'σ' },
            { type: 'op', symbol: '=' },
            { type: 'sqrt', content: [{ type: 'subsup', base: 'σ', sub: 'project', sup: '2' }] },
          ],
          plainText: 'σ = √(σ²_project)',
        },
        {
          type: 'formulaBlock',
          title: 'Z-Score Formula',
          label: 'Find the probability of finishing within a target time x, where μ is the critical path mean time',
          expression: [
            { type: 'var', name: 'Z' },
            { type: 'op', symbol: '=' },
            {
              type: 'frac',
              num: [{ type: 'var', name: 'x' }, { type: 'op', symbol: '−' }, { type: 'var', name: 'μ' }],
              den: [{ type: 'var', name: 'σ' }],
            },
          ],
          plainText: 'Z = (x − μ) / σ',
        },
        {
          type: 'workedExample',
          example: {
            id: 'ch3-it-changeover',
            title: 'Worked Example: IT System Changeover Project (11 Activities)',
            setup: 'Suppose an IT project has 11 activities with optimistic **(a)**, most likely **(m)**, and pessimistic **(b)** week estimates.',
            steps: [
              {
                label: 'Step 1: Compute Expected Time (t) and Variance for each activity — Activity 1 (a = 6, m = 8, b = 10)',
                formula: [
                  { type: 'var', name: 't' },
                  { type: 'op', symbol: '=' },
                  { type: 'frac', num: ['6', { type: 'op', symbol: '+' }, '4(8)', { type: 'op', symbol: '+' }, '10'], den: ['6'] },
                  { type: 'op', symbol: '=' },
                  { type: 'frac', num: ['48'], den: ['6'] },
                  { type: 'op', symbol: '=' },
                  { type: 'text', value: '8 weeks', bold: true },
                ],
              },
              {
                label: 'Activity 1 Variance',
                formula: [
                  { type: 'sup', base: 'σ', sup: '2' },
                  { type: 'op', symbol: '=' },
                  {
                    type: 'sup',
                    base: { type: 'paren', tall: true, content: [{ type: 'frac', num: ['10', { type: 'op', symbol: '−' }, '6'], den: ['6'] }] },
                    sup: '2',
                  },
                  { type: 'op', symbol: '=' },
                  {
                    type: 'sup',
                    base: { type: 'paren', tall: true, content: [{ type: 'frac', num: ['4'], den: ['6'] }] },
                    sup: '2',
                  },
                  { type: 'op', symbol: '=' },
                  { type: 'frac', num: ['16'], den: ['36'] },
                  { type: 'op', symbol: '≈' },
                  { type: 'text', value: '0.44', bold: true },
                ],
              },
              {
                label: 'Step 2: Total Project Variance & Standard Deviation (Critical Path 2–5–8–11)',
                formula: [
                  { type: 'sup', base: 'σ', sup: '2' },
                  { type: 'op', symbol: '=' },
                  '1.00',
                  { type: 'op', symbol: '+' },
                  '0.11',
                  { type: 'op', symbol: '+' },
                  '1.78',
                  { type: 'op', symbol: '+' },
                  '4.00',
                  { type: 'op', symbol: '=' },
                  { type: 'text', value: '6.89', bold: true },
                  { type: 'arrow' },
                  { type: 'var', name: 'σ' },
                  { type: 'op', symbol: '=' },
                  { type: 'sqrt', content: ['6.89'] },
                  { type: 'op', symbol: '=' },
                  { type: 'text', value: '2.62 weeks', bold: true },
                ],
              },
              {
                label: 'Step 3 — Question A: What is the probability the project finishes within 30 weeks?',
                formula: [
                  { type: 'var', name: 'Z' },
                  { type: 'op', symbol: '=' },
                  { type: 'frac', num: ['30', { type: 'op', symbol: '−' }, '25'], den: ['2.62'] },
                  { type: 'op', symbol: '=' },
                  '1.91',
                  { type: 'arrow' },
                  { type: 'text', value: 'P(x ≤ 30) = 0.9719', bold: true },
                ],
                explanation: 'From the Z-table, **97.19 percent** chance of finishing within 30 weeks!',
              },
              {
                label: 'Step 3 — Question B: What is the probability the project finishes within 22 weeks?',
                formula: [
                  { type: 'var', name: 'Z' },
                  { type: 'op', symbol: '=' },
                  { type: 'frac', num: ['22', { type: 'op', symbol: '−' }, '25'], den: ['2.62'] },
                  { type: 'op', symbol: '=' },
                  '−1.14',
                  { type: 'arrow' },
                  { type: 'text', value: 'P(x ≤ 22) = 0.1271', bold: true },
                ],
                explanation: 'Only a **12.71 percent** chance of finishing within 22 weeks!',
              },
            ],
            table: {
              id: 'ch3-it-critical-table',
              title: 'IT System Changeover — Critical Path 2–5–8–11 Table',
              headers: ['Critical Activity', 'Expected Time (t)', 'Variance'],
              rows: [
                ['2. System development (a=3, m=6, b=9)', '6 weeks', '1.00'],
                ['5. Manual testing (a=2, m=3, b=4)', '3 weeks', '0.11'],
                ['8. System training (a=3, m=7, b=11)', '7 weeks', '1.78'],
                ['11. System changeover (a=1, m=10, b=13)', '9 weeks', '4.00'],
                ['Total (Critical Path 2–5–8–11)', { text: 'μ = 25 weeks', highlight: 'positive' }, { text: '6.89', highlight: 'positive' }],
              ],
            },
          },
        },
      ],
    },
    {
      id: 'ch3-sec7',
      numberLabel: 'Section 7',
      title: 'Time-Cost Trade-Offs (Project Crashing)',
      blocks: [
        {
          type: 'definition',
          term: 'Crashing',
          text: "means **shortening an activity's duration** by spending extra money (e.g., overtime or extra crew). Why do it? Because running a project costs money every day (indirect/overhead costs), so spending a little to speed up a slow critical task can lower the **Total Project Cost**—up to an optimum point!",
        },
        {
          type: 'formulaBlock',
          title: 'Available Crash Days',
          expression: [
            { type: 'text', value: 'Available Crash Days' },
            { type: 'op', symbol: '=' },
            { type: 'text', value: 'Normal Time' },
            { type: 'op', symbol: '−' },
            { type: 'text', value: 'Crash Time' },
          ],
          plainText: 'Available Crash Days = Normal Time − Crash Time',
        },
        {
          type: 'subheading',
          text: '5-Step Procedure for Crashing',
        },
        {
          type: 'list',
          style: 'numbered',
          items: [
            { text: 'Crash the project **one period (day/week) at a time**.' },
            { text: 'Crash **only an activity on the critical path**.' },
            { text: 'Pick the **least expensive** activity on the critical path.' },
            { text: 'After each crash, **recheck the critical path(s)** and all other paths.' },
            {
              lead: 'Multiple critical paths:',
              text: 'If two or more paths tie as critical, you must shorten *all of them*—choose either a single shared activity on all critical paths, or the **lowest-cost sum** of one activity from each critical path. *(Stop when crashing costs more per day than the daily project cost, or no crash days remain.)*',
            },
          ],
        },
        {
          type: 'workedExample',
          example: {
            id: 'ch3-crashing-example',
            title: 'Worked Example: Crashing a 6-Activity Project',
            setup:
              'Suppose indirect project costs are **$1,000 per day**. Initial path lengths: `a-b-f` = **18 days**, and `c-d-e-f` = **20 days (Critical Path)**.',
            table: {
              id: 'ch3-crashing-activities',
              title: '6-Activity Crashing Data Table',
              headers: ['Activity', 'Normal Time', 'Crash Time', 'Available Crash Days', 'Crash Cost / Day'],
              rows: [
                ['a', '6', '6', '0', '—'],
                ['b', '10', '8', '2', '$500'],
                ['c', '5', '4', '1', '$300'],
                ['d', '4', '1', '3', '$700'],
                ['e', '9', '7', '2', '$600'],
                ['f', '2', '1', '1', '$800'],
              ],
            },
            steps: [
              {
                label: '1. Crash 1 (20 → 19 days)',
                explanation:
                  'On critical path `c-d-e-f`, the cheapest option is **c** ($300/day, cheaper than $1,000/day project cost). Crash **c** by 1 day for **$300**. *(c now has 0 days left.)* Paths: `a-b-f` = 18, `c-d-e-f` = 19.',
              },
              {
                label: '2. Crash 2 (19 → 18 days)',
                explanation:
                  'Next cheapest on `c-d-e-f` is **e** ($600/day). Crash **e** by 1 day for **$600**. Now **BOTH** paths (`a-b-f` and `c-d-e-f`) are **18 days**—both are critical!',
              },
              {
                label: '3. Crash 3 (18 → 17 days)',
                explanation:
                  'We must shorten *both* critical paths: Option A: Crash shared activity **f** (on both paths) = **$800/day**. Option B: Crash **b** ($500) + **e** ($600) = **$1,100/day**. Choose **f** ($800 < $1,100, and $800 < $1,000 daily project cost). Both paths drop to **17 days** *(f now has 0 days left)*.',
              },
              {
                label: '4. Stop Check',
                explanation:
                  'Remaining cheapest way to cut both paths is **b + e = $500 + $600 = $1,100/day**, which **exceeds the $1,000/day project cost**. No further crashing is feasible!',
              },
            ],
            decision: {
              answer: 'Summary: 0 (Start) → 1 (c, $300) → 2 (e, $600) → 3 Optimum Stop (f, $800).',
              why: 'Paths `a-b-f` and `c-d-e-f` go from `(18, 20)` → `(18, 19)` → `(18, 18)` → **`(17, 17)`**. Total crash cost added = `$300 + $600 + $800 = $1,700` to save 3 days of `$1,000/day` indirect cost.',
            },
          },
        },
        {
          type: 'table',
          table: {
            id: 'ch3-crashing-summary',
            title: 'Crashing Summary Table (Steps 0 → 3)',
            headers: ['Step (n days crashed)', '0 (Start)', '1', '2', '3 (Optimum Stop)'],
            rows: [
              ['Path a–b–f', '18', '18', '18', '17'],
              ['Path c–d–e–f', '20', '19', '18', '17'],
              ['Activity Crashed', '—', 'c', 'e', 'f'],
              ['Crash Cost Added', '—', '$300', '$600', '$800'],
            ],
          },
        },
      ],
    },
    {
      id: 'ch3-sec8',
      numberLabel: 'Section 8',
      title: 'Advantages/Limitations of PERT & Risk Management',
      blocks: [
        {
          type: 'subheading',
          text: '1. Pros & Cons of PERT',
        },
        {
          type: 'table',
          table: {
            id: 'ch3-pert-pros-cons',
            title: 'PERT Advantages vs. Limitations',
            headers: ['Advantages of PERT', 'Limitations of PERT'],
            rows: [
              ['Forces managers to organize carefully', 'Important activities may accidentally be omitted'],
              ['Provides a clear graphic display of activities', 'Precedence relationships may not be correct'],
              ['Identifies critical activities and slack activities', 'Time estimates may include a "fudge factor" (bias/padding)'],
              ['—', 'Managers may focus solely on the critical path'],
            ],
          },
        },
        {
          type: 'subheading',
          text: '2. Project Risk Management',
        },
        {
          type: 'definition',
          term: 'Risk',
          text: 'is the **occurrence of events that have undesirable consequences**, such as:',
          items: [
            { text: 'Delays' },
            { text: 'Increased costs' },
            { text: 'Inability to meet specifications' },
            { text: 'Project termination' },
          ],
        },
        {
          type: 'paragraph',
          lead: '4 Steps of Risk Management:',
          text: '',
        },
        {
          type: 'list',
          style: 'numbered',
          items: [
            { lead: 'Identify', text: 'potential risks.' },
            { lead: 'Analyze and assess', text: 'the risks (how likely and how severe).' },
            { lead: 'Work to minimize the occurrence', text: 'of risk.' },
            { lead: 'Establish contingency plans', text: '(backup plans if things go wrong).' },
          ],
        },
        {
          type: 'example',
          text: 'If a bridge project risks **monsoon flooding delays**, the team identifies the weather risk, assesses schedule impact, pours concrete foundations early (minimizing risk), and keeps backup drainage pumps ready (contingency plan).',
        },
      ],
    },
  ],
  formulas: chapter3Formulas,
  examTables: [
    {
      id: 'ch3-project-types',
      title: 'True Project vs. Nonproject vs. Quasi-Project',
      headers: ['Category', 'Definition', 'Examples from the Files'],
      rows: [
        [
          'True Project',
          'Unique, one-time effort with clear goals, budget, and finite deadline.',
          'Designing and building a house, upgrading an IT system, planning a large banquet.',
        ],
        [
          'Nonproject',
          'Routine tasks performed over and over again—not defined by uniqueness.',
          'Manufacturing standard products, weekly employment reports, preparing school lunches, mail delivery, Flight Delta-1288 (Dallas to Dulles), checking email.',
        ],
        [
          'Quasi-Project',
          'An imprecise project with conflicts between timeframes, goals, budgets, and deadlines.',
          'Arranging a birthday party, fixing an office printer, collecting donations for flood victims.',
        ],
      ],
    },
    {
      id: 'ch3-effort-curve',
      title: '4-Stage Effort Curve',
      headers: ['Stage', 'Key Activities Done in This Stage'],
      rows: [
        ['1. Definition', '1. Goals, 2. Specifications, 3. Feasibility, 4. Tasks, 5. Responsibilities, 6. Teams'],
        ['2. Planning', '1. Schedules, 2. Budgets, 3. Resources, 4. Risks, 5. Staffing'],
        ['3. Execution', '1. Status reports, 2. Changes, 3. Quality'],
        ['4. Delivery', '1. Train customer, 2. Transfer documents, 3. Release resources, 4. Reassign staff, 5. Lessons learned'],
      ],
    },
    {
      id: 'ch3-visual-tools',
      title: 'Gantt Chart vs. Kanban Board vs. Calendars',
      headers: ['Tool', 'What It Is & How It Works', 'Best Used For', 'Examples from the Files'],
      rows: [
        [
          'Gantt Chart',
          'A bar chart showing task timelines, start/end dates, task status, and dependencies. Closely linked to PERT and shows slack.',
          'Fixed schedules where you want a clean visual timeline of tasks and overlaps.',
          'Office Move: Locate facilities (Mar–Jun), Interview staff (Mar–Apr), Hire/train (May–Aug), Order furniture (Jul–Sep), Remodel/phones (Jul–Nov), Move in (Dec).',
        ],
        [
          'Kanban Board',
          'Visual board displaying tasks as cards organized into columns by status (e.g., To Do, Doing, Done).',
          'Agile environments, continuous delivery, dynamic priorities, and evolving requirements.',
          'Software/IT/Marketing; Manufacturing & Supply Chain (JIT production, inventory, logistics); Healthcare (patient workflows, appointments, lab tests, records).',
        ],
        [
          'Calendars',
          'Calendar-based schedule tracking deadlines, milestones, and when phases start/end.',
          'Projects with fixed timeframes, dates, and resource shifts.',
          'Product launch dates, work shifts/rotations, weekly meetings, organizing training sessions.',
        ],
      ],
    },
    {
      id: 'ch3-aoa-aon',
      title: 'AOA vs. AON Network Diagram Conventions',
      headers: ['Convention', 'Full Name', 'What Arrows Represent', 'What Nodes (Circles) Represent'],
      rows: [
        ['AOA', 'Activity-on-Arrow', 'Activities (e.g., "Locate facilities", "Remodel")', 'Events (start/finish points numbered 1, 2, 3...)'],
        ['AON', 'Activity-on-Node', 'Sequential precedence relationships (arrows just show order)', 'Activities (each circle/box is an actual task)'],
      ],
    },
    {
      id: 'ch3-house-table',
      title: 'House Building Schedule & Slack Table (7 Activities)',
      headers: ['Activity', 'Duration (t)', 'Predecessors', 'ES', 'EF', 'LS', 'LF', 'Slack', 'Critical?'],
      rows: [
        ['1. Design & Finance', '3', '—', '0', '3', '0', '3', '0', { text: 'Yes', highlight: 'positive' }],
        ['2. Lay Foundation', '2', '1', '3', '5', '3', '5', '0', { text: 'Yes', highlight: 'positive' }],
        ['3. Order Materials', '1', '1', '3', '4', '4', '5', '1', 'No'],
        ['4. Build House', '3', '2, 3', '5', '8', '5', '8', '0', { text: 'Yes', highlight: 'positive' }],
        ['5. Select Paint', '1', '2, 3', '5', '6', '6', '7', '1', 'No'],
        ['6. Select Carpet', '1', '5', '6', '7', '7', '8', '1', 'No'],
        ['7. Finish Work', '1', '4, 6', '8', '9', '8', '9', '0', { text: 'Yes', highlight: 'positive' }],
      ],
    },
    {
      id: 'ch3-office-table',
      title: 'Deterministic Office Relocation AOA Paths Table',
      headers: ['Path', 'Calculation (Weeks)', 'Total Length', 'Path Slack'],
      rows: [
        ['1–2–4–5–6 (labeled 1–2–3–4–5–6 on slide)', '8 + 6 + 3 + 1', '18 weeks', '20 − 18 = 2 weeks'],
        ['1–2–5–6', '8 + 11 + 1', { text: '20 weeks', highlight: 'positive' }, { text: '0 weeks (Critical Path!)', highlight: 'positive' }],
        ['1–3–5–6', '4 + 9 + 1', '14 weeks', '20 − 14 = 6 weeks'],
      ],
    },
    {
      id: 'ch3-it-critical-table',
      title: 'IT System Changeover — Critical Path 2–5–8–11 Table',
      headers: ['Critical Activity', 'Expected Time (t)', 'Variance'],
      rows: [
        ['2. System development (a=3, m=6, b=9)', '6 weeks', '1.00'],
        ['5. Manual testing (a=2, m=3, b=4)', '3 weeks', '0.11'],
        ['8. System training (a=3, m=7, b=11)', '7 weeks', '1.78'],
        ['11. System changeover (a=1, m=10, b=13)', '9 weeks', '4.00'],
        ['Total (Critical Path 2–5–8–11)', { text: 'μ = 25 weeks', highlight: 'positive' }, { text: '6.89', highlight: 'positive' }],
      ],
    },
    {
      id: 'ch3-crashing-activities',
      title: '6-Activity Crashing Data Table',
      headers: ['Activity', 'Normal Time', 'Crash Time', 'Available Crash Days', 'Crash Cost / Day'],
      rows: [
        ['a', '6', '6', '0', '—'],
        ['b', '10', '8', '2', '$500'],
        ['c', '5', '4', '1', '$300'],
        ['d', '4', '1', '3', '$700'],
        ['e', '9', '7', '2', '$600'],
        ['f', '2', '1', '1', '$800'],
      ],
    },
    {
      id: 'ch3-crashing-summary',
      title: 'Crashing Summary Table (Steps 0 → 3)',
      headers: ['Step (n days crashed)', '0 (Start)', '1', '2', '3 (Optimum Stop)'],
      rows: [
        ['Path a–b–f', '18', '18', '18', '17'],
        ['Path c–d–e–f', '20', '19', '18', '17'],
        ['Activity Crashed', '—', 'c', 'e', 'f'],
        ['Crash Cost Added', '—', '$300', '$600', '$800'],
      ],
    },
    {
      id: 'ch3-pert-pros-cons',
      title: 'PERT Advantages vs. Limitations',
      headers: ['Advantages of PERT', 'Limitations of PERT'],
      rows: [
        ['Forces managers to organize carefully', 'Important activities may accidentally be omitted'],
        ['Provides a clear graphic display of activities', 'Precedence relationships may not be correct'],
        ['Identifies critical activities and slack activities', 'Time estimates may include a "fudge factor" (bias/padding)'],
        ['—', 'Managers may focus solely on the critical path'],
      ],
    },
  ],
  takeaways: [
    '**Projects** are unique, temporary efforts driven by **Time, Cost, and Performance**, moving through **Initiating → Planning → Executing → Monitoring/Controlling → Closing**.',
    'Organize tasks with a **WBS**, visualize schedules on **Gantt Charts, Kanban Boards, or Calendars**, and map dependencies with **AOA or AON Network Diagrams**.',
    'The **Critical Path** is the **longest path** in the network (determines minimum project time) and has **zero slack**. Use **Forward Pass** for ES/EF and **Backward Pass** for LS/LF.',
    'When activity times are uncertain (**Probabilistic PERT**), use **Optimistic, Most Likely, and Pessimistic** times to find expected duration and variance, add critical-path variances, and use a **Z-score** to find completion probabilities.',
    '**Crashing** shortens the project one period at a time by targeting the cheapest **critical path** activity (or cheapest combo across multiple critical paths) until crashing costs more than the daily project cost. Always pair scheduling with **Risk Management**!',
  ],
  flashcards: [
    {
      id: 'ch3-fc1',
      chapterId: 'ch3',
      topic: 'Project vs. Nonproject',
      front: 'Is Flight Delta-1288 (Dallas to Dulles) a True Project, Nonproject, or Quasi-Project?',
      back: 'Nonproject — it is a routine task performed repeatedly and is not defined by uniqueness.',
    },
    {
      id: 'ch3-fc2',
      chapterId: 'ch3',
      topic: 'AOA vs. AON',
      front: 'What do arrows and nodes represent in AOA vs. AON network diagrams?',
      back: 'AOA (Activity-on-Arrow): arrows are activities, nodes are events (start/finish points). AON (Activity-on-Node): nodes are activities, arrows show sequential precedence order.',
    },
    {
      id: 'ch3-fc3',
      chapterId: 'ch3',
      topic: 'Forward & Backward Pass',
      front: 'How do you handle multiple predecessors (Forward Pass) vs. multiple followers (Backward Pass)?',
      back: 'Forward Pass: ES = max(EF of immediate predecessors). Backward Pass: LF = min(LS of immediate following activities).',
    },
    {
      id: 'ch3-fc4',
      chapterId: 'ch3',
      topic: 'House Building Slack',
      front: "Why is Activity 3's Latest Finish (LF) equal to 5 in the House Building example?",
      back: 'Activity 3 precedes Activity 4 (LS = 5) and Activity 5 (LS = 6). During the Backward Pass, pick min(5, 6) = 5.',
    },
    {
      id: 'ch3-fc5',
      chapterId: 'ch3',
      topic: 'PERT Expected Time',
      front: 'What is the Beta distribution formula for PERT Expected Time (t_e)?',
      back: 't_e = (t_o + 4t_m + t_p) / 6 = (a + 4m + b) / 6, where a = optimistic, m = most likely, and b = pessimistic.',
    },
    {
      id: 'ch3-fc6',
      chapterId: 'ch3',
      topic: 'Project Variance Rule',
      front: 'Which activity variances do you sum to compute Total Project Variance?',
      back: 'ONLY the variances of activities on the critical path: σ²_project = ∑ σ²_critical path. Project standard deviation σ = √(σ²_project).',
    },
    {
      id: 'ch3-fc7',
      chapterId: 'ch3',
      topic: 'Crashing Rule',
      front: 'When two paths tie as critical during crashing, how must you proceed?',
      back: 'You must shorten ALL tied critical paths—choose either a single shared activity on all critical paths, or the lowest-cost sum of one activity from each critical path. Stop if cost exceeds daily indirect cost.',
    },
    {
      id: 'ch3-fc8',
      chapterId: 'ch3',
      topic: 'Risk Management',
      front: 'What are the 4 Steps of Project Risk Management?',
      back: '1. Identify potential risks. 2. Analyze and assess (likelihood & severity). 3. Minimize the occurrence of risk. 4. Establish contingency plans.',
    },
  ],
  quiz: [
    {
      id: 'ch3-q1',
      chapterId: 'ch3',
      question: 'In the House Building AON Project, which sequence is the Critical Path and what is its total duration?',
      options: [
        '1–2–5–6–7 (8 months)',
        '1–2–4–7 (9 months)',
        '1–3–4–7 (8 months)',
        '1–3–5–6–7 (7 months)',
      ],
      correctIndex: 1,
      explanation: 'The Critical Path is the longest path through the network: Path A (1–2–4–7) = 3 + 2 + 3 + 1 = 9 months with zero slack.',
    },
    {
      id: 'ch3-q2',
      chapterId: 'ch3',
      question: 'For IT Project Activity 1 (a = 6, m = 8, b = 10 weeks), what are its expected time and variance?',
      options: ['t = 8 weeks, σ² = 0.44', 't = 8 weeks, σ² = 0.67', 't = 7.5 weeks, σ² = 0.44', 't = 9 weeks, σ² = 1.00'],
      correctIndex: 0,
      explanation: 't = (6 + 4(8) + 10) / 6 = 48 / 6 = 8 weeks. Variance σ² = ((10 − 6) / 6)² = 16 / 36 ≈ 0.44.',
    },
    {
      id: 'ch3-q3',
      chapterId: 'ch3',
      question: 'In the IT System Changeover example (μ = 25 weeks, σ = 2.62 weeks), what is the probability of finishing within 30 weeks?',
      options: ['12.71%', '50.00%', '84.13%', '97.19%'],
      correctIndex: 3,
      explanation: 'Z = (30 − 25) / 2.62 = 1.91 → P(x ≤ 30) = 0.9719 (97.19%).',
    },
    {
      id: 'ch3-q4',
      chapterId: 'ch3',
      question: 'In the 6-Activity Crashing Project ($1,000/day indirect cost), why do you STOP after crashing f in Step 3?',
      options: [
        'Path a–b–f is still shorter than c–d–e–f',
        'Next cheapest option (b + e = $1,100/day) exceeds the $1,000/day project cost',
        'Activity c still has 2 crash days remaining',
        'Activity a must always be crashed last',
      ],
      correctIndex: 1,
      explanation: 'After crashing c ($300), e ($600), and shared f ($800), both paths are 17 days. The cheapest remaining combo is b ($500) + e ($600) = $1,100/day > $1,000/day.',
    },
    {
      id: 'ch3-q5',
      chapterId: 'ch3',
      question: 'Which project management phase covers the PMI 9 Management Areas?',
      options: ['Initiating', 'Planning', 'Executing', 'Closing'],
      correctIndex: 2,
      explanation: 'The Executing phase carries out the actual work and covers the PMI 9 Management Areas: integration, scope, HR, communications, time, risk, quality, cost, and procurement.',
    },
  ],
};
