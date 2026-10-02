import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Bell,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Cloud,
  Command,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  FileCode2,
  Gauge,
  HardDrive,
  Layers3,
  LifeBuoy,
  ListChecks,
  LockKeyhole,
  Menu,
  Network,
  Play,
  Plus,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KubeSignal — Kubernetes operations console" },
      {
        name: "description",
        content:
          "Diagnose Kubernetes incidents safely, preview repairs, and follow precise recovery runbooks.",
      },
      { property: "og:title", content: "KubeSignal — Kubernetes operations console" },
      {
        property: "og:description",
        content: "A safe command center for Kubernetes health, incidents, and recovery.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type NavKey = "Overview" | "Clusters" | "Incidents" | "Runbooks" | "Audit log";

const navItems: { label: NavKey; icon: typeof Activity; count?: string }[] = [
  { label: "Overview", icon: Activity },
  { label: "Clusters", icon: Layers3, count: "03" },
  { label: "Incidents", icon: AlertTriangle, count: "02" },
  { label: "Runbooks", icon: BookOpen },
  { label: "Audit log", icon: ListChecks },
];

const podRows = [
  { name: "checkout-api-6d4f9d7b5f-8bz2r", namespace: "commerce", status: "CrashLoopBackOff", age: "11m", issue: true },
  { name: "checkout-api-6d4f9d7b5f-cf8jw", namespace: "commerce", status: "Running", age: "2d", issue: false },
  { name: "payments-worker-7d7f6b9d8b-2c9xk", namespace: "commerce", status: "Running", age: "2d", issue: false },
  { name: "catalog-sync-5c8c8f7dc9-w5n8p", namespace: "data", status: "Pending", age: "18m", issue: true },
];

const commands = [
  "$ kubectl get nodes",
  "NAME            STATUS   ROLES           AGE   VERSION",
  "control-01      Ready    control-plane   42d   v1.29.3",
  "worker-01       Ready    <none>          42d   v1.29.3",
  "worker-02       Ready    <none>          42d   v1.29.3",
  "",
  "$ kubectl get pods -A --field-selector=status.phase!=Running",
  "NAMESPACE   NAME                               STATUS              RESTARTS",
  "commerce    checkout-api-6d4f9d7b5f-8bz2r     CrashLoopBackOff    18",
  "data        catalog-sync-5c8c8f7dc9-w5n8p       Pending              0",
];

function Index() {
  const [activeNav, setActiveNav] = useState<NavKey>("Overview");
  const [connectionOpen, setConnectionOpen] = useState(false);
  const [manualOpen, setManualOpen] = useState(false);
  const [repairOpen, setRepairOpen] = useState(false);
  const [analysisState, setAnalysisState] = useState<"idle" | "analyzing" | "ready" | "fixed">("idle");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [connected, setConnected] = useState(false);

  const analyze = () => {
    setAnalysisState("analyzing");
    window.setTimeout(() => setAnalysisState("ready"), 900);
  };

  const runRepair = () => {
    setAnalysisState("fixed");
    setRepairOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <aside className={`${mobileNavOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"} fixed inset-y-0 left-0 z-40 flex w-[248px] flex-col border-r border-sidebar-border bg-sidebar transition-transform duration-200 lg:static`}>
          <div className="flex h-[76px] items-center border-b border-sidebar-border px-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-primary text-primary-foreground shadow-[0_0_28px_var(--primary-glow)]">
              <Gauge size={19} strokeWidth={2.5} />
            </div>
            <div className="ml-3">
              <p className="font-mono text-[12px] font-bold tracking-[0.18em] text-sidebar-foreground">KUBESIGNAL</p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">Ops control plane</p>
            </div>
          </div>

          <div className="px-3 pt-6">
            <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Workspace</p>
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      setActiveNav(item.label);
                      setMobileNavOpen(false);
                    }}
                    className={`group flex w-full items-center rounded-[7px] px-3 py-2.5 text-left text-[13px] transition-colors ${isActive ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground"}`}
                  >
                    <Icon size={16} className={isActive ? "text-sidebar-primary" : "text-muted-foreground group-hover:text-sidebar-foreground"} />
                    <span className="ml-3 flex-1">{item.label}</span>
                    {item.count && <span className={`font-mono text-[10px] ${isActive ? "text-sidebar-primary" : "text-muted-foreground"}`}>{item.count}</span>}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-8 px-3">
            <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">Connected clusters</p>
            <button type="button" onClick={() => setActiveNav("Clusters")} className="flex w-full items-center rounded-[7px] bg-sidebar-accent/50 px-3 py-3 text-left">
              <span className="relative flex h-8 w-8 items-center justify-center rounded-md border border-success/30 bg-success/10 text-success"><Cloud size={15} /><span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-success ring-2 ring-sidebar" /></span>
              <span className="ml-3 min-w-0 flex-1"><span className="block truncate text-[12px] font-semibold text-sidebar-foreground">production-eu-west</span><span className="mt-0.5 block text-[10px] text-muted-foreground">3 nodes · healthy</span></span>
              <ChevronRight size={14} className="text-muted-foreground" />
            </button>
            <button type="button" onClick={() => setConnectionOpen(true)} className="mt-2 flex w-full items-center gap-2 rounded-[7px] px-3 py-2 text-[12px] text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"><Plus size={14} /> Add cluster</button>
          </div>

          <div className="mt-auto border-t border-sidebar-border p-4">
            <div className="flex items-center gap-3 rounded-[8px] border border-sidebar-border bg-sidebar-accent/35 p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 font-mono text-[11px] font-bold text-primary">AS</div>
              <div className="min-w-0 flex-1"><p className="truncate text-[12px] font-medium text-sidebar-foreground">Arjun Sasi Kumar</p><p className="mt-0.5 text-[10px] text-muted-foreground">Platform engineer</p></div>
              <button aria-label="Open account menu" type="button" className="text-muted-foreground hover:text-sidebar-foreground"><CircleHelp size={15} /></button>
            </div>
          </div>
        </aside>

        {mobileNavOpen && <button aria-label="Close navigation" type="button" onClick={() => setMobileNavOpen(false)} className="fixed inset-0 z-30 bg-foreground/20 lg:hidden" />}

        <main className="min-w-0 flex-1">
          <header className="flex h-[76px] items-center justify-between border-b border-border bg-background/90 px-5 backdrop-blur md:px-8">
            <div className="flex items-center gap-3"><button aria-label="Open navigation" type="button" onClick={() => setMobileNavOpen(true)} className="text-muted-foreground lg:hidden"><Menu size={20} /></button><div><p className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Clusters / production-eu-west</p><div className="mt-1 flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-success shadow-[0_0_10px_var(--success)]" /><h1 className="text-[15px] font-semibold tracking-tight">Cluster overview</h1><span className="rounded-full border border-success/25 bg-success/10 px-2 py-0.5 text-[10px] font-semibold text-success">HEALTHY · 98%</span></div></div></div>
            <div className="flex items-center gap-2 md:gap-4"><div className="hidden items-center gap-2 rounded-md border border-border bg-muted/30 px-3 py-2 text-[11px] text-muted-foreground md:flex"><Search size={13} /><span>Search anything</span><kbd className="ml-3 rounded border border-border px-1.5 py-0.5 font-mono text-[9px]">⌘ K</kbd></div><button aria-label="Notifications" type="button" className="relative rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground"><Bell size={17} /><span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-warning" /></button><button type="button" onClick={() => setConnectionOpen(true)} className="hidden items-center gap-2 rounded-md border border-primary/40 bg-primary/10 px-3 py-2 text-[11px] font-semibold text-primary transition-colors hover:bg-primary/15 sm:flex"><Zap size={13} /> {connected ? "Connected" : "Connect"}</button></div>
          </header>

          <div className="mx-auto max-w-[1420px] px-5 py-6 md:px-8 md:py-8">
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><div className="mb-2 flex items-center gap-2 text-[11px] text-muted-foreground"><span>Friday, Oct 2, 2026</span><span className="h-1 w-1 rounded-full bg-border" /><span>Last checked 18s ago</span></div><h2 className="text-[28px] font-semibold tracking-[-0.03em] text-foreground md:text-[32px]">Good morning, Arjun.</h2><p className="mt-1 text-[13px] text-muted-foreground">Your production cluster is stable, with two items that need attention.</p></div><button type="button" onClick={analyze} className="inline-flex items-center justify-center gap-2 self-start rounded-md border border-border bg-card px-3.5 py-2.5 text-[12px] font-semibold text-card-foreground transition-colors hover:border-primary/50 hover:bg-accent sm:self-auto"><RefreshCw size={14} className={analysisState === "analyzing" ? "animate-spin" : ""} /> Refresh diagnostics</button></div>

            <section className="grid gap-4 xl:grid-cols-[1.35fr_1fr_1fr]">
              <div className="relative overflow-hidden rounded-[9px] border border-primary/25 bg-card p-5 shadow-[0_16px_45px_var(--panel-shadow)] md:p-6"><div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(ellipse_at_top_right,var(--primary-wash),transparent_68%)] opacity-80" /><div className="relative"><div className="flex items-start justify-between"><div><p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary"><ShieldCheck size={14} /> Cluster health</p><p className="mt-4 text-[46px] font-semibold leading-none tracking-[-0.06em] text-card-foreground">98<span className="text-[22px] text-muted-foreground">%</span></p><p className="mt-2 text-[12px] text-muted-foreground">All critical services operational</p></div><div className="relative flex h-[86px] w-[86px] items-center justify-center rounded-full" style={{ background: "conic-gradient(var(--success) 0deg 353deg, var(--muted) 353deg 360deg)" }}><div className="flex h-[68px] w-[68px] items-center justify-center rounded-full bg-card font-mono text-[11px] text-success">+0.8%</div></div></div><div className="mt-7 grid grid-cols-3 gap-3 border-t border-border pt-4"><Metric label="Nodes" value="3 / 3" icon={Server} tone="success" /><Metric label="Pods" value="42 / 44" icon={Layers3} tone="warning" /><Metric label="Uptime" value="42d 7h" icon={Activity} tone="primary" /></div></div></div>
              <div className="rounded-[9px] border border-border bg-card p-5"><div className="flex items-center justify-between"><p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Workload health</p><Layers3 size={16} className="text-muted-foreground" /></div><div className="mt-5 flex items-end justify-between"><div><p className="text-[30px] font-semibold tracking-[-0.04em] text-card-foreground">42 <span className="text-[13px] font-normal text-muted-foreground">/ 44 pods</span></p><p className="mt-1 text-[11px] text-muted-foreground">96% healthy workloads</p></div><span className="rounded-full bg-warning/10 px-2 py-1 text-[10px] font-semibold text-warning">2 attention</span></div><div className="mt-5 flex h-2 overflow-hidden rounded-full bg-muted"><span className="w-[88%] bg-success" /><span className="w-[7%] bg-warning" /><span className="w-[5%] bg-danger" /></div><div className="mt-4 flex justify-between text-[10px] text-muted-foreground"><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-success" />Running 42</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-warning" />Pending 1</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-danger" />Failing 1</span></div></div>
              <div className="rounded-[9px] border border-border bg-card p-5"><div className="flex items-center justify-between"><p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Resource pressure</p><Cpu size={16} className="text-muted-foreground" /></div><div className="mt-5 space-y-4"><ProgressRow label="CPU requests" value="61%" width="61%" tone="primary" /><ProgressRow label="Memory requests" value="74%" width="74%" tone="warning" /><ProgressRow label="Storage" value="38%" width="38%" tone="success" /></div><p className="mt-5 flex items-center gap-1.5 text-[10px] text-muted-foreground"><CheckCircle2 size={13} className="text-success" /> No resource saturation detected</p></div>
            </section>

            <section className="mt-6 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
              <div className="overflow-hidden rounded-[9px] border border-border bg-card"><div className="flex flex-col justify-between gap-3 border-b border-border px-5 py-4 sm:flex-row sm:items-center"><div><div className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-md bg-danger/10 text-danger"><AlertTriangle size={15} /></span><div><h3 className="text-[13px] font-semibold text-card-foreground">Active incident</h3><p className="mt-0.5 text-[10px] text-muted-foreground">INC-2048 · Detected 11 minutes ago</p></div></div></div><span className="w-fit rounded-full border border-danger/25 bg-danger/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] text-danger">Needs attention</span></div><div className="p-5"><div className="flex flex-col justify-between gap-4 md:flex-row"><div><h4 className="text-[17px] font-semibold tracking-tight text-card-foreground">checkout-api is restarting repeatedly</h4><p className="mt-2 max-w-[580px] text-[12px] leading-5 text-muted-foreground">The pod has restarted 18 times in the last 11 minutes. Initial signals point to a failed readiness probe after a recent deployment.</p></div><div className="flex shrink-0 items-center gap-2 text-[11px] text-muted-foreground"><span className="h-2 w-2 rounded-full bg-danger" />High severity</div></div><div className="mt-5 grid gap-2 border-y border-border py-4 sm:grid-cols-3"><InfoCell label="Namespace" value="commerce" /><InfoCell label="Pod" value="8bz2r" mono /><InfoCell label="First seen" value="11m ago" /></div><div className="mt-5 flex flex-wrap gap-2"><button type="button" onClick={analyze} className="inline-flex items-center gap-2 rounded-md bg-primary px-3.5 py-2.5 text-[11px] font-semibold text-primary-foreground transition-colors hover:bg-primary/90"><Sparkles size={14} /> {analysisState === "analyzing" ? "Analyzing…" : analysisState === "ready" ? "Analysis ready" : analysisState === "fixed" ? "Resolved" : "Analyze issue"}</button><button type="button" onClick={() => setRepairOpen(true)} className="inline-flex items-center gap-2 rounded-md border border-border px-3.5 py-2.5 text-[11px] font-semibold text-card-foreground transition-colors hover:border-primary/50 hover:bg-accent"><Wrench size={14} /> Preview repair</button><button type="button" onClick={() => setManualOpen(true)} className="inline-flex items-center gap-2 rounded-md border border-border px-3.5 py-2.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:border-primary/50 hover:bg-accent hover:text-card-foreground"><BookOpen size={14} /> Manual steps</button></div>{analysisState === "ready" && <div className="mt-4 flex items-start gap-3 rounded-md border border-primary/20 bg-primary/5 p-3 text-[11px] leading-5 text-muted-foreground"><Sparkles size={15} className="mt-0.5 shrink-0 text-primary" /><span><strong className="font-semibold text-card-foreground">Likely cause:</strong> readiness probe is checking port 8080 while the new container listens on 8081. The safest repair is to roll back the deployment to the last healthy revision.</span></div>}{analysisState === "fixed" && <div className="mt-4 flex items-center gap-3 rounded-md border border-success/25 bg-success/10 p-3 text-[11px] text-success"><CheckCircle2 size={15} /> Repair completed in simulation. Verify the replacement pods before closing the incident.</div>}</div></div>
              <div className="rounded-[9px] border border-border bg-card"><div className="flex items-center justify-between border-b border-border px-5 py-4"><div><h3 className="text-[13px] font-semibold text-card-foreground">Operator queue</h3><p className="mt-1 text-[10px] text-muted-foreground">Prioritized from latest scan</p></div><button type="button" aria-label="Open queue" className="text-muted-foreground hover:text-foreground"><ArrowUpRight size={16} /></button></div><div className="divide-y divide-border"><QueueItem number="01" title="Restart loop" detail="checkout-api · commerce" tone="danger" onClick={analyze} /><QueueItem number="02" title="Unschedulable pod" detail="catalog-sync · data" tone="warning" onClick={() => setManualOpen(true)} /><QueueItem number="03" title="Certificate expiry" detail="Ingress · 19 days remaining" tone="success" onClick={() => setActiveNav("Runbooks")} /></div><div className="px-5 py-4"><button type="button" onClick={() => setActiveNav("Incidents")} className="flex w-full items-center justify-center gap-2 rounded-md border border-border py-2.5 text-[11px] font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-card-foreground">View all incidents <ChevronRight size={14} /></button></div></div>
            </section>

            <section className="mt-6 grid gap-5 xl:grid-cols-[1.25fr_0.75fr]">
              <div className="overflow-hidden rounded-[9px] border border-border bg-terminal"><div className="flex items-center justify-between border-b border-terminal-border px-5 py-3.5"><div className="flex items-center gap-2"><Terminal size={15} className="text-primary" /><h3 className="text-[12px] font-semibold text-terminal-foreground">Diagnostic stream</h3><span className="ml-1 flex items-center gap-1.5 rounded-full bg-success/10 px-2 py-0.5 text-[9px] font-semibold text-success"><span className="h-1.5 w-1.5 rounded-full bg-success" /> LIVE</span></div><div className="flex items-center gap-3 text-[10px] text-terminal-muted"><span>read-only</span><button type="button" aria-label="Copy diagnostic stream" className="hover:text-terminal-foreground"><Copy size={13} /></button></div></div><div className="min-h-[280px] overflow-x-auto p-5 font-mono text-[11px] leading-6">{commands.map((command, index) => <div key={`${command}-${index}`} className={command.startsWith("$") ? "text-primary" : command.includes("CrashLoop") || command.includes("Pending") ? "text-warning" : command === "" ? "h-3" : "text-terminal-muted"}><span className="mr-4 select-none text-terminal-gutter">{String(index + 1).padStart(2, "0")}</span>{command || " "}</div>)}<div className="mt-2 flex items-center gap-2 text-terminal-muted"><span className="mr-4 text-terminal-gutter">12</span><span className="inline-block h-3 w-1.5 animate-pulse bg-primary" /></div></div></div>
              <div className="rounded-[9px] border border-border bg-card"><div className="border-b border-border px-5 py-4"><div className="flex items-center justify-between"><h3 className="text-[13px] font-semibold text-card-foreground">Latest activity</h3><button type="button" onClick={() => setActiveNav("Audit log")} className="text-[10px] font-semibold text-primary hover:underline">Open audit log</button></div></div><div className="p-5"><ActivityItem icon={Search} title="Diagnostic scan completed" meta="18 seconds ago · read-only" /><ActivityItem icon={ShieldCheck} title="No security drift found" meta="2 minutes ago · policy scan" /><ActivityItem icon={RefreshCw} title="Deployment checkout-api updated" meta="11 minutes ago · revision 42" /><ActivityItem icon={LockKeyhole} title="Operator session authenticated" meta="Today at 09:41" last /></div></div>
            </section>

            <section className="mt-6 overflow-hidden rounded-[9px] border border-border bg-card"><div className="flex flex-col justify-between gap-3 border-b border-border px-5 py-4 sm:flex-row sm:items-center"><div><h3 className="text-[13px] font-semibold text-card-foreground">Workload watchlist</h3><p className="mt-1 text-[10px] text-muted-foreground">Pods outside their expected operating state</p></div><div className="flex items-center gap-2"><button type="button" className="rounded-md border border-border p-2 text-muted-foreground hover:bg-accent hover:text-foreground" aria-label="Filter watchlist"><Search size={14} /></button><button type="button" className="rounded-md border border-border px-3 py-2 text-[10px] font-semibold text-muted-foreground hover:bg-accent hover:text-foreground">Export <ExternalLink size={12} className="ml-1 inline" /></button></div></div><div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left"><thead className="bg-muted/25 text-[10px] uppercase tracking-[0.12em] text-muted-foreground"><tr><th className="px-5 py-3 font-semibold">Workload</th><th className="px-5 py-3 font-semibold">Namespace</th><th className="px-5 py-3 font-semibold">State</th><th className="px-5 py-3 font-semibold">Age</th><th className="px-5 py-3 font-semibold">Action</th></tr></thead><tbody className="divide-y divide-border">{podRows.map((pod) => <tr key={pod.name} className="text-[11px] transition-colors hover:bg-accent/30"><td className="px-5 py-3.5 font-mono text-card-foreground">{pod.name}</td><td className="px-5 py-3.5 text-muted-foreground">{pod.namespace}</td><td className="px-5 py-3.5"><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold ${pod.issue ? pod.status === "Pending" ? "bg-warning/10 text-warning" : "bg-danger/10 text-danger" : "bg-success/10 text-success"}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{pod.status}</span></td><td className="px-5 py-3.5 text-muted-foreground">{pod.age}</td><td className="px-5 py-3.5"><button type="button" onClick={pod.issue ? analyze : undefined} className="font-semibold text-primary hover:underline">{pod.issue ? "Inspect" : "View"}</button></td></tr>)}</tbody></table></div></section>
          </div>
        </main>
      </div>

      {connectionOpen && <Modal title="Connect a cluster" eyebrow="Secure connection" onClose={() => setConnectionOpen(false)}><div className="mb-5 flex items-start gap-3 rounded-md border border-primary/20 bg-primary/5 p-3 text-[11px] leading-5 text-muted-foreground"><LockKeyhole size={16} className="mt-0.5 shrink-0 text-primary" /><span>Credentials are sent only to a server-side connection bridge. They are never saved in this browser or shown in the activity log.</span></div><form onSubmit={(event) => { event.preventDefault(); setConnected(true); setConnectionOpen(false); }} className="space-y-4"><Field label="Cluster label" placeholder="production-eu-west" /><Field label="SSH host" placeholder="203.0.113.42" /><div className="grid gap-4 sm:grid-cols-2"><Field label="SSH user" placeholder="root" /><Field label="Port" placeholder="22" /></div><div><label className="mb-1.5 block text-[11px] font-medium text-card-foreground">Root password</label><input type="password" autoComplete="new-password" placeholder="Enter only for this session" className="h-10 w-full rounded-md border border-input bg-background px-3 text-[12px] text-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30" /></div><div className="flex justify-end gap-2 pt-2"><button type="button" onClick={() => setConnectionOpen(false)} className="rounded-md border border-border px-3.5 py-2.5 text-[11px] font-semibold text-muted-foreground hover:bg-accent">Cancel</button><button type="submit" className="inline-flex items-center gap-2 rounded-md bg-primary px-3.5 py-2.5 text-[11px] font-semibold text-primary-foreground hover:bg-primary/90"><LockKeyhole size={13} /> Start secure session</button></div></form></Modal>}
      {manualOpen && <Modal title="Manual recovery runbook" eyebrow="INC-2048 · checkout-api" onClose={() => setManualOpen(false)}><div className="space-y-4"><p className="text-[12px] leading-5 text-muted-foreground">Use these commands when you want to review and apply the fix yourself. Nothing runs automatically from this view.</p><RunbookStep n="01" title="Inspect the current deployment" code="kubectl -n commerce describe pod checkout-api-6d4f9d7b5f-8bz2r" /><RunbookStep n="02" title="Compare the probe port" code="kubectl -n commerce get deploy checkout-api -o yaml | grep -A5 readinessProbe" /><RunbookStep n="03" title="Roll back to the last healthy revision" code="kubectl -n commerce rollout undo deploy/checkout-api" /><RunbookStep n="04" title="Confirm recovery" code="kubectl -n commerce rollout status deploy/checkout-api --timeout=120s" /><button type="button" className="mt-2 inline-flex items-center gap-2 rounded-md border border-border px-3.5 py-2.5 text-[11px] font-semibold text-card-foreground hover:bg-accent"><Copy size={13} /> Copy runbook</button></div></Modal>}
      {repairOpen && <Modal title="Preview automatic repair" eyebrow="Approval required" onClose={() => setRepairOpen(false)}><div className="mb-5 rounded-md border border-warning/25 bg-warning/10 p-3 text-[11px] leading-5 text-warning"><AlertTriangle size={15} className="mr-2 inline" /> This action changes the cluster. Review the exact commands before approving.</div><div className="overflow-hidden rounded-md border border-border bg-terminal"><div className="border-b border-terminal-border px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.1em] text-terminal-muted">Proposed actions</div><div className="space-y-3 p-4 font-mono text-[11px] leading-5"><p><span className="mr-2 text-success">+</span> kubectl -n commerce rollout undo deploy/checkout-api</p><p><span className="mr-2 text-success">+</span> kubectl -n commerce rollout status deploy/checkout-api --timeout=120s</p><p><span className="mr-2 text-success">+</span> kubectl -n commerce get pods -l app=checkout-api -o wide</p></div></div><div className="mt-5 flex justify-end gap-2"><button type="button" onClick={() => setRepairOpen(false)} className="rounded-md border border-border px-3.5 py-2.5 text-[11px] font-semibold text-muted-foreground hover:bg-accent">Keep as preview</button><button type="button" onClick={runRepair} className="inline-flex items-center gap-2 rounded-md bg-danger px-3.5 py-2.5 text-[11px] font-semibold text-danger-foreground hover:bg-danger/90"><Wrench size={13} /> Approve repair</button></div></Modal>}
    </div>
  );
}

