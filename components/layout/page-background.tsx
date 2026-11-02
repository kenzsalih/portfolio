import { AmbientGlow, NoiseOverlay, SoftGrid } from "@/components/shared/backgrounds";

export function PageBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="absolute inset-x-0 top-0 h-[42rem] bg-[radial-gradient(ellipse_at_top,hsl(var(--accent)/0.075),transparent_62%)]" />
      <SoftGrid className="opacity-50" />
      <AmbientGlow className="top-[-12rem] h-[32rem] w-[32rem] opacity-70" />
      <div className="absolute right-[-14rem] top-[28rem] h-80 w-80 rounded-full bg-accent/[0.035] blur-3xl" />
      <NoiseOverlay />
    </div>
  );
}
