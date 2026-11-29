"use client";

import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, Download, GraduationCap } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Container } from "@/components/layout/container";
import { CaseStudyReveal } from "@/components/projects/case-study-reveal";
import { easing } from "@/constants/design-tokens";
import { resumePdfHref } from "@/constants/navigation";
import {
  certifications, education, experience, levels, projectEntries, proofs, resumeUpdated, roles, skillGroups,
  type Entry, type ProofId, type RoleId, type Skill,
} from "@/constants/resume";
import { cn } from "@/lib/utils";

const isRole = (value: string | null): value is RoleId => roles.some(({ id }) => id === value);
const levelValue = (skill: Skill) => levels.find(({ level }) => level === skill.level)?.value ?? 1;
const proofTitle = (id: ProofId) => proofs.find((proof) => proof.id === id)?.title ?? id;

/** What the reader is pointing at: a skill (lights up its proof) or a project (lights up its skills). */
type Focus = { kind: "skill"; name: string; proof: ProofId[] } | { kind: "proof"; id: ProofId } | null;

export function ResumeView() {
  const [role, setRole] = useState<RoleId>("fullstack");
  const [focus, setFocus] = useState<Focus>(null);
  const reduced = useReducedMotion();

  // A shared link like /resume?role=mobile opens on that lens.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("role");
    if (isRole(fromUrl)) setRole(fromUrl);
  }, []);

  const chooseRole = useCallback((next: RoleId) => {
    setRole(next);
    const url = new URL(window.location.href);
    url.searchParams.set("role", next);
    window.history.replaceState(window.history.state, "", url);
  }, []);

  const current = roles.find(({ id }) => id === role) ?? roles[0];

  return <article aria-labelledby="resume-heading" className="pb-24 sm:pb-32">
    <LayoutGroup>
      <ResumeHeader role={role} onRole={chooseRole} summary={current.summary} label={current.label} reduced={!!reduced} />
      <SkillsSection role={role} focus={focus} onFocus={setFocus} reduced={!!reduced} />
      <ExperienceSection role={role} roleLabel={current.label} reduced={!!reduced} />
      <EducationSection />
      <DownloadSection />
    </LayoutGroup>
  </article>;
}

function ResumeHeader({ role, onRole, summary, label, reduced }: { role: RoleId; onRole: (role: RoleId) => void; summary: string; label: string; reduced: boolean }) {
  return <section className="pt-12 sm:pt-20">
    <Container size="content">
      <CaseStudyReveal>
        <p className="type-eyebrow">Resume</p>
        <h1 id="resume-heading" className="type-display mt-4 text-balance">Kenz Salih</h1>
        <p className="mt-3 text-sm text-muted-foreground">Riffa, Bahrain · Open to full-time roles and freelance projects</p>
      </CaseStudyReveal>

      <CaseStudyReveal className="mt-12 sm:mt-16">
        <p id="lens-label" className="type-label">Read this resume as a</p>
        <div role="radiogroup" aria-labelledby="lens-label" className="mt-4 inline-flex flex-wrap gap-1 rounded-xl border border-border bg-card/60 p-1 backdrop-blur-sm">
          {roles.map((item) => {
            const active = item.id === role;
            return <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onRole(item.id)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
                event.preventDefault();
                const index = roles.findIndex(({ id }) => id === role);
                const next = roles[(index + (event.key === "ArrowRight" ? 1 : roles.length - 1)) % roles.length];
                onRole(next.id);
                (event.currentTarget.parentElement?.querySelectorAll("button")[roles.indexOf(next)] as HTMLButtonElement | undefined)?.focus();
              }}
              tabIndex={active ? 0 : -1}
              className={cn("relative rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-base", active ? "text-accent-foreground" : "text-muted-foreground hover:text-foreground")}
            >
              {active ? <motion.span layoutId="resume-lens" aria-hidden="true" className="absolute inset-0 rounded-lg bg-accent shadow-soft" transition={reduced ? { duration: 0 } : { duration: 0.4, ease: easing.outExpo }} /> : null}
              <span className="relative">{item.label}</span>
            </button>;
          })}
        </div>

        <div className="mt-8 min-h-[7.5rem] max-w-2xl sm:min-h-[6rem]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={role}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: easing.outExpo }}
              className="font-display text-2xl leading-snug text-foreground sm:text-3xl"
            >
              <span className="sr-only">{label}: </span>{summary}
            </motion.p>
          </AnimatePresence>
        </div>
      </CaseStudyReveal>
    </Container>
  </section>;
}

