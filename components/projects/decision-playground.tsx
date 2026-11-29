"use client";

import { LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";

import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { CaseStudyReveal } from "@/components/projects/case-study-reveal";
import { cn } from "@/lib/utils";

/**
 * The cloud-provider example from the Decision Companion Engine repo, scored with the same
 * rules as the Python engine: hard limits first, min-max normalization over the options that
 * survive, weights rescaled to sum to 1, utilities and scores rounded to 6 decimals, dense ranking with a
 * 1e-6 tie tolerance and A–Z ordering for ties.
 */

type CriterionKey = "cost_per_month" | "latency_ms" | "availability_percent" | "region_support_india";
type Criterion = {
  key: CriterionKey;
  label: string;
  goal: "cost" | "benefit" | "boolean";
  color: string;
  limit: { label: string; passes: (value: number | boolean) => boolean };
  format: (value: number | boolean) => string;
};

const EPSILON = 1e-6;
/** The engine rounds utilities and final scores to 6 decimals. */
const round6 = (value: number) => Math.round(value * 1e6) / 1e6;

const criteria: Criterion[] = [
  { key: "cost_per_month", label: "Cost per month", goal: "cost", color: "hsl(var(--info))", limit: { label: "≤ $120", passes: (v) => (v as number) <= 120 + EPSILON }, format: (v) => `$${v}` },
  { key: "latency_ms", label: "Latency", goal: "cost", color: "hsl(var(--accent))", limit: { label: "≤ 100 ms", passes: (v) => (v as number) <= 100 + EPSILON }, format: (v) => `${v} ms` },
  { key: "availability_percent", label: "Availability", goal: "benefit", color: "hsl(var(--success))", limit: { label: "≥ 99.9%", passes: (v) => (v as number) >= 99.9 - EPSILON }, format: (v) => `${v}%` },
  { key: "region_support_india", label: "India region", goal: "boolean", color: "hsl(330 70% 68%)", limit: { label: "must be yes", passes: (v) => v === true }, format: (v) => (v ? "yes" : "no") },
];

const options: { name: string; values: Record<CriterionKey, number | boolean> }[] = [
  { name: "AWS", values: { cost_per_month: 110, latency_ms: 85, availability_percent: 99.95, region_support_india: true } },
  { name: "GCP", values: { cost_per_month: 95, latency_ms: 105, availability_percent: 99.99, region_support_india: true } },
  { name: "Azure", values: { cost_per_month: 130, latency_ms: 90, availability_percent: 99.92, region_support_india: true } },
  { name: "DigitalOcean", values: { cost_per_month: 80, latency_ms: 70, availability_percent: 99.8, region_support_india: false } },
];

const defaultWeights: Record<CriterionKey, number> = { cost_per_month: 4, latency_ms: 3, availability_percent: 2, region_support_india: 1 };
const noLimits: Record<CriterionKey, boolean> = { cost_per_month: false, latency_ms: false, availability_percent: false, region_support_india: false };
const goalHint = { cost: "lower is better", benefit: "higher is better", boolean: "yes is better" } as const;

type Ranked = { name: string; score: number; rank: number; parts: { key: CriterionKey; contribution: number }[] };

function runEngine(weights: Record<CriterionKey, number>, limits: Record<CriterionKey, boolean>) {
  const removed: { name: string; reasons: string[] }[] = [];
  const survivors = options.filter((option) => {
    const reasons = criteria.filter((c) => limits[c.key] && !c.limit.passes(option.values[c.key])).map((c) => `${c.label} ${c.format(option.values[c.key])}, limit ${c.limit.label}`);
    if (reasons.length) removed.push({ name: option.name, reasons });
    return reasons.length === 0;
  });

  const weightSum = criteria.reduce((sum, c) => sum + weights[c.key], 0);
  const utilities = new Map<CriterionKey, Map<string, number>>();
  for (const c of criteria) {
    const values = survivors.map((o) => (c.goal === "boolean" ? (o.values[c.key] ? 1 : 0) : (o.values[c.key] as number)));
    const min = Math.min(...values);
    const max = Math.max(...values);
    utilities.set(c.key, new Map(survivors.map((o, i) => {
      if (c.goal === "boolean") return [o.name, values[i]];
      if (max === min) return [o.name, 1];
      return [o.name, round6(c.goal === "benefit" ? (values[i] - min) / (max - min) : (max - values[i]) / (max - min))];
    })));
  }

  const scored = survivors.map((o) => {
    const parts = criteria.map((c) => ({ key: c.key, contribution: (weights[c.key] / weightSum) * (utilities.get(c.key)?.get(o.name) ?? 0) }));
    return { name: o.name, score: round6(parts.reduce((sum, p) => sum + p.contribution, 0)), parts };
  }).sort((a, b) => b.score - a.score || a.name.toLowerCase().localeCompare(b.name.toLowerCase()));

  let rank = 0;
  let previous = Number.POSITIVE_INFINITY;
  const ranked: Ranked[] = scored.map((o) => {
    if (Math.abs(previous - o.score) > EPSILON) rank += 1;
    previous = o.score;
    return { ...o, rank };
  });
  return { ranked, removed };
}

export function DecisionPlayground({ eyebrow, title, content }: { eyebrow: string; title: string; content: string }) {
  const prefersReducedMotion = useReducedMotion();
  const [weights, setWeights] = useState(defaultWeights);
  const [limits, setLimits] = useState(noLimits);
  const { ranked, removed } = useMemo(() => runEngine(weights, limits), [weights, limits]);
  const weightSum = criteria.reduce((sum, c) => sum + weights[c.key], 0);
  const changed = criteria.some((c) => weights[c.key] !== defaultWeights[c.key] || limits[c.key]);
  const transition = prefersReducedMotion ? { duration: 0 } : { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const };

  return <Section spacing="compact">
    <Container size="content">
      <CaseStudyReveal className="max-w-3xl">
        <p className="type-eyebrow">{eyebrow}</p>
        <h2 className="type-heading mt-3 text-balance">{title}</h2>
        <p className="type-body mt-5 text-lg text-pretty">{content}</p>
      </CaseStudyReveal>

      <CaseStudyReveal className="mt-10">
        <div className="overflow-hidden rounded-2xl border border-border bg-card/60 shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
            <p className="text-sm font-medium">Choosing a cloud provider <span className="text-muted-foreground">· the repo&rsquo;s sample decision</span></p>
            <button type="button" onClick={() => { setWeights(defaultWeights); setLimits(noLimits); }} disabled={!changed} className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-40">
              <RotateCcw className="size-3.5" aria-hidden="true" /> Reset
            </button>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <fieldset className="border-b border-border p-5 sm:p-6 lg:border-b-0 lg:border-r">
              <legend className="sr-only">Weights and hard limits</legend>
              <p className="type-label">Weights and limits</p>
              <ul className="mt-4 space-y-5">
                {criteria.map((c) => {
                  const id = `weight-${c.key}`;
                  return <li key={c.key}>
                    <div className="flex items-baseline justify-between gap-3">
                      <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium"><span aria-hidden="true" className="size-2.5 rounded-sm" style={{ backgroundColor: c.color }} />{c.label}</label>
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">{Math.round((weights[c.key] / weightSum) * 100)}%</span>
                    </div>
                    <p className="mt-0.5 pl-[1.125rem] font-mono text-[0.6875rem] text-muted-foreground/80">{c.key} · {goalHint[c.goal]}</p>
                    <div className="mt-2 flex items-center gap-3 pl-[1.125rem]">
                      <input id={id} type="range" min={1} max={10} step={1} value={weights[c.key]} onChange={(e) => setWeights((w) => ({ ...w, [c.key]: Number(e.target.value) }))} aria-valuetext={`${weights[c.key]} of 10, ${Math.round((weights[c.key] / weightSum) * 100)} percent of the score`} className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-muted accent-[var(--slider)]" style={{ ["--slider" as string]: c.color }} />
                      <button type="button" aria-pressed={limits[c.key]} onClick={() => setLimits((l) => ({ ...l, [c.key]: !l[c.key] }))} className={cn("shrink-0 rounded-full border px-2.5 py-1 font-mono text-[0.6875rem] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent", limits[c.key] ? "border-accent/50 bg-accent/15 text-accent" : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground")}>
                        <span className="sr-only">Hard limit for {c.label}: </span>{c.limit.label}
                      </button>
                    </div>
                  </li>;
                })}
              </ul>
              <p className="mt-6 text-xs leading-5 text-muted-foreground">Sliders set how much each criterion counts. The pills are hard limits: an option that breaks one is removed <em>before</em> anything is scored.</p>
            </fieldset>

            <div className="p-5 sm:p-6" aria-live="polite">
              <div className="flex items-baseline justify-between gap-3">
                <p className="type-label">Ranking</p>
                <p className="font-mono text-xs text-muted-foreground">{options.length} in · {removed.length} removed · {ranked.length} ranked</p>
              </div>
              <LayoutGroup>
                <ol className="mt-4 space-y-3">
                  {ranked.map((o) => <motion.li key={o.name} layout={prefersReducedMotion ? false : "position"} transition={transition} className="rounded-xl border border-border bg-background/50 p-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="flex items-baseline gap-2.5"><span className={cn("font-mono text-xs", o.rank === 1 ? "text-accent" : "text-muted-foreground")}>#{o.rank}</span><span className="font-medium">{o.name}</span></p>
                      <p className="font-mono text-sm tabular-nums">{o.score.toFixed(6)}<span className="text-muted-foreground"> / 1</span></p>
                    </div>
                    <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-muted" role="img" aria-label={`${o.name} score parts: ${o.parts.map((p) => `${criteria.find((c) => c.key === p.key)?.label} ${p.contribution.toFixed(3)}`).join(", ")}`}>
                      {o.parts.map((p) => <motion.span key={p.key} initial={false} animate={{ width: `${p.contribution * 100}%` }} transition={transition} className={cn("h-full", p.contribution > 0 && "border-r border-background/70 last:border-r-0")} style={{ backgroundColor: criteria.find((c) => c.key === p.key)?.color }} />)}
                    </div>
                  </motion.li>)}
                </ol>
                {removed.length ? <motion.ul layout={prefersReducedMotion ? false : "position"} transition={transition} className="mt-4 space-y-2 border-t border-dashed border-border pt-4">
                  {removed.map((r) => <li key={r.name} className="flex flex-wrap items-baseline gap-x-2 text-sm"><span className="text-muted-foreground line-through decoration-destructive/60">{r.name}</span><span className="text-xs text-muted-foreground/80">removed: {r.reasons.join("; ")}</span></li>)}
                </motion.ul> : null}
                {ranked.length === 0 ? <p className="mt-4 text-sm text-muted-foreground">Every option broke a limit, so there is nothing to rank. The engine says so instead of guessing.</p> : null}
                {ranked.length === 1 ? <p className="mt-3 text-xs leading-5 text-muted-foreground">With one survivor, every criterion has the same min and max, so the engine gives it full marks. Scores only compare the options that are left.</p> : null}
              </LayoutGroup>
            </div>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">This panel uses the engine&rsquo;s maths, ported to TypeScript for this page. The live demo runs the original Python.</p>
      </CaseStudyReveal>
    </Container>
  </Section>;
}
