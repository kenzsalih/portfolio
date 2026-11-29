"use client";

import { ArrowLeft, ArrowUpRight, CircleHelp, Maximize2, Minimize2, Play, Square, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Container } from "@/components/layout/container";
import { sideQuests, sideQuestZones, type SideQuest } from "@/constants/side-quests";
import { cn } from "@/lib/utils";

type Stage = "start" | "playing" | "picker";

/** The Side Quests page: an intro and a screen-filling player that opens on the game picker. Shown by ViewSlider at /side-quests. */
export function SideQuests() {
  const [selectedId, setSelectedId] = useState(sideQuests[0].id);
  const [stage, setStage] = useState<Stage>("picker");
  const game = sideQuests.find((quest) => quest.id === selectedId) ?? sideQuests[0];

  return <section aria-labelledby="side-quests-heading" className="pb-10 pt-6 sm:pt-8 lg:pb-8">
    <Container size="wide">
      <div className="grid gap-6 lg:grid-cols-[minmax(17rem,21rem)_minmax(0,1fr)] lg:gap-10">
        <div>
          <p className="type-eyebrow mb-3">Side quests</p>
          <h1 id="side-quests-heading" className="type-heading text-balance">Bored? <em className="text-accent">Take a break.</em></h1>
          <p className="type-body mt-3 text-pretty">The things I build when nobody’s asking: one daily word puzzle and three gloriously pointless games. Play them right here.</p>

          <p className="type-caption mt-4 text-pretty">Pick one in the window. Each game has a quick how-to before it starts, and full screen gives it the whole display.</p>
        </div>

        <Player
          game={game}
          stage={stage}
          onPlay={() => setStage("playing")}
          onStop={() => setStage("start")}
          onLeave={() => setStage("picker")}
          onPick={(id) => { setSelectedId(id); setStage("start"); }}
        />
      </div>
    </Container>
  </section>;
}

/**
 * Full screen that always works: the player first fills the browser window, then asks
 * for real full screen on top. If the browser refuses (some embedded browsers do), the
 * window-sized player stays.
 */
function useExpanded(shellRef: React.RefObject<HTMLDivElement | null>) {
  const [expanded, setExpanded] = useState(false);

  const exit = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    setExpanded(false);
  }, []);

  const enter = useCallback(() => {
    setExpanded(true);
    const shell = shellRef.current;
    if (document.fullscreenEnabled && shell?.requestFullscreen) void shell.requestFullscreen().catch(() => {});
  }, [shellRef]);

  useEffect(() => {
    if (!expanded) return;
    const root = document.documentElement;
    root.dataset.gameExpanded = "";
    let wasFullscreen = false;
    const onFullscreenChange = () => {
      if (document.fullscreenElement) wasFullscreen = true;
      else if (wasFullscreen) setExpanded(false);
    };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setExpanded(false); };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    window.addEventListener("keydown", onKey);
    return () => {
      delete root.dataset.gameExpanded;
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      window.removeEventListener("keydown", onKey);
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    };
  }, [expanded]);

  return { expanded, enter, exit };
}