function SkillsSection({ role, focus, onFocus, reduced }: { role: RoleId; focus: Focus; onFocus: (focus: Focus) => void; reduced: boolean }) {
  // Groups and skills that matter for the chosen role move to the top; the rest stay, dimmed.
  const groups = useMemo(() => skillGroups
    .map((group, index) => {
      const skills = [...group.skills].sort((a, b) => Number(b.roles.includes(role)) - Number(a.roles.includes(role)) || levelValue(b) - levelValue(a));
      return { ...group, index, skills, relevant: skills.filter((skill) => skill.roles.includes(role)).length };
    })
    .sort((a, b) => b.relevant - a.relevant || a.index - b.index), [role]);

  const litProofs: ProofId[] = focus?.kind === "skill" ? focus.proof : focus?.kind === "proof" ? [focus.id] : [];

  return <section aria-labelledby="skills-heading" className="pt-20 sm:pt-28">
    <Container size="content">
      <CaseStudyReveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="type-eyebrow">Skills</p>
          <h2 id="skills-heading" className="type-heading mt-4 text-balance">What I work with, <em className="text-accent">and where it shows.</em></h2>
          <p className="type-body mt-4 max-w-xl">Levels are my own rating. Point at or tap a skill to see the projects that prove it<span className="hidden lg:inline">, or point at a project to see what it was built with</span>.</p>
        </div>
        <LevelLegend />
      </CaseStudyReveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
        <div className="space-y-12" onMouseLeave={() => onFocus(null)}>
          {groups.map((group) => <motion.div key={group.label} layout={reduced ? false : "position"} transition={{ duration: 0.5, ease: easing.outExpo }}>
            <h3 className="type-label">{group.label}</h3>
            <ul className="mt-3 divide-y divide-border border-y border-border">
              {group.skills.map((skill) => <SkillRow key={skill.name} skill={skill} role={role} focus={focus} onFocus={onFocus} reduced={reduced} />)}
            </ul>
          </motion.div>)}
        </div>

        <aside aria-label="Projects behind these skills" className="hidden lg:block">
          <div className="sticky top-28" onMouseLeave={() => onFocus(null)}>
            <p className="type-label">Built in</p>
            <ul className="mt-3 space-y-3">
              {proofs.map((proof) => {
                const lit = litProofs.includes(proof.id);
                const dim = litProofs.length > 0 && !lit;
                return <li key={proof.id}>
                  <Link
                    href={proof.href}
                    onMouseEnter={() => onFocus({ kind: "proof", id: proof.id })}
                    onFocus={() => onFocus({ kind: "proof", id: proof.id })}
                    onBlur={() => onFocus(null)}
                    className={cn("group block rounded-xl border p-4 transition-[border-color,background-color,opacity,transform] duration-base ease-out-expo", lit ? "-translate-x-1 border-accent/50 bg-accent/[0.07]" : "border-border bg-card/60", dim && "opacity-40")}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-display text-xl text-foreground">{proof.title}</span>
                      <ArrowUpRight className={cn("size-4 shrink-0 transition-colors", lit ? "text-accent" : "text-muted-foreground")} aria-hidden="true" />
                    </span>
                    <span className="mt-1 block text-xs text-muted-foreground">{proof.kind}</span>
                  </Link>
                </li>;
              })}
            </ul>
          </div>
        </aside>
      </div>
    </Container>
  </section>;
}

function LevelLegend() {
  return <dl className="flex shrink-0 flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground" aria-label="Skill levels">
    {levels.map(({ level, value, note }) => <div key={level} className="flex items-center gap-2" title={note}>
      <dt className="flex gap-0.5" aria-hidden="true">{[1, 2, 3].map((step) => <span key={step} className={cn("h-1.5 w-3 rounded-full", step <= value ? "bg-accent" : "bg-border")} />)}</dt>
      <dd>{level}</dd>
    </div>)}
  </dl>;
}

