import { Link } from "@tanstack/react-router";

export function Nav() {
  const l = "text-sm font-medium text-muted-foreground hover:text-foreground";
  return (
    <header className="border-b bg-background/90 backdrop-blur sticky top-0 z-10">
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl" style={{ fontFamily: "var(--font-display)" }}>
          Campus<span className="text-primary">Pulse</span>
        </Link>
        <nav className="flex gap-6">
          <Link to="/" className={l} activeProps={{ className: "text-foreground" }} activeOptions={{ exact: true }}>Home</Link>
          <Link to="/events" className={l} activeProps={{ className: "text-foreground" }}>Events</Link>
          <Link to="/my-registrations" className={l} activeProps={{ className: "text-foreground" }}>My Registrations</Link>
        </nav>
      </div>
    </header>
  );
}

export function EventCard({ e }: { e: import("@/lib/events").CampusEvent }) {
  return (
    <Link to="/events/$id" params={{ id: e.id }} className="group rounded-xl border bg-card p-6 hover:shadow-lg transition-shadow flex flex-col">
      <span className="self-start rounded-full bg-secondary px-3 py-1 text-xs font-semibold">{e.category}</span>
      <h3 className="mt-4 text-xl font-semibold group-hover:text-primary">{e.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{new Date(e.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} · {e.time} · {e.venue}</p>
      <p className="mt-3 text-sm line-clamp-2">{e.description}</p>
    </Link>
  );
}