function Player({ game, stage, onPlay, onStop, onLeave, onPick }: {
  game: SideQuest;
  stage: Stage;
  onPlay: () => void;
  onStop: () => void;
  onLeave: () => void;
  onPick: (id: string) => void;
}) {
  const shellRef = useRef<HTMLDivElement>(null);
  const { expanded, enter, exit } = useExpanded(shellRef);
  const [helpOpen, setHelpOpen] = useState(false);
  const playing = stage === "playing";

  useEffect(() => { setHelpOpen(false); }, [game.id, stage]);

  return <div
    ref={shellRef}
    style={{ "--tint": game.tint } as React.CSSProperties}
    className={cn(
      "flex flex-col overflow-hidden bg-card",
      expanded
        ? "fixed inset-0 z-modal h-[100dvh] w-screen"
        : "h-[calc(100svh-6.5rem)] min-h-[28rem] rounded-2xl border border-border shadow-elevated sm:h-[calc(100svh-7.5rem)]",
    )}
  >
    <div className="flex items-center gap-3 border-b border-border bg-muted/70 px-3 py-2">
      {stage !== "picker" ? <button type="button" onClick={onLeave} className="-ml-1 inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md px-2 font-role text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:bg-background/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
        <ArrowLeft className="size-3.5" aria-hidden="true" /> All games
      </button> : null}
      {stage !== "picker" ? <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[hsl(var(--tint))] shadow-[0_0_8px_hsl(var(--tint))]" /> : null}
      <p className="min-w-0 flex-1 truncate font-role text-xs uppercase tracking-[0.14em] text-muted-foreground">
        {stage === "picker" ? <span className="text-foreground">Pick a game</span> : <>{playing ? "Now playing · " : "Selected · "}<span className="text-foreground">{game.title}</span></>}
      </p>
      <div className="flex items-center gap-1">
        {playing ? <BarButton label="How to play" pressed={helpOpen} onClick={() => setHelpOpen((open) => !open)}><CircleHelp className="size-4" aria-hidden="true" /></BarButton> : null}
        {playing ? <BarButton label="Stop game" onClick={onStop}><Square className="size-3.5" aria-hidden="true" /></BarButton> : null}
        {playing || expanded
          ? <BarButton label={expanded ? "Exit full screen" : "Full screen"} onClick={expanded ? exit : enter}>
            {expanded ? <Minimize2 className="size-3.5" aria-hidden="true" /> : <Maximize2 className="size-3.5" aria-hidden="true" />}
          </BarButton>
          : null}
        {stage !== "picker" ? <a href={game.url} target="_blank" rel="noreferrer" aria-label={`Open ${game.title} in a new tab`} title="Open in a new tab" className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-background/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><ArrowUpRight className="size-4" aria-hidden="true" /></a> : null}
      </div>
    </div>

    <div className="relative flex-1 bg-background">
      {playing ? <ScaledFrame key={game.id} game={game} onLeave={onLeave} /> : null}
      {stage === "start" ? <StartScreen game={game} onPlay={onPlay} /> : null}
      {stage === "picker" ? <GamePicker onPick={onPick} /> : null}
      {playing && helpOpen ? <HelpPanel game={game} onClose={() => setHelpOpen(false)} /> : null}
    </div>
  </div>;
}

/** Below this width the games switch to their phone layouts. */
const PHONE_BREAKPOINT = 640;

/**
 * Renders the game at a size it fits without scrolling, then scales it down to the box.
 * Games that need more height than the screen has get drawn larger and shrunk, rather
 * than cropped behind an inner scrollbar.
 */
function fitGame(fit: SideQuest["fit"], width: number, height: number) {
  const need = width >= PHONE_BREAKPOINT ? fit.desktop : fit.phone;
  const scale = need ? Math.min(1, height / need) : 1;
  return { scale, width: width / scale, height: height / scale };
}

/**
 * None of the games reload their own page, so a second page load in the frame means the
 * player followed a link out of the game (the arcade's Back button, say). We take them to
 * our own picker instead, which lists every side quest.
 */
function ScaledFrame({ game, onLeave }: { game: SideQuest; onLeave: () => void }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const loadsRef = useRef(0);
  const [box, setBox] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    const element = boxRef.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width > 0 && height > 0) setBox({ width, height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const layout = box ? fitGame(game.fit, box.width, box.height) : null;

  const onLoad = () => {
    loadsRef.current += 1;
    if (loadsRef.current > 1) onLeave();
    else frameRef.current?.focus();
  };

  return <div ref={boxRef} className="absolute inset-0 overflow-hidden">
    {layout ? <iframe
      ref={frameRef}
      src={game.url}
      title={`${game.title}, playable game`}
      allow="fullscreen; autoplay"
      onLoad={onLoad}
      className="absolute left-0 top-0 origin-top-left border-0"
      style={{ width: layout.width, height: layout.height, transform: layout.scale < 1 ? `scale(${layout.scale})` : undefined }}
    /> : null}
  </div>;
}

function HowToList({ game, className }: { game: SideQuest; className?: string }) {
  return <ol className={cn("flex flex-col gap-2 text-left", className)}>
    {game.howTo.map((step, index) => <li key={step} className="flex gap-2.5 text-sm leading-5 text-muted-foreground">
      <span aria-hidden="true" className="mt-px font-role text-xs text-[hsl(var(--tint))]">{index + 1}</span>
      <span className="text-pretty">{step}</span>
    </li>)}
  </ol>;
}

function StartScreen({ game, onPlay }: { game: SideQuest; onPlay: () => void }) {
  const zone = sideQuestZones.find((item) => item.id === game.zone);
  return <div className="absolute inset-0 overflow-y-auto">
    <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[hsl(var(--tint)/0.14)] blur-3xl" />
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(hsl(var(--foreground))_1px,transparent_1px)] [background-size:18px_18px]" />
    <div className="relative flex min-h-full flex-col items-center justify-center px-6 py-6 text-center">
      <p className="font-role text-xs uppercase tracking-[0.2em] text-[hsl(var(--tint))]">{zone?.label}</p>
      <p className="type-display mt-3 max-w-[14ch] text-balance text-4xl sm:text-5xl">{game.title}</p>
      <p className="type-body mt-3 max-w-md text-pretty">{game.tagline}</p>
      <button type="button" onClick={onPlay} className="mt-5 inline-flex h-12 items-center gap-2 rounded-lg bg-accent px-6 text-base font-medium text-accent-foreground shadow-soft transition-[transform,background-color,box-shadow] duration-base ease-out-expo hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background">
        <Play className="size-4 fill-current" aria-hidden="true" /> Press start
      </button>
      <div className="mt-5 w-full max-w-md rounded-xl border border-border bg-card/70 p-4 backdrop-blur-sm">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="font-role text-[0.7rem] uppercase tracking-[0.16em] text-foreground">How to play</p>
          <ul className="flex flex-wrap gap-1.5" aria-label="Controls">
            {game.controls.map((control) => <li key={control} className="rounded-md border border-border bg-background/60 px-2 py-0.5 font-role text-[0.65rem] text-muted-foreground">{control}</li>)}
          </ul>
        </div>
        <HowToList game={game} />
      </div>
    </div>
  </div>;
}

function HelpPanel({ game, onClose }: { game: SideQuest; onClose: () => void }) {
  return <div role="dialog" aria-label={`How to play ${game.title}`} className="absolute right-3 top-3 z-10 w-[min(22rem,calc(100%-1.5rem))] rounded-xl border border-border bg-card/95 p-4 shadow-elevated backdrop-blur-sm">
    <div className="mb-3 flex items-center justify-between gap-2">
      <p className="font-role text-[0.7rem] uppercase tracking-[0.16em] text-foreground">How to play</p>
      <button type="button" onClick={onClose} aria-label="Close how to play" className="inline-flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-background/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"><X className="size-4" aria-hidden="true" /></button>
    </div>
    <HowToList game={game} />
  </div>;
}

/** The player's home screen: every side quest, grouped. Picking one opens its how-to first. */
function GamePicker({ onPick }: { onPick: (id: string) => void }) {
  return <div className="absolute inset-0 overflow-y-auto">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(hsl(var(--foreground))_1px,transparent_1px)] [background-size:18px_18px]" />
    <div className="relative mx-auto flex min-h-full w-full max-w-3xl flex-col justify-center gap-4 px-4 py-4 sm:gap-6 sm:px-8 sm:py-7">
      <p className="type-display text-center text-2xl sm:text-4xl">Pick a side quest.</p>
      {sideQuestZones.map((zone) => {
        const quests = sideQuests.filter((quest) => quest.zone === zone.id);
        return <div key={zone.id}>
          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
            <p className="font-role text-[0.7rem] uppercase tracking-[0.16em] text-foreground">{zone.label}</p>
            <p className="type-caption">{zone.note}</p>
          </div>
          <div className={cn("grid gap-3", quests.length > 1 && "sm:grid-cols-3")}>
            {quests.map((quest) => <PickerCard key={quest.id} quest={quest} onPick={() => onPick(quest.id)} />)}
          </div>
        </div>;
      })}
    </div>
  </div>;
}