function SkillRow({ skill, role, focus, onFocus, reduced }: { skill: Skill; role: RoleId; focus: Focus; onFocus: (focus: Focus) => void; reduced: boolean }) {
  const value = levelValue(skill);
  const relevant = skill.roles.includes(role);
  const selected = focus?.kind === "skill" && focus.name === skill.name;
  const lit = selected || (focus?.kind === "proof" && skill.proof.includes(focus.id));
  const dim = focus ? !lit : !relevant;
  const select = () => onFocus({ kind: "skill", name: skill.name, proof: skill.proof });

  return <motion.li layout={reduced ? false : "position"} transition={{ duration: 0.5, ease: easing.outExpo }}>
    <button
      type="button"
      aria-expanded={selected}
      // A tap fires enter and focus before click, so only a real mouse or keyboard focus previews; a tap toggles.
      onPointerEnter={(event) => { if (event.pointerType === "mouse") select(); }}
      onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) select(); }}
      onClick={(event) => { if (event.detail === 0 || !window.matchMedia("(hover: hover)").matches) { if (selected) onFocus(null); else select(); } }}
      className={cn("group grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 py-3.5 text-left transition-opacity duration-base", dim ? "opacity-45" : "opacity-100")}
    >
      <span className={cn("flex min-w-0 items-center gap-2.5 text-[0.95rem] font-medium transition-colors", lit ? "text-accent" : "text-foreground")}>
        <span aria-hidden="true" className={cn("size-1.5 shrink-0 rounded-full transition-colors", relevant ? "bg-accent" : "bg-border")} />
        <span>{skill.name}</span>
      </span>
      <span className="flex items-center gap-3">
        <span className="hidden w-16 text-right text-xs text-muted-foreground sm:block">{skill.level}</span>
        <span className="flex w-24 gap-1 sm:w-32" role="img" aria-label={`${skill.level}, ${value} of 3`}>
          {[1, 2, 3].map((step) => <span key={step} className="h-1.5 flex-1 overflow-hidden rounded-full bg-border">
            {step <= value ? <motion.span
              className="block h-full origin-left rounded-full bg-accent"
              initial={reduced ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 1 }}
              transition={{ duration: 0.5, delay: 0.1 + step * 0.12, ease: easing.outExpo }}
            /> : null}
          </span>)}
        </span>
      </span>
      <AnimatePresence initial={false}>
        {selected ? <motion.span
          key="proof"
          initial={reduced ? false : { height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={reduced ? undefined : { height: 0, opacity: 0 }}
          transition={{ duration: 0.3, ease: easing.outExpo }}
          className="col-span-2 overflow-hidden"
        >
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1 pb-0.5 pl-4 text-xs text-muted-foreground">
            <span className="text-accent sm:hidden">{skill.level} ·</span>
            Proof: {skill.proof.map(proofTitle).join(" · ")}
          </span>
        </motion.span> : null}
      </AnimatePresence>
    </button>
  </motion.li>;
}

function ExperienceSection({ role, roleLabel, reduced }: { role: RoleId; roleLabel: string; reduced: boolean }) {
  return <section aria-labelledby="experience-heading" className="pt-24 sm:pt-32">
    <Container size="content">
      <CaseStudyReveal>
        <p className="type-eyebrow">Experience</p>
        <h2 id="experience-heading" className="type-heading mt-4">{experience.title}</h2>
        <p className="mt-3 text-sm text-muted-foreground">{experience.org} · {experience.period}</p>
        <LensHint roleLabel={roleLabel} />
      </CaseStudyReveal>
      <div className="mt-12 space-y-14 border-l border-border pl-6 sm:pl-10">
        {experience.entries.map((entry) => <EntryBlock key={entry.proof} entry={entry} role={role} reduced={reduced} />)}
      </div>

      <CaseStudyReveal className="mt-24">
        <p className="type-eyebrow">Projects</p>
        <h2 className="type-heading mt-4">Built beyond client work</h2>
      </CaseStudyReveal>
      <div className="mt-12 space-y-14 border-l border-border pl-6 sm:pl-10">
        {projectEntries.map((entry) => <EntryBlock key={entry.proof} entry={entry} role={role} reduced={reduced} />)}
      </div>
    </Container>
  </section>;
}

/** Explains why some points are brighter: they are the ones the role lens picked, moved to the top. */
function LensHint({ roleLabel }: { roleLabel: string }) {
  return <p className="mt-6 flex items-center gap-3 text-xs text-muted-foreground">
    <span aria-hidden="true" className="h-px w-3 bg-accent" />
    <span>Highlighted points matter most to a <span className="text-foreground">{roleLabel.toLowerCase()}</span> and come first. Switch the lens at the top to reorder them.</span>
  </p>;
}

function EntryBlock({ entry, role, reduced }: { entry: Entry; role: RoleId; reduced: boolean }) {
  const bullets = [...entry.bullets].sort((a, b) => Number(b.roles.includes(role)) - Number(a.roles.includes(role)));
  const caseStudy = proofs.find(({ id }) => id === entry.proof)?.href;

  return <CaseStudyReveal className="relative">
    <span aria-hidden="true" className="absolute -left-[calc(1.5rem+4.5px)] top-3 size-2 rounded-full bg-accent ring-4 ring-background sm:-left-[calc(2.5rem+4.5px)]" />
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <h3 className="type-title">{caseStudy ? <Link href={caseStudy} className="transition-colors hover:text-accent">{entry.title}</Link> : entry.title}</h3>
      {entry.period ? <span className="font-mono text-xs text-muted-foreground">{entry.period}</span> : null}
    </div>
    <p className="mt-1 text-sm text-muted-foreground">{entry.subtitle}</p>
    <ul className="mt-5 space-y-3">
      {bullets.map((bullet) => {
        const relevant = bullet.roles.includes(role);
        return <motion.li key={bullet.text} layout={reduced ? false : "position"} transition={{ duration: 0.45, ease: easing.outExpo }} className="flex gap-3 text-[0.95rem] leading-7">
          <span aria-hidden="true" className={cn("mt-[0.7rem] h-px w-3 shrink-0 transition-colors duration-base", relevant ? "bg-accent" : "bg-border")} />
          <span className={cn("transition-colors duration-base", relevant ? "text-foreground" : "text-muted-foreground")}>{bullet.text}</span>
        </motion.li>;
      })}
    </ul>
    <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
      {entry.link ? <a href={entry.link.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-accent">{entry.link.label}<ArrowUpRight className="size-3.5" aria-hidden="true" /></a> : null}
      {caseStudy ? <Link href={caseStudy} className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-accent">Read the case study<ArrowUpRight className="size-3.5" aria-hidden="true" /></Link> : null}
    </div>
  </CaseStudyReveal>;
}

function EducationSection() {
  return <section aria-labelledby="education-heading" className="pt-24 sm:pt-32">
    <Container size="content">
      <CaseStudyReveal>
        <p className="type-eyebrow">Education</p>
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-border bg-card/60 p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
          <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-border bg-background/60 text-accent"><GraduationCap className="size-5" aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <h2 id="education-heading" className="type-title">{education.degree}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{education.school} · {education.detail}</p>
          </div>
          <span className="font-mono text-xs text-muted-foreground">{education.period}</span>
        </div>
      </CaseStudyReveal>

      <CaseStudyReveal className="mt-14">
        <h2 className="type-label">Certifications</h2>
        <ul className="mt-3 divide-y divide-border border-y border-border">
          {certifications.map((certificate) => {
            const body = <>
              <Award className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span className="min-w-0 flex-1">
                <span className="block text-[0.95rem] font-medium text-foreground transition-colors group-hover:text-accent">{certificate.title}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground">{certificate.issuer}{certificate.note ? <> · <span className="text-accent">{certificate.note}</span></> : null}</span>
              </span>
              <span className="flex shrink-0 items-center gap-1.5 font-mono text-xs text-muted-foreground">{certificate.date}{certificate.href ? <ArrowUpRight className="size-3.5" aria-label="Verify certificate" /> : null}</span>
            </>;
            return <li key={certificate.title}>
              {certificate.href
                ? <a href={certificate.href} target="_blank" rel="noreferrer" className="group flex items-start gap-4 py-4">{body}</a>
                : <div className="flex items-start gap-4 py-4">{body}</div>}
            </li>;
          })}
        </ul>
      </CaseStudyReveal>
    </Container>
  </section>;
}

function DownloadSection() {
  return <section aria-labelledby="download-heading" className="pt-24 sm:pt-32">
    <Container size="content">
      <CaseStudyReveal>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 shadow-soft sm:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/[0.08] blur-3xl" />
          <div className="relative flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="download-heading" className="type-heading text-balance">Prefer it on paper?</h2>
              <p className="type-body mt-3 max-w-md">The same resume as a one-column PDF that reads cleanly in applicant tracking systems. Last updated {resumeUpdated}.</p>
            </div>
            <a href={resumePdfHref} download="Kenz-Salih-Resume.pdf" className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-base font-medium text-accent-foreground shadow-soft transition-[transform,background-color,box-shadow] duration-base ease-out-expo hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2">
              <Download className="size-4" aria-hidden="true" />Download PDF
            </a>
          </div>
        </div>
      </CaseStudyReveal>
    </Container>
  </section>;
}