function Metric({ label, value, icon: Icon, tone }: { label: string; value: string; icon: typeof Activity; tone: "success" | "warning" | "primary" }) { return <div><div className="flex items-center gap-1.5 text-[10px] text-muted-foreground"><Icon size={12} className={`text-${tone}`} />{label}</div><p className="mt-1.5 font-mono text-[13px] font-semibold text-card-foreground">{value}</p></div>; }
function ProgressRow({ label, value, width, tone }: { label: string; value: string; width: string; tone: "success" | "warning" | "primary" }) { return <div><div className="mb-1.5 flex justify-between text-[10px]"><span className="text-muted-foreground">{label}</span><span className={`font-mono font-semibold text-${tone}`}>{value}</span></div><div className="h-1.5 overflow-hidden rounded-full bg-muted"><div className={`h-full rounded-full bg-${tone}`} style={{ width }} /></div></div>; }
function InfoCell({ label, value, mono }: { label: string; value: string; mono?: boolean }) { return <div><p className="text-[10px] text-muted-foreground">{label}</p><p className={`mt-1 text-[11px] font-semibold text-card-foreground ${mono ? "font-mono" : ""}`}>{value}</p></div>; }
function QueueItem({ number, title, detail, tone, onClick }: { number: string; title: string; detail: string; tone: "danger" | "warning" | "success"; onClick: () => void }) { return <button type="button" onClick={onClick} className="flex w-full items-center gap-3 px-5 py-4 text-left transition-colors hover:bg-accent/40"><span className="font-mono text-[10px] text-muted-foreground">{number}</span><span className={`h-2 w-2 rounded-full bg-${tone}`} /><span className="min-w-0 flex-1"><span className="block text-[12px] font-medium text-card-foreground">{title}</span><span className="mt-1 block truncate text-[10px] text-muted-foreground">{detail}</span></span><ChevronRight size={14} className="text-muted-foreground" /></button>; }
function ActivityItem({ icon: Icon, title, meta, last }: { icon: typeof Search; title: string; meta: string; last?: boolean }) { return <div className={`relative flex gap-3 ${last ? "" : "pb-5"}`}><div className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-border bg-muted/30 text-muted-foreground"><Icon size={13} />{!last && <span className="absolute left-1/2 top-7 h-5 w-px bg-border" />}</div><div><p className="text-[11px] font-medium text-card-foreground">{title}</p><p className="mt-1 text-[10px] text-muted-foreground">{meta}</p></div></div>; }
function Field({ label, placeholder }: { label: string; placeholder: string }) { return <div><label className="mb-1.5 block text-[11px] font-medium text-card-foreground">{label}</label><input required maxLength={120} placeholder={placeholder} className="h-10 w-full rounded-md border border-input bg-background px-3 text-[12px] text-foreground outline-none ring-offset-background placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-ring/30" /></div>; }
function RunbookStep({ n, title, code }: { n: string; title: string; code: string }) { return <div><div className="mb-1.5 flex items-center gap-2"><span className="font-mono text-[10px] text-primary">{n}</span><span className="text-[11px] font-semibold text-card-foreground">{title}</span></div><div className="overflow-x-auto rounded-md border border-border bg-muted/30 px-3 py-2.5 font-mono text-[10px] text-muted-foreground">{code}</div></div>; }
function Modal({ title, eyebrow, onClose, children }: { title: string; eyebrow: string; onClose: () => void; children: React.ReactNode }) { return <div className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/40 p-4 backdrop-blur-sm"><div className="w-full max-w-[520px] rounded-[10px] border border-border bg-card shadow-[0_24px_80px_var(--modal-shadow)]"><div className="flex items-start justify-between border-b border-border px-5 py-4"><div><p className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary">{eyebrow}</p><h2 className="mt-1 text-[17px] font-semibold tracking-tight text-card-foreground">{title}</h2></div><button type="button" onClick={onClose} aria-label="Close dialog" className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground"><X size={16} /></button></div><div className="p-5">{children}</div></div></div>; }
