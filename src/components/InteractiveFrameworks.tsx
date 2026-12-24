import React, { useMemo, useState } from 'react';
import { RotateCcw, Play, ChevronRight, CheckCircle2, AlertTriangle } from 'lucide-react';
import type { ChapterId } from '../types/study';
import { MathFormula } from './MathFormula';

interface InteractiveFrameworksProps {
  initialChapter?: ChapterId;
}

const TABS: { id: ChapterId; label: string; short: string }[] = [
  { id: 'ch1', label: 'Process & Layout Matcher', short: 'Ch 1 · Process & Layout' },
  { id: 'ch2', label: 'BEP, Utilization & Cushion', short: 'Ch 2 · Capacity' },
  { id: 'ch3', label: 'PERT / CPM & Crashing', short: 'Ch 3 · Project Mgmt' },
  { id: 'ch4', label: 'EOQ, EPQ, ROP & Lean', short: 'Ch 4 · JIT & Inventory' },
];

/** Standard normal cumulative distribution approximation (Abramowitz & Stegun 26.2.17) */
function normalCDF(z: number): number {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p =
    d *
    t *
    (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z >= 0 ? 1 - p : p;
}

/* ============================================================================
   TAB 1: PROCESS & FACILITY LAYOUT MATCHER (Ch 1)
   ============================================================================ */
function ProcessLayoutMatcher() {
  const [volume, setVolume] = useState(50);
  const [variety, setVariety] = useState(50);
  const [isProject, setIsProject] = useState(false);
  const [serviceContact, setServiceContact] = useState<'high' | 'low' | 'none'>('high');
  const [serviceCustom, setServiceCustom] = useState<'high' | 'low' | 'std'>('high');

  const recommendation = useMemo(() => {
    if (isProject) {
      return {
        process: 'Project',
        layout: 'Fixed-Position Layout',
        flexibility: 'Low to High (Varies)',
        examples: 'Building a dam or bridge, putting on a play, shipbuilding, consulting, launching a new product.',
        summary: 'Unique, nonroutine work within a limited timeframe. The product stays stationary while workers, tools, and materials move to it.',
      };
    }
    if (volume >= 82 && variety <= 22) {
      return {
        process: 'Continuous Processing',
        layout: 'Product Layout (Flow Line)',
        flexibility: 'Very Low / None',
        examples: 'Petroleum refining, steel, supplying electricity, water treatment.',
        summary: 'Very high volume of non-discrete, highly standardized output with almost no variation.',
      };
    }
    if (volume >= 60 && variety <= 42) {
      return {
        process: 'Repetitive Processing',
        layout: 'Product Layout (Assembly Line)',
        flexibility: 'Slight Flexibility',
        examples: 'Automobiles, television sets, automatic car wash, fast-food kitchens.',
        summary: 'Higher volumes of standardized output with minor variations. Machine-, worker-, or customer-paced straight-line flow.',
      };
    }
    if (volume <= 35 && variety >= 62) {
      return {
        process: 'Job Shop',
        layout: 'Process Layout (Functional)',
        flexibility: 'Maximum Flexibility',
        examples: "Tool and die shop, repair shop, veterinarian's office, hospital emergency room.",
        summary: 'Low volume of high-variety goods or services. Intermittent stop-and-start processing using highly skilled workers and general-purpose equipment.',
      };
    }
    if (volume >= 48 && variety >= 36 && variety <= 60) {
      return {
        process: 'Batch (Product Families)',
        layout: 'Cellular Layout (Hybrid)',
        flexibility: 'Moderate Flexibility',
        examples: 'Dedicated electronic component manufacturing cells, families of similar machined parts.',
        summary: 'Moderate-to-high volume of similar product families grouped into dedicated mini-lines ("cells") to cut setup and lead times.',
      };
    }
    return {
      process: 'Batch Processing',
      layout: 'Process Layout (Functional)',
      flexibility: 'Moderate Flexibility',
      examples: 'Bakeries, paint, ice cream, soft drinks, beer, magazines, books, movie theaters, airlines, classroom lectures.',
      summary: 'Moderate volume and moderate variety processed intermittently in groups or batches.',
    };
  }, [volume, variety, isProject]);

  const serviceResult = useMemo(() => {
    if (serviceContact === 'none' || serviceCustom === 'std') {
      return {
        strategy: 'Automation',
        desc: 'Services are standardized enough to be automated completely, removing the customer from the process.',
        examples: 'Web services, online banking, ATM machines, electronic funds transfers.',
      };
    }
    if (serviceContact === 'high' && serviceCustom === 'high') {
      return {
        strategy: 'Job Shop',
        desc: 'High labor content, flexible equipment, layout built to support close interaction.',
        examples: 'Health care, personal care.',
      };
    }
    if (serviceContact === 'low' && serviceCustom === 'high') {
      return {
        strategy: 'Worker/Equipment Focused',
        desc: "Arrange layout to make life easy for workers and equipment (customer isn't watching).",
        examples: 'Picture framing, tailoring.',
      };
    }
    if (serviceContact === 'high' && serviceCustom === 'low') {
      return {
        strategy: 'Self-Service',
        desc: 'Layout must prioritize how easily customers can get the service and customer safety.',
        examples: 'Supermarkets, gas stations.',
      };
    }
    return {
      strategy: 'Separated Operations',
      desc: 'Separate the core service from the customer to maximize operational efficiency.',
      examples: 'Back-office processing centers.',
    };
  }, [serviceContact, serviceCustom]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Left: Volume vs Variety Matcher */}
      <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#7E2E32] dark:text-[#F8C7C8]">
              Manufacturing & General Process
            </p>
            <h3 className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
              Volume vs. Variety Matcher
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setVolume(50);
              setVariety(50);
              setIsProject(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] px-3 py-1.5 text-xs font-semibold text-[#45433F] dark:text-[#B9BFC9] hover:text-[#171717] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <label htmlFor="om-volume-slider" className="font-semibold text-[#171717] dark:text-[#F3F4F6]">
                Expected Volume
              </label>
              <span className="font-mono tabular-nums text-[#52504C] dark:text-[#A1A7B3]">
                {volume}% ({volume < 35 ? 'Low' : volume < 62 ? 'Moderate' : volume < 82 ? 'High' : 'Very High'})
              </span>
            </div>
            <input
              id="om-volume-slider"
              type="range"
              min={5}
              max={100}
              value={volume}
              disabled={isProject}
              onChange={(e) => {
                const v = Number(e.target.value);
                setVolume(v);
              }}
              className="w-full accent-[#171717] dark:accent-[#F7C6C7] cursor-pointer disabled:opacity-40"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <label htmlFor="om-variety-slider" className="font-semibold text-[#171717] dark:text-[#F3F4F6]">
                Product / Service Variety
              </label>
              <span className="font-mono tabular-nums text-[#52504C] dark:text-[#A1A7B3]">
                {variety}% ({variety < 30 ? 'Low' : variety < 62 ? 'Moderate' : 'High'})
              </span>
            </div>
            <input
              id="om-variety-slider"
              type="range"
              min={5}
              max={100}
              value={variety}
              disabled={isProject}
              onChange={(e) => setVariety(Number(e.target.value))}
              className="w-full accent-[#171717] dark:accent-[#F7C6C7] cursor-pointer disabled:opacity-40"
            />
          </div>

          <label className="flex items-center gap-2.5 text-sm text-[#3E3C38] dark:text-[#D1D5DB] cursor-pointer">
            <input
              type="checkbox"
              checked={isProject}
              onChange={(e) => setIsProject(e.target.checked)}
              className="h-4 w-4 rounded accent-[#171717] dark:accent-[#F7C6C7]"
            />
            <span>One-time / unique project with a fixed deadline</span>
          </label>
        </div>

        {/* Result card */}
        <div className="rounded-2xl bg-[#FDECEC] dark:bg-[#3A2327] p-5 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-xl font-bold text-[#171717] dark:text-[#FAF8F5]">
              {recommendation.process}
            </span>
            <span className="text-xs font-semibold text-[#7E2E32] dark:text-[#F8C7C8]">
              {recommendation.layout}
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[#382326] dark:text-[#F0DADB]">
            {recommendation.summary}
          </p>
          <div className="pt-2 border-t border-[#7E2E32]/15 dark:border-[#F7C6C7]/20 text-xs space-y-1 text-[#52272B] dark:text-[#EAC7C9]">
            <div>
              <strong>Flexibility Needed:</strong> {recommendation.flexibility}
            </div>
            <div>
              <strong>Examples:</strong> {recommendation.examples}
            </div>
          </div>
        </div>
      </div>

      {/* Right: Service Contact & Customization Matrix */}
      <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-6">
        <div>
          <p className="text-xs font-medium text-[#7E2E32] dark:text-[#F8C7C8]">
            Service Layout Design Matrix
          </p>
          <h3 className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
            Customer Contact vs. Customization
          </h3>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <span className="text-sm font-semibold text-[#171717] dark:text-[#F3F4F6]">
              Degree of Customer Contact
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'high', label: 'High' },
                  { id: 'low', label: 'Low' },
                  { id: 'none', label: 'Very Low / None' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setServiceContact(opt.id)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    serviceContact === opt.id
                      ? 'bg-[#171717] text-white dark:bg-[#F3F4F6] dark:text-[#101216]'
                      : 'bg-[#F2EDE6] text-[#45433F] hover:bg-[#E7E0D6] dark:bg-[#1E222B] dark:text-[#B9BFC9]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-sm font-semibold text-[#171717] dark:text-[#F3F4F6]">
              Degree of Customization
            </span>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'high', label: 'High' },
                  { id: 'low', label: 'Low' },
                  { id: 'std', label: 'Standardized' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setServiceCustom(opt.id)}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    serviceCustom === opt.id
                      ? 'bg-[#171717] text-white dark:bg-[#F3F4F6] dark:text-[#101216]'
                      : 'bg-[#F2EDE6] text-[#45433F] hover:bg-[#E7E0D6] dark:bg-[#1E222B] dark:text-[#B9BFC9]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#111419] border border-black/[0.06] dark:border-white/[0.08] p-5 space-y-2.5">
          <div className="text-xs font-medium text-[#6B675F] dark:text-[#9CA3AF]">
            Resulting Environment & Strategy
          </div>
          <div className="text-xl font-bold text-[#171717] dark:text-white">
            {serviceResult.strategy}
          </div>
          <p className="text-sm leading-relaxed text-[#45433F] dark:text-[#CBD5E1]">
            {serviceResult.desc}
          </p>
          <p className="text-xs text-[#6B675F] dark:text-[#9CA3AF] pt-1">
            <strong>Examples:</strong> {serviceResult.examples}
          </p>
        </div>

        {/* 5-step restaurant golden rule mini-strip */}
        <div className="pt-2 space-y-2">
          <div className="text-xs font-semibold text-[#52504C] dark:text-[#A1A7B3]">
            Restaurant Golden Rule Workflow (Ed Norman, MVP Services Group)
          </div>
          <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#171717] dark:text-[#E5E7EB]">
            {['Receiving', 'Storage', 'Pre-prep', 'Cooking', 'Holding', 'Service'].map((step, i, arr) => (
              <React.Fragment key={step}>
                <span className="rounded-lg bg-[#F2EDE6] dark:bg-[#1E222B] px-2.5 py-1">
                  {step}
                </span>
                {i < arr.length - 1 && (
                  <ChevronRight className="h-3.5 w-3.5 text-[#7A756C] dark:text-[#7E8594]" />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   TAB 2: BEP, UTILIZATION & CAPACITY CUSHION CALCULATOR (Ch 2)
   ============================================================================ */
function CapacityStudio() {
  // Pre-loaded with Old-Fashioned Berry Pies
  const [fc, setFc] = useState(6000);
  const [v, setV] = useState(2);
  const [r, setR] = useState(7);
  const [q, setQ] = useState(1000);
  const [targetProfit, setTargetProfit] = useState(4000);

  // Pre-loaded with Bicycle Assembly Line
  const [designCap, setDesignCap] = useState(100);
  const [effectiveCap, setEffectiveCap] = useState(80);
  const [actualOut, setActualOut] = useState(60);
  const [expectedDemand, setExpectedDemand] = useState(70);

  const margin = r - v;
  const qBep = margin > 0 ? fc / margin : Infinity;
  const profit = q * (r - v) - fc;
  const qTarget = margin > 0 ? (targetProfit + fc) / margin : Infinity;
  const efficiency = effectiveCap > 0 ? (actualOut / effectiveCap) * 100 : 0;
  const utilization = designCap > 0 ? (actualOut / designCap) * 100 : 0;
  const cushion = effectiveCap - expectedDemand;

  // SVG BEP Chart dimensions
  const chartW = 460;
  const chartH = 220;
  const padL = 52;
  const padR = 16;
  const padT = 18;
  const padB = 34;
  const innerW = chartW - padL - padR;
  const innerH = chartH - padT - padB;
  const maxQ = Math.max(Number.isFinite(qBep) ? qBep * 1.9 : 2000, q * 1.25, 1000);
  const maxDollar = Math.max(maxQ * r, fc + maxQ * v, 100);
  const sx = (val: number) => padL + (val / maxQ) * innerW;
  const sy = (val: number) => padT + innerH - (val / maxDollar) * innerH;

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* Left: BEP & Cost-Volume Calculator */}
      <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#7A4A16] dark:text-[#F8D9B4]">
              Pre-loaded: Old-Fashioned Berry Pies
            </p>
            <h3 className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
              Cost-Volume & Break-Even Calculator
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setFc(6000);
              setV(2);
              setR(7);
              setQ(1000);
              setTargetProfit(4000);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] px-3 py-1.5 text-xs font-semibold text-[#45433F] dark:text-[#B9BFC9] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <NumberField label="Fixed Cost (FC $)" value={fc} onChange={setFc} min={0} step={100} />
          <NumberField label="Variable Cost (v $)" value={v} onChange={setV} min={0} step={0.5} />
          <NumberField label="Price / Unit (R $)" value={r} onChange={setR} min={0} step={0.5} />
          <NumberField label="Volume (Q units)" value={q} onChange={setQ} min={0} step={100} />
          <NumberField
            label="Target Profit ($)"
            value={targetProfit}
            onChange={setTargetProfit}
            min={0}
            step={500}
          />
        </div>

        {/* Results */}
        <div className="grid grid-cols-3 gap-3">
          <MetricBox
            label="Q_BEP"
            value={Number.isFinite(qBep) ? `${Math.round(qBep).toLocaleString()}` : 'N/A'}
            sub="units to break even"
            tone="peach"
          />
          <MetricBox
            label={`Profit at ${q.toLocaleString()}`}
            value={`${profit < 0 ? '−' : ''}$${Math.abs(profit).toLocaleString()}`}
            sub={profit < 0 ? 'Loss' : profit === 0 ? 'Break-even' : 'Profit'}
            tone={profit < 0 ? 'coral' : 'mint'}
          />
          <MetricBox
            label="Q for Target"
            value={Number.isFinite(qTarget) ? `${Math.round(qTarget).toLocaleString()}` : 'N/A'}
            sub={`for $${targetProfit.toLocaleString()}`}
            tone="neutral"
          />
        </div>

        {/* SVG Chart */}
        <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#111419] p-3 overflow-x-auto">
          <svg
            viewBox={`0 0 ${chartW} ${chartH}`}
            className="w-full h-auto min-w-[320px]"
            role="img"
            aria-label="Break-even chart plotting Total Revenue and Total Cost"
          >
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((t) => {
              const y = padT + innerH * (1 - t);
              return (
                <g key={t}>
                  <line
                    x1={padL}
                    x2={chartW - padR}
                    y1={y}
                    y2={y}
                    stroke="currentColor"
                    className="text-black/[0.08] dark:text-white/[0.08]"
                    strokeDasharray={t === 0 ? '' : '3 3'}
                  />
                  <text
                    x={padL - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-[#7A756C] dark:fill-[#8890A0] text-[10px] font-mono"
                  >
                    ${Math.round((maxDollar * t) / 1000)}k
                  </text>
                </g>
              );
            })}
            {/* FC line */}
            <line
              x1={padL}
              x2={chartW - padR}
              y1={sy(fc)}
              y2={sy(fc)}
              stroke="#A1A1AA"
              strokeWidth="1.25"
              strokeDasharray="4 4"
            />
            {/* TC line */}
            <line
              x1={sx(0)}
              y1={sy(fc)}
              x2={sx(maxQ)}
              y2={sy(fc + maxQ * v)}
              stroke="#D9777A"
              strokeWidth="2.5"
            />
            {/* TR line */}
            <line
              x1={sx(0)}
              y1={sy(0)}
              x2={sx(maxQ)}
              y2={sy(maxQ * r)}
              stroke="#2C9C6A"
              strokeWidth="2.5"
            />
            {/* BEP dot */}
            {Number.isFinite(qBep) && qBep >= 0 && qBep <= maxQ && (
              <g>
                <circle
                  cx={sx(qBep)}
                  cy={sy(qBep * r)}
                  r="5.5"
                  className="fill-[#171717] dark:fill-white stroke-white dark:stroke-[#111419]"
                  strokeWidth="2"
                />
                <text
                  x={sx(qBep)}
                  y={sy(qBep * r) - 10}
                  textAnchor="middle"
                  className="fill-[#171717] dark:fill-[#F3F4F6] text-[10px] font-semibold font-mono"
                >
                  BEP ({Math.round(qBep)})
                </text>
              </g>
            )}
            {/* X-axis label */}
            <text
              x={padL + innerW / 2}
              y={chartH - 8}
              textAnchor="middle"
              className="fill-[#7A756C] dark:fill-[#8890A0] text-[10px] font-sans"
            >
              Output Quantity (Units)
            </text>
            {/* Legend */}
            <g transform={`translate(${padL + 6}, ${padT + 8})`}>
              <line x1="0" y1="0" x2="14" y2="0" stroke="#2C9C6A" strokeWidth="2.5" />
              <text x="19" y="3.5" className="fill-[#45433F] dark:fill-[#CBD5E1] text-[10px]">
                Total Revenue
              </text>
              <line x1="100" y1="0" x2="114" y2="0" stroke="#D9777A" strokeWidth="2.5" />
              <text x="119" y="3.5" className="fill-[#45433F] dark:fill-[#CBD5E1] text-[10px]">
                Total Cost
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* Right: Efficiency, Utilization & Cushion */}
      <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#7A4A16] dark:text-[#F8D9B4]">
              Pre-loaded: Bicycle Assembly Line
            </p>
            <h3 className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
              Efficiency, Utilization & Capacity Cushion
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setDesignCap(100);
              setEffectiveCap(80);
              setActualOut(60);
              setExpectedDemand(70);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] px-3 py-1.5 text-xs font-semibold text-[#45433F] dark:text-[#B9BFC9] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <NumberField
            label="Design Capacity"
            value={designCap}
            onChange={setDesignCap}
            min={1}
            step={5}
          />
          <NumberField
            label="Effective Capacity"
            value={effectiveCap}
            onChange={setEffectiveCap}
            min={1}
            step={5}
          />
          <NumberField
            label="Actual Output"
            value={actualOut}
            onChange={setActualOut}
            min={0}
            step={5}
          />
          <NumberField
            label="Expected Demand"
            value={expectedDemand}
            onChange={setExpectedDemand}
            min={0}
            step={5}
          />
        </div>

        {/* Visual bar gauges */}
        <div className="space-y-4 rounded-2xl bg-[#FEF2E2] dark:bg-[#382B1E]/70 p-5">
          <GaugeRow label="Efficiency (Actual / Effective)" value={efficiency} />
          <GaugeRow label="Utilization (Actual / Design)" value={utilization} />
          <div className="flex items-baseline justify-between pt-3 border-t border-[#7A4A16]/15 dark:border-[#F6D7B0]/20">
            <span className="text-sm font-semibold text-[#171717] dark:text-[#FAF8F5]">
              Capacity Cushion (Effective − Demand)
            </span>
            <span className="font-mono text-lg font-bold tabular-nums text-[#7A4A16] dark:text-[#F8D9B4]">
              {cushion} units
            </span>
          </div>
          {actualOut > effectiveCap && (
            <div className="flex items-center gap-2 text-xs font-medium text-[#9B2C2C] dark:text-[#FCA5A5]">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>Note: Actual output cannot normally exceed effective capacity.</span>
            </div>
          )}
        </div>

        {/* Bottleneck quick rule reminder */}
        <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#111419] p-4 space-y-1.5 text-sm text-[#45433F] dark:text-[#CBD5E1]">
          <div className="font-semibold text-[#171717] dark:text-white">
            Bottleneck Check (Textbook 4 → 1 Line)
          </div>
          <p className="text-[0.85rem] leading-relaxed">
            4 parallel operations × 10 units/hr = <strong>40 units/hr</strong> feeding into a 5th
            bottleneck at <strong>30 units/hr</strong> → Output is stuck at{' '}
            <strong>30 units/hr</strong>, with a queue growing at <strong>10 units/hr</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   TAB 3: CPM / PERT CRITICAL PATH & CRASHING VISUALIZER (Ch 3)
   ============================================================================ */
interface HouseNode {
  id: number;
  label: string;
  duration: number;
  es: number;
  ef: number;
  ls: number;
  lf: number;
  slack: number;
  critical: boolean;
  preds: string;
  x: number;
  y: number;
}

const HOUSE_NODES: HouseNode[] = [
  { id: 1, label: 'Design & Finance', duration: 3, es: 0, ef: 3, ls: 0, lf: 3, slack: 0, critical: true, preds: '—', x: 75, y: 120 },
  { id: 2, label: 'Lay Foundation', duration: 2, es: 3, ef: 5, ls: 3, lf: 5, slack: 0, critical: true, preds: '1', x: 205, y: 65 },
  { id: 3, label: 'Order Materials', duration: 1, es: 3, ef: 4, ls: 4, lf: 5, slack: 1, critical: false, preds: '1', x: 205, y: 175 },
  { id: 4, label: 'Build House', duration: 3, es: 5, ef: 8, ls: 5, lf: 8, slack: 0, critical: true, preds: '2, 3', x: 355, y: 65 },
  { id: 5, label: 'Select Paint', duration: 1, es: 5, ef: 6, ls: 6, lf: 7, slack: 1, critical: false, preds: '2, 3', x: 355, y: 175 },
  { id: 6, label: 'Select Carpet', duration: 1, es: 6, ef: 7, ls: 7, lf: 8, slack: 1, critical: false, preds: '5', x: 475, y: 175 },
  { id: 7, label: 'Finish Work', duration: 1, es: 8, ef: 9, ls: 8, lf: 9, slack: 0, critical: true, preds: '4, 6', x: 575, y: 120 },
];

const HOUSE_EDGES: { from: number; to: number; critical: boolean }[] = [
  { from: 1, to: 2, critical: true },
  { from: 1, to: 3, critical: false },
  { from: 2, to: 4, critical: true },
  { from: 2, to: 5, critical: false },
  { from: 3, to: 4, critical: false },
  { from: 3, to: 5, critical: false },
  { from: 4, to: 7, critical: true },
  { from: 5, to: 6, critical: false },
  { from: 6, to: 7, critical: false },
];

const CRASH_STEPS = [
  {
    step: 0,
    title: 'Initial State (0 days crashed)',
    abf: 18,
    cdef: 20,
    crashed: '—',
    costAdded: 0,
    cumCost: 0,
    note: 'Critical path is c-d-e-f (20 days). Indirect project cost is $1,000/day.',
  },
  {
    step: 1,
    title: 'Crash 1 (20 → 19 days)',
    abf: 18,
    cdef: 19,
    crashed: 'c (1 day)',
    costAdded: 300,
    cumCost: 300,
    note: 'Cheapest critical activity on c-d-e-f is c ($300/day < $1,000/day). Activity c now has 0 crash days left.',
  },
  {
    step: 2,
    title: 'Crash 2 (19 → 18 days)',
    abf: 18,
    cdef: 18,
    crashed: 'e (1 day)',
    costAdded: 600,
    cumCost: 900,
    note: 'Next cheapest on c-d-e-f is e ($600/day). Both paths (a-b-f and c-d-e-f) are now tied at 18 days—both are critical!',
  },
  {
    step: 3,
    title: 'Crash 3 — Optimum Stop (18 → 17 days)',
    abf: 17,
    cdef: 17,
    crashed: 'f (shared, 1 day)',
    costAdded: 800,
    cumCost: 1700,
    note: 'Option A: shared activity f = $800/day. Option B: b ($500) + e ($600) = $1,100/day. Choose f ($800 < $1,000). Next cheapest combo is $1,100/day > $1,000/day — STOP!',
  },
];

function ProjectMgmtStudio() {
  const [selectedId, setSelectedId] = useState<number>(3);
  const [targetWeek, setTargetWeek] = useState(30);
  const [meanMu, setMeanMu] = useState(25);
  const [varianceSum, setVarianceSum] = useState(6.89);
  const [crashStep, setCrashStep] = useState(0);

  const selectedNode = HOUSE_NODES.find((n) => n.id === selectedId) ?? HOUSE_NODES[0];
  const stdDev = Math.sqrt(Math.max(varianceSum, 0.0001));
  const zScore = (targetWeek - meanMu) / stdDev;
  const prob = normalCDF(zScore) * 100;
  const currentCrash = CRASH_STEPS[crashStep];

  return (
    <div className="space-y-6">
      {/* Interactive House Building AON Network */}
      <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#493787] dark:text-[#D7CEFC]">
              Interactive AON Network Diagram · Click any activity
            </p>
            <h3 className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
              House Building Project (Critical Path: 1–2–4–7 = 9 months)
            </h3>
          </div>
          <div className="text-xs text-[#6B675F] dark:text-[#9CA3AF]">
            Solid thick edge = Critical path (Slack = 0)
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl bg-[#F0ECFE]/65 dark:bg-[#28233D]/55 p-3">
          <svg
            viewBox="0 0 650 240"
            className="w-full h-auto min-w-[540px]"
            role="img"
            aria-label="House Building Activity-on-Node network diagram"
          >
            {HOUSE_EDGES.map((e, idx) => {
              const a = HOUSE_NODES.find((n) => n.id === e.from)!;
              const b = HOUSE_NODES.find((n) => n.id === e.to)!;
              return (
                <line
                  key={idx}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={e.critical ? '#493787' : '#94A3B8'}
                  strokeWidth={e.critical ? 3 : 1.5}
                  strokeDasharray={e.critical ? '' : '4 4'}
                  className={e.critical ? 'dark:stroke-[#C4B5FD]' : 'dark:stroke-[#64748B]'}
                />
              );
            })}
            {HOUSE_NODES.map((n) => {
              const active = n.id === selectedId;
              return (
                <g
                  key={n.id}
                  onClick={() => setSelectedId(n.id)}
                  className="cursor-pointer"
                >
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={active ? 29 : 25}
                    className={
                      n.critical
                        ? 'fill-[#493787] dark:fill-[#DDD4FC]'
                        : 'fill-white dark:fill-[#161920]'
                    }
                    stroke={active ? '#171717' : n.critical ? '#493787' : '#94A3B8'}
                    strokeWidth={active ? 3 : 1.8}
                  />
                  <text
                    x={n.x}
                    y={n.y + 1}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className={`text-[12px] font-bold font-mono ${
                      n.critical
                        ? 'fill-white dark:fill-[#171717]'
                        : 'fill-[#171717] dark:fill-[#F3F4F6]'
                    }`}
                  >
                    {n.id} ({n.duration})
                  </text>
                  <text
                    x={n.x}
                    y={n.y + (n.y < 100 ? -36 : 40)}
                    textAnchor="middle"
                    className="fill-[#383632] dark:fill-[#E5E7EB] text-[10px] font-medium"
                  >
                    {n.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected Node Details */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-6">
          <MetricBox label="Activity" value={`${selectedNode.id}`} sub={selectedNode.label} tone="lavender" />
          <MetricBox label="ES / EF" value={`${selectedNode.es} → ${selectedNode.ef}`} sub={`Pred: ${selectedNode.preds}`} tone="neutral" />
          <MetricBox label="LS / LF" value={`${selectedNode.ls} → ${selectedNode.lf}`} sub={`Duration: ${selectedNode.duration} mo`} tone="neutral" />
          <MetricBox label="Slack" value={`${selectedNode.slack} mo`} sub="LS − ES = LF − EF" tone={selectedNode.critical ? 'lavender' : 'neutral'} />
          <div className="col-span-2 rounded-2xl bg-[#FAF8F5] dark:bg-[#111419] p-4 flex flex-col justify-center">
            <div className="text-xs font-semibold text-[#171717] dark:text-white flex items-center gap-1.5">
              {selectedNode.critical ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-[#493787] dark:text-[#DDD4FC]" />
                  <span>Critical Path Activity (Zero Slack)</span>
                </>
              ) : (
                <span>Non-Critical Activity</span>
              )}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#52504C] dark:text-[#A1A7B3]">
              {selectedNode.id === 3
                ? 'Why is Activity 3’s LF = 5? It precedes Activity 4 (LS = 5) and Activity 5 (LS = 6). Backward pass picks min(5, 6) = 5!'
                : `Can slip by up to ${selectedNode.slack} month${selectedNode.slack === 1 ? '' : 's'} without delaying the 9-month completion.`}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom split: Z-score & 6-Activity Crashing */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* IT Changeover Z-score calculator */}
        <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#493787] dark:text-[#D7CEFC]">
                Pre-loaded: IT System Changeover (Path 2–5–8–11)
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
                PERT Completion Probability (Z-Score)
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setTargetWeek(30);
                setMeanMu(25);
                setVarianceSum(6.89);
              }}
              className="rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] px-3 py-1.5 text-xs font-semibold text-[#45433F] dark:text-[#B9BFC9] cursor-pointer"
            >
              Reset
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <NumberField label="Target Time (x wks)" value={targetWeek} onChange={setTargetWeek} min={1} step={1} />
            <NumberField label="Mean Time (μ wks)" value={meanMu} onChange={setMeanMu} min={1} step={1} />
            <NumberField label="Total Variance (σ²)" value={varianceSum} onChange={setVarianceSum} min={0.01} step={0.1} />
          </div>

          <div className="rounded-2xl bg-[#F0ECFE] dark:bg-[#28233D] p-5 space-y-3">
            <div className="flex justify-center">
              <MathFormula
                expression={[
                  { type: 'var', name: 'Z' },
                  { type: 'op', symbol: '=' },
                  {
                    type: 'frac',
                    num: [
                      `${targetWeek}`,
                      { type: 'op', symbol: '−' },
                      `${meanMu}`,
                    ],
                    den: [{ type: 'sqrt', content: [`${varianceSum.toFixed(2)}`] }],
                  },
                  { type: 'op', symbol: '=' },
                  { type: 'text', value: zScore.toFixed(2), bold: true },
                ]}
              />
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#493787]/15 dark:border-[#DDD4FC]/20">
              <span className="text-sm font-semibold text-[#171717] dark:text-white">
                Probability of finishing ≤ {targetWeek} weeks
              </span>
              <span className="font-mono text-xl font-bold tabular-nums text-[#493787] dark:text-[#DDD4FC]">
                {prob.toFixed(2)}%
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTargetWeek(30)}
              className="rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
            >
              Test Q-A: 30 weeks (97.19%)
            </button>
            <button
              type="button"
              onClick={() => setTargetWeek(22)}
              className="rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
            >
              Test Q-B: 22 weeks (12.71%)
            </button>
          </div>
        </div>

        {/* 6-Activity Crashing Step-Through */}
        <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#493787] dark:text-[#D7CEFC]">
                Indirect cost: $1,000 / day
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
                6-Activity Crashing Step-Through
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setCrashStep((s) => (s + 1) % CRASH_STEPS.length)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#171717] dark:bg-[#F3F4F6] px-4 py-1.5 text-xs font-semibold text-white dark:text-[#101216] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5" />
              <span>{crashStep < 3 ? 'Next Crash' : 'Restart'}</span>
            </button>
          </div>

          <div className="flex gap-2">
            {CRASH_STEPS.map((s) => (
              <button
                key={s.step}
                type="button"
                onClick={() => setCrashStep(s.step)}
                className={`flex-1 rounded-xl py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  crashStep === s.step
                    ? 'bg-[#493787] text-white dark:bg-[#DDD4FC] dark:text-[#171717]'
                    : 'bg-[#F2EDE6] text-[#45433F] dark:bg-[#1E222B] dark:text-[#B9BFC9]'
                }`}
              >
                Step {s.step}
              </button>
            ))}
          </div>

          <div className="rounded-2xl bg-[#FAF8F5] dark:bg-[#111419] p-4 space-y-3">
            <div className="text-sm font-bold text-[#171717] dark:text-white">
              {currentCrash.title}
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white dark:bg-[#161920] p-3">
                <span className="text-[#6B675F] dark:text-[#9CA3AF]">Path a–b–f</span>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#171717] dark:text-white">
                  {currentCrash.abf} days
                </div>
              </div>
              <div className="rounded-xl bg-white dark:bg-[#161920] p-3">
                <span className="text-[#6B675F] dark:text-[#9CA3AF]">Path c–d–e–f</span>
                <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[#171717] dark:text-white">
                  {currentCrash.cdef} days
                </div>
              </div>
              <div className="rounded-xl bg-white dark:bg-[#161920] p-3">
                <span className="text-[#6B675F] dark:text-[#9CA3AF]">Activity Crashed</span>
                <div className="mt-1 font-semibold text-[#493787] dark:text-[#DDD4FC]">
                  {currentCrash.crashed}
                </div>
              </div>
              <div className="rounded-xl bg-white dark:bg-[#161920] p-3">
                <span className="text-[#6B675F] dark:text-[#9CA3AF]">Cumulative Crash Cost</span>
                <div className="mt-1 font-mono font-bold tabular-nums text-[#171717] dark:text-white">
                  ${currentCrash.cumCost.toLocaleString()}
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#52504C] dark:text-[#A1A7B3]">
              {currentCrash.note}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   TAB 4: EOQ, EPQ, REORDER POINT & SINGLE-PERIOD + LEAN WASTES (Ch 4)
   ============================================================================ */
const WASTES_DATA = [
  { num: 1, ohno: 'Excessive Inventory', lean: 'Excess inventory: Idle stock beyond minimal needs takes up floor space and adds cost.', example: "Piling up extra raw metal that won't be used for months." },
  { num: 2, ohno: 'Overproduction', lean: 'Overproduction: Making too much too soon uses up manufacturing resources unnecessarily.', example: 'Baking 200 loaves of bread when customers only buy 120.' },
  { num: 3, ohno: 'Waiting', lean: 'Waiting time: Items or workers sitting idle require space and add zero value.', example: 'Parts sitting in a pile waiting 3 hours for a slow machine.' },
  { num: 4, ohno: 'Transportation', lean: 'Unnecessary transporting: Moving items unnecessarily increases handling and WIP inventory.', example: 'Forklifting parts back and forth between two distant buildings.' },
  { num: 5, ohno: 'Inappropriate Processing', lean: 'Processing waste: Doing unnecessary production steps or creating scrap.', example: 'Painting the hidden inside of a machine part that nobody sees.' },
  { num: 6, ohno: 'Unnecessary Motion', lean: 'Inefficient work methods: Poor movements cut productivity and increase scrap and WIP inventory.', example: 'A mechanic walking across the shop every 5 minutes to grab a wrench.' },
  { num: 7, ohno: 'Defects', lean: 'Product defects: Broken or flawed goods cause rework costs and lost sales from unhappy customers.', example: 'Cracked smartphone screens that have to be scrapped or rebuilt.' },
  { num: 8, ohno: '(Added in Lean)', lean: "Underused people: Failing to use workers' mental, creative, and physical abilities.", example: 'Never asking front-line employees for ideas on how to fix bottlenecks.' },
];

function InventoryLeanStudio() {
  const [subTab, setSubTab] = useState<'eoq' | 'epq' | 'rop' | 'wastes'>('eoq');

  // EOQ: Pre-loaded Tire Distributor
  const [eoqD, setEoqD] = useState(9600);
  const [eoqH, setEoqH] = useState(16);
  const [eoqS, setEoqS] = useState(75);
  const [workDays, setWorkDays] = useState(288);

  // EPQ: Pre-loaded Toy Manufacturer
  const [epqD, setEpqD] = useState(48000);
  const [epqDays, setEpqDays] = useState(240);
  const [epqP, setEpqP] = useState(800);
  const [epqH, setEpqH] = useState(1);
  const [epqS, setEpqS] = useState(45);

  // ROP & Single-Period
  const [ropD, setRopD] = useState(2);
  const [ropLT, setRopLT] = useState(7);
  const [spCs, setSpCs] = useState(0.6);
  const [spCe, setSpCe] = useState(0.2);

  // EOQ calculations
  const eoqQ = eoqH > 0 ? Math.sqrt((2 * eoqD * eoqS) / eoqH) : 0;
  const eoqOrders = eoqQ > 0 ? eoqD / eoqQ : 0;
  const eoqCycleDays = eoqD > 0 ? (eoqQ / eoqD) * workDays : 0;
  const eoqTC = eoqQ > 0 ? (eoqQ / 2) * eoqH + (eoqD / eoqQ) * eoqS : 0;

  // EPQ calculations
  const epqU = epqDays > 0 ? epqD / epqDays : 0;
  const validEpq = epqP > epqU && epqH > 0;
  const epqQp = validEpq ? Math.sqrt((2 * epqD * epqS) / epqH) * Math.sqrt(epqP / (epqP - epqU)) : 0;
  const epqImax = validEpq ? (epqQp / epqP) * (epqP - epqU) : 0;
  const epqTC = validEpq ? (epqImax / 2) * epqH + (epqD / epqQp) * epqS : 0;
  const epqCycle = epqU > 0 ? epqQp / epqU : 0;
  const epqRun = epqP > 0 ? epqQp / epqP : 0;

  // Hospital Quantity Discount exact comparison
  const discountRows = [
    { q: 70, p: 18, label: '70 cases (EOQ)' },
    { q: 80, p: 17, label: '80 cases (Price break)' },
    { q: 100, p: 16, label: '100 cases (Price break)' },
  ].map((row) => ({
    ...row,
    tc: (row.q / 2) * 4 + (816 / row.q) * 12 + row.p * 816,
  }));

  const spSL = spCs + spCe > 0 ? spCs / (spCs + spCe) : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'eoq', label: 'EOQ & Quantity Discounts' },
            { id: 'epq', label: 'EPQ (Economic Run Size)' },
            { id: 'rop', label: 'Reorder Point & Single-Period' },
            { id: 'wastes', label: "Ohno's 7 vs. Lean's 8 Wastes" },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSubTab(t.id)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              subTab === t.id
                ? 'bg-[#171717] text-white dark:bg-[#F3F4F6] dark:text-[#101216]'
                : 'bg-[#F2EDE6] text-[#45433F] dark:bg-[#1E222B] dark:text-[#B9BFC9]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {subTab === 'eoq' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-medium text-[#1E5A3E] dark:text-[#BCEED4]">
                  Pre-loaded: Tire Distributor
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
                  Basic EOQ Calculator
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEoqD(9600);
                  setEoqH(16);
                  setEoqS(75);
                  setWorkDays(288);
                }}
                className="rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] px-3 py-1.5 text-xs font-semibold cursor-pointer"
              >
                Reset
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <NumberField label="Annual Demand (D)" value={eoqD} onChange={setEoqD} min={1} step={100} />
              <NumberField label="Holding Cost (H $/yr)" value={eoqH} onChange={setEoqH} min={0.1} step={1} />
              <NumberField label="Ordering Cost (S $)" value={eoqS} onChange={setEoqS} min={1} step={5} />
              <NumberField label="Workdays / Year" value={workDays} onChange={setWorkDays} min={1} step={1} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <MetricBox label="Optimal Order (Q₀)" value={eoqQ.toFixed(0)} sub="units per order" tone="mint" />
              <MetricBox label="Orders / Year" value={eoqOrders.toFixed(1)} sub="reorders annually" tone="neutral" />
              <MetricBox label="Order Cycle" value={`${eoqCycleDays.toFixed(1)} days`} sub="between orders" tone="neutral" />
              <MetricBox label="Total Cost (TC)" value={`$${Math.round(eoqTC).toLocaleString()}`} sub="Carrying = Ordering" tone="mint" />
            </div>
          </div>

          <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-4">
            <div>
              <p className="text-xs font-medium text-[#1E5A3E] dark:text-[#BCEED4]">
                Worked Example: Hospital Liquid Cleanser
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
                Quantity Discount Price-Break Check
              </h3>
              <p className="mt-1 text-xs text-[#6B675F] dark:text-[#9CA3AF]">
                D = 816 cases/yr · S = $12 · H = $4/case/yr · Basic EOQ = 69.97 ≈ 70 cases
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-black/[0.08] dark:border-white/[0.1] text-left text-xs text-[#6B675F] dark:text-[#9CA3AF]">
                    <th className="py-2.5 pr-3">Order Qty</th>
                    <th className="py-2.5 px-3">Unit Price</th>
                    <th className="py-2.5 pl-3 text-right">Total Annual Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {discountRows.map((row) => {
                    const lowest = row.q === 100;
                    return (
                      <tr
                        key={row.q}
                        className={`border-b border-black/[0.05] dark:border-white/[0.06] ${
                          lowest ? 'bg-[#E6FAEF] dark:bg-[#1D352B]/65 font-semibold' : ''
                        }`}
                      >
                        <td className="py-3 pr-3">{row.label}</td>
                        <td className="py-3 px-3 font-mono tabular-nums">${row.p}/case</td>
                        <td className="py-3 pl-3 text-right font-mono tabular-nums">
                          ${Math.round(row.tc).toLocaleString()} {lowest ? ' (Lowest)' : ''}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {subTab === 'epq' && (
        <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-[#1E5A3E] dark:text-[#BCEED4]">
                Pre-loaded: Toy Manufacturer (Rubber Wheels)
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
                Economic Production Quantity (EPQ) Calculator
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                setEpqD(48000);
                setEpqDays(240);
                setEpqP(800);
                setEpqH(1);
                setEpqS(45);
              }}
              className="rounded-full bg-[#F2EDE6] dark:bg-[#1E222B] px-3 py-1.5 text-xs font-semibold cursor-pointer"
            >
              Reset
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            <NumberField label="Annual Demand (D)" value={epqD} onChange={setEpqD} min={1} step={1000} />
            <NumberField label="Days / Year" value={epqDays} onChange={setEpqDays} min={1} step={1} />
            <NumberField label="Prod. Rate (p/day)" value={epqP} onChange={setEpqP} min={1} step={50} />
            <NumberField label="Holding (H $/yr)" value={epqH} onChange={setEpqH} min={0.1} step={0.5} />
            <NumberField label="Setup Cost (S $)" value={epqS} onChange={setEpqS} min={1} step={5} />
          </div>
          {!validEpq ? (
            <div className="rounded-2xl bg-[#FDECEC] dark:bg-[#3A2327] p-4 text-sm text-[#7E2E32] dark:text-[#F8C7C8]">
              Production rate (p = {epqP}/day) must be greater than daily usage rate (u = {epqU.toFixed(1)}/day).
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              <MetricBox label="Daily Usage (u)" value={epqU.toFixed(0)} sub="units/day" tone="neutral" />
              <MetricBox label="Optimal Run (Q_p)" value={Math.round(epqQp).toLocaleString()} sub="units/run" tone="mint" />
              <MetricBox label="Max Inv. (I_max)" value={Math.round(epqImax).toLocaleString()} sub="peak units" tone="neutral" />
              <MetricBox label="Min Total Cost" value={`$${Math.round(epqTC).toLocaleString()}`} sub="Carrying + Setup" tone="mint" />
              <MetricBox label="Cycle / Run" value={`${epqCycle.toFixed(0)}d / ${epqRun.toFixed(0)}d`} sub="between / active" tone="neutral" />
            </div>
          )}
        </div>
      )}

      {subTab === 'rop' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-5">
            <div>
              <p className="text-xs font-medium text-[#1E5A3E] dark:text-[#BCEED4]">
                Pre-loaded: Rahim&apos;s Vitamins
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
                Reorder Point (ROP = d × LT)
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <NumberField label="Daily Demand (d)" value={ropD} onChange={setRopD} min={0.1} step={1} />
              <NumberField label="Lead Time (LT days)" value={ropLT} onChange={setRopLT} min={1} step={1} />
            </div>
            <MetricBox
              label="Reorder Point (ROP)"
              value={`${(ropD * ropLT).toFixed(0)} units`}
              sub="Place a new order when stock reaches this level"
              tone="mint"
            />
          </div>

          <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-5">
            <div>
              <p className="text-xs font-medium text-[#1E5A3E] dark:text-[#BCEED4]">
                Perishables Model
              </p>
              <h3 className="mt-1 text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
                Single-Period Service Level
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <NumberField label="Shortage Cost (C_s $)" value={spCs} onChange={setSpCs} min={0.01} step={0.05} />
              <NumberField label="Excess Cost (C_e $)" value={spCe} onChange={setSpCe} min={0.01} step={0.05} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <MetricBox
                label="Optimal Service Level"
                value={`${(spSL * 100).toFixed(0)}%`}
                sub="C_s / (C_s + C_e)"
                tone="mint"
              />
              <MetricBox
                label="Stockout Risk"
                value={`${((1 - spSL) * 100).toFixed(0)}%`}
                sub="1.00 − Service Level"
                tone="neutral"
              />
            </div>
          </div>
        </div>
      )}

      {subTab === 'wastes' && (
        <div className="rounded-[26px] bg-white dark:bg-[#161920] border border-black/[0.06] dark:border-white/[0.08] p-6 space-y-4">
          <div>
            <h3 className="text-lg font-bold text-[#171717] dark:text-[#F3F4F6]">
              Ohno&apos;s Original 7 Wastes vs. Lean&apos;s 8 Wastes
            </h3>
            <p className="text-xs text-[#6B675F] dark:text-[#9CA3AF] mt-1">
              Waste represents unproductive resources. Inventory is an idle resource that takes up floor space and adds cost.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-black/[0.08] dark:border-white/[0.1] text-left text-xs text-[#6B675F] dark:text-[#9CA3AF]">
                  <th className="py-2.5 pr-3">#</th>
                  <th className="py-2.5 px-3">Ohno&apos;s 7 Wastes</th>
                  <th className="py-2.5 px-3">Lean&apos;s 8 Wastes (Expanded)</th>
                  <th className="py-2.5 pl-3">Simple Example</th>
                </tr>
              </thead>
              <tbody>
                {WASTES_DATA.map((w) => (
                  <tr
                    key={w.num}
                    className={`border-b border-black/[0.05] dark:border-white/[0.06] align-top ${
                      w.num === 8 ? 'bg-[#E6FAEF]/70 dark:bg-[#1D352B]/50' : ''
                    }`}
                  >
                    <td className="py-3 pr-3 font-mono font-semibold tabular-nums">{w.num}</td>
                    <td className="py-3 px-3 font-semibold text-[#171717] dark:text-[#F3F4F6]">
                      {w.ohno}
                    </td>
                    <td className="py-3 px-3 text-[#45433F] dark:text-[#CBD5E1]">{w.lean}</td>
                    <td className="py-3 pl-3 text-[#52504C] dark:text-[#A1A7B3]">{w.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

/* Shared tiny input & metric helpers */
function NumberField({
  label,
  value,
  onChange,
  min = 0,
  step = 1,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
  min?: number;
  step?: number;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[11px] font-medium text-[#6B675F] dark:text-[#9CA3AF] truncate">
        {label}
      </span>
      <input
        type="number"
        min={min}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full rounded-xl bg-[#FAF8F5] dark:bg-[#111419] border border-black/[0.08] dark:border-white/[0.1] px-3 py-2 font-mono text-sm font-semibold tabular-nums text-[#171717] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#171717]/20 dark:focus:ring-white/25"
      />
    </label>
  );
}

function MetricBox({
  label,
  value,
  sub,
  tone,
}: {
  label: string;
  value: string;
  sub: string;
  tone: 'neutral' | 'peach' | 'coral' | 'mint' | 'lavender';
}) {
  const bg =
    tone === 'peach'
      ? 'bg-[#FEF2E2] dark:bg-[#382B1E]'
      : tone === 'coral'
        ? 'bg-[#FDECEC] dark:bg-[#3A2327]'
        : tone === 'mint'
          ? 'bg-[#E6FAEF] dark:bg-[#1D352B]'
          : tone === 'lavender'
            ? 'bg-[#F0ECFE] dark:bg-[#28233D]'
            : 'bg-[#FAF8F5] dark:bg-[#111419]';
  return (
    <div className={`rounded-2xl ${bg} p-3.5 flex flex-col justify-between`}>
      <span className="text-[11px] font-medium text-[#52504C] dark:text-[#B9BFC9]">{label}</span>
      <span className="mt-1 font-mono text-lg font-bold tabular-nums text-[#171717] dark:text-white">
        {value}
      </span>
      <span className="mt-0.5 text-[11px] text-[#6B675F] dark:text-[#9CA3AF] truncate">{sub}</span>
    </div>
  );
}

function GaugeRow({ label, value }: { label: string; value: number }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-xs font-semibold text-[#171717] dark:text-[#FAF8F5]">
        <span>{label}</span>
        <span className="font-mono tabular-nums">{value.toFixed(1)}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-black/[0.08] dark:bg-white/[0.12]">
        <div
          className="h-full rounded-full bg-[#7A4A16] dark:bg-[#F6D7B0] transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function InteractiveFrameworks({ initialChapter = 'ch2' }: InteractiveFrameworksProps) {
  const [activeTab, setActiveTab] = useState<ChapterId>(initialChapter);

  return (
    <section className="fade-in-up space-y-7">
      <div className="space-y-2 max-w-2xl">
        <div className="flex items-center gap-2 text-xs font-medium text-[#6B675F] dark:text-[#9CA3AF]">
          <span>Hands-On Practice</span>
          <span aria-hidden="true">·</span>
          <span>4 Interactive Operations Tools</span>
        </div>
        <h2 className="text-[clamp(1.85rem,3vw,2.5rem)] font-bold tracking-[-0.025em] leading-[1.15] text-[#171717] dark:text-[#F3F4F6]">
          Interactive Frameworks
        </h2>
        <p className="text-[0.98rem] leading-relaxed text-[#52504C] dark:text-[#A1A7B3]">
          Test every textbook model live—pre-loaded with the exact worked example numbers from your
          study guides.
        </p>
      </div>

      {/* Chapter Studio Tabs */}
      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="Interactive framework tabs"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-[#171717] text-[#FAF8F5] dark:bg-[#F3F4F6] dark:text-[#101216]'
                  : 'bg-[#F2EDE6] text-[#45433F] hover:bg-[#E7E0D6] hover:text-[#171717] dark:bg-[#181B22] dark:text-[#B9BFC9] dark:hover:text-white'
              }`}
            >
              {tab.short}
            </button>
          );
        })}
      </div>

      {/* Active Simulator */}
      <div>
        {activeTab === 'ch1' && <ProcessLayoutMatcher />}
        {activeTab === 'ch2' && <CapacityStudio />}
        {activeTab === 'ch3' && <ProjectMgmtStudio />}
        {activeTab === 'ch4' && <InventoryLeanStudio />}
      </div>
    </section>
  );
}
