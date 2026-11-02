import { PageBackground } from "@/components/layout/page-background";
import { Navigation } from "@/components/layout/navigation";
import { ScrollRestoration } from "@/components/shared/scroll-restoration";
import { CustomCursor } from "@/components/shared/custom-cursor";

type AppShellProps = Readonly<{ children: React.ReactNode }>;

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip">
      <ScrollRestoration />
      <CustomCursor />
      <PageBackground />
      <a
        href="#main-content"
        className="fixed left-4 top-4 z-toast -translate-y-20 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <Navigation />
      <main id="main-content" tabIndex={-1} className="relative z-base outline-none">
        {children}
      </main>
    </div>
  );
}