function PickerCard({ quest, onPick }: { quest: SideQuest; onPick: () => void }) {
  return <button
    type="button"
    onClick={onPick}
    style={{ "--tint": quest.tint } as React.CSSProperties}
    className="group flex h-full flex-col gap-1.5 rounded-xl border border-border bg-card/70 px-3.5 py-3 text-left sm:p-4 transition-[border-color,background-color,transform] duration-base ease-out-expo hover:-translate-y-0.5 hover:border-[hsl(var(--tint)/0.5)] hover:bg-[hsl(var(--tint)/0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
  >
    <span className="flex items-center gap-2.5">
      <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[hsl(var(--tint))] shadow-[0_0_8px_hsl(var(--tint))]" />
      <span className="min-w-0 flex-1 text-sm font-medium text-foreground">{quest.title}</span>
      <Play className="size-3.5 shrink-0 fill-current text-muted-foreground transition-colors group-hover:text-[hsl(var(--tint))]" aria-hidden="true" />
    </span>
    <span className="text-pretty text-[0.8rem] leading-5 text-muted-foreground">{quest.tagline}</span>
  </button>;
}

function BarButton({ label, onClick, pressed, children }: { label: string; onClick: () => void; pressed?: boolean; children: React.ReactNode }) {
  return <button type="button" onClick={onClick} aria-label={label} aria-pressed={pressed} title={label} className={cn("inline-flex size-8 items-center justify-center rounded-md transition-colors hover:bg-background/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent", pressed ? "bg-background/60 text-foreground" : "text-muted-foreground")}>{children}</button>;
}
