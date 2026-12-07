import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowRight,
  CloudOff,
  Database,
  KeyRound,
  Link2,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KubeSignal — Cluster connection status" },
      {
        name: "description",
        content: "Check Kubernetes connection readiness and review live cluster diagnostics when a trusted bridge is configured.",
      },
      { property: "og:title", content: "KubeSignal — Cluster connection status" },
      {
        property: "og:description",
        content: "A Kubernetes operations workspace with clear connection and diagnostic status.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [setupOpen, setSetupOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-3 px-5 md:px-8">
          <a href="#overview" aria-label="KubeSignal overview" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Activity size={19} strokeWidth={2.25} />
            </span>
            <span>
              <span className="block font-mono text-[12px] font-bold text-foreground">KUBESIGNAL</span>
              <span className="mt-0.5 block text-[10px] text-muted-foreground">Cluster operations</span>
            </span>
          </a>
          <div className="ml-auto flex items-center gap-3">
            <span role="status" className="inline-flex items-center gap-2 rounded-full border border-warning/30 bg-warning/10 px-2.5 py-1.5 text-[11px] font-semibold text-warning">
              <span className="h-1.5 w-1.5 rounded-full bg-warning" />
              Not connected
            </span>
            <Button variant="outline" size="sm" onClick={() => setSetupOpen(true)}>
              <Link2 />
              <span className="hidden sm:inline">Bridge setup</span>
              <span className="sm:hidden">Setup</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-[1440px] lg:grid-cols-[224px_minmax(0,1fr)]">
        <aside className="hidden flex-col border-r border-sidebar-border bg-sidebar px-3 py-6 lg:flex">
          <div>
            <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              Workspace
            </p>
            <nav aria-label="Workspace" className="space-y-1">
              <a href="#overview" aria-current="page" className="flex items-center gap-3 rounded-md bg-sidebar-accent px-3 py-2.5 text-[12px] font-semibold text-sidebar-accent-foreground">
                <Activity size={15} className="text-sidebar-primary" />
                Overview
              </a>
              <a href="#connection" className="flex items-center gap-3 rounded-md px-3 py-2.5 text-[12px] text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground">
                <Link2 size={15} />
                Connection
              </a>
              <a href="#live-data" className="flex items-center gap-3 rounded-md px-3 py-2.5 text-[12px] text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground">
                <Database size={15} />
                Diagnostics
              </a>
            </nav>
          </div>

          <div className="mt-auto border-t border-sidebar-border pt-5">
            <p className="px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
              Current connection
            </p>
            <div className="mt-3 flex items-center gap-3 rounded-md px-3 py-2.5">
              <CloudOff size={16} className="shrink-0 text-warning" />
              <span className="text-[12px] font-medium text-sidebar-foreground">Not connected</span>
            </div>
          </div>
        </aside>

        <main id="overview" className="min-w-0 px-5 py-7 md:px-8 md:py-9">
          <div className="mx-auto max-w-[1120px]">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="mb-2 text-[11px] font-medium text-muted-foreground">Workspace / Overview</p>
                <h1 className="text-[28px] font-semibold leading-tight text-foreground md:text-[32px]">
                  Cluster overview
                </h1>
                <p className="mt-2 max-w-[620px] text-[13px] leading-5 text-muted-foreground">
                  No live cluster is connected to this workspace.
                </p>
              </div>
              <Button variant="outline" onClick={() => setSetupOpen(true)}>
                <Link2 />
                Review bridge setup
              </Button>
            </div>

            <section id="connection" aria-labelledby="connection-heading" className="mt-8 flex gap-4 border-y border-border bg-card/60 px-4 py-5 md:px-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-warning/10 text-warning">
                <CloudOff size={18} />
              </span>
              <div className="min-w-0">
                <h2 id="connection-heading" className="text-[13px] font-semibold text-card-foreground">
                  Connection unavailable
                </h2>
                <p className="mt-1 max-w-[760px] text-[12px] leading-5 text-muted-foreground">
                  No server-side SSH bridge is configured. This app has not contacted a host, and this page does not collect or store root passwords.
                </p>
              </div>
            </section>

            <section id="live-data" aria-labelledby="live-data-heading" className="mt-9">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                    Cluster snapshot
                  </p>
                  <h2 id="live-data-heading" className="mt-1 text-[17px] font-semibold text-foreground">
                    Live diagnostics
                  </h2>
                </div>
                <span className="rounded-full border border-border px-2.5 py-1 text-[10px] font-semibold text-muted-foreground">
                  Unavailable
                </span>
              </div>

              <div className="mt-5 flex min-h-[260px] flex-col items-center justify-center border border-dashed border-border bg-card px-6 py-10 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <Database size={21} />
                </span>
                <h3 className="mt-4 text-[15px] font-semibold text-card-foreground">
                  No live cluster data
                </h3>
                <p className="mt-2 max-w-[520px] text-[12px] leading-5 text-muted-foreground">
                  Health, workloads, and incidents will remain unavailable until the bridge returns a verified diagnostic snapshot. No sample results are shown.
                </p>
                <Button variant="outline" className="mt-5" onClick={() => setSetupOpen(true)}>
                  Review bridge requirements
                  <ArrowRight />
                </Button>
              </div>
            </section>

            <section aria-label="Access and repair status" className="mt-9 grid gap-8 border-t border-border py-7 md:grid-cols-2 md:gap-12">
              <div>
                <div className="flex items-center gap-2">
                  <ShieldAlert size={16} className="text-primary" />
                  <h2 className="text-[13px] font-semibold text-foreground">Access status</h2>
                </div>
                <dl className="mt-4 divide-y divide-border">
                  <StatusRow label="Host contacted" value="No" />
                  <StatusRow label="Credentials collected" value="No" />
                  <StatusRow label="Diagnostic snapshot" value="None" />
                </dl>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <Wrench size={16} className="text-muted-foreground" />
                  <h2 className="text-[13px] font-semibold text-foreground">Repair actions</h2>
                </div>
                <p className="mt-4 text-[12px] leading-5 text-muted-foreground">
                  Automatic repair is unavailable without verified live findings and a separate approval step. No changes have been made to a server.
                </p>
                <div className="mt-4 inline-flex items-center gap-2 border-l-2 border-border pl-3 text-[11px] font-medium text-muted-foreground">
                  <KeyRound size={14} />
                  Repair execution disabled
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      <Dialog open={setupOpen} onOpenChange={setSetupOpen}>
        <DialogContent className="max-w-[560px]">
          <DialogHeader>
            <div className="mb-1 flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
              <Link2 size={17} />
            </div>
            <DialogTitle>Bridge details required</DialogTitle>
            <DialogDescription className="leading-5">
              Live checks cannot start until this workspace is connected to a server-side SSH bridge. The previous password form has been removed; no connection attempt was made.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 border-y border-border py-4">
            <p className="text-[11px] font-semibold text-card-foreground">To wire read-only checks, provide:</p>
            <ul className="space-y-2 text-[11px] leading-5 text-muted-foreground">
              <li>• The bridge address and request method</li>
              <li>• The exact request and response format, including error responses</li>
              <li>• How the bridge authenticates this app and verifies SSH host keys</li>
            </ul>
          </div>

          <p className="text-[11px] leading-5 text-muted-foreground">
            Do not share passwords, private keys, or access tokens in chat. If the bridge needs a secret, provide its name only; the secret itself belongs in the project’s secure settings.
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSetupOpen(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function StatusRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5 text-[11px]">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-medium text-card-foreground">{value}</dd>
    </div>
  );
}
