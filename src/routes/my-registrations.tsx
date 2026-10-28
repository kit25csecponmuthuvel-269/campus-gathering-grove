import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Nav } from "@/components/Nav";
import { events, getRegs, fmtDate, type Registration } from "@/lib/events";

export const Route = createFileRoute("/my-registrations")({
  head: () => ({ meta: [
    { title: "My Registrations — CampusPulse" },
    { name: "description", content: "Events you've registered for on campus." },
    { property: "og:title", content: "My Registrations — CampusPulse" },
    { property: "og:description", content: "Events you've registered for on campus." },
  ] }),
  component: Mine,
});

function Mine() {
  const [regs, setRegs] = useState<Registration[]>([]);
  useEffect(() => setRegs(getRegs()), []);
  return (
    <div>
      <Nav />
      <main className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="text-4xl font-bold">My registrations</h1>
        {!regs.length ? (
          <p className="mt-6 text-muted-foreground">Nothing yet. <Link to="/events" className="text-primary font-semibold">Browse events</Link></p>
        ) : (
          <ul className="mt-8 space-y-3">
            {regs.map((r, i) => { const e = events.find((x) => x.id === r.eventId);
              return e && (
                <li key={i} className="rounded-xl border bg-card p-5 flex justify-between">
                  <div><div className="font-semibold text-lg">{e.title}</div><div className="text-sm text-muted-foreground">{fmtDate(e.date)} · {e.venue}</div></div>
                  <div className="text-right text-sm"><div>{r.name}</div><div className="text-muted-foreground">{r.dept}</div></div>
                </li>);
            })}
          </ul>
        )}
      </main>
    </div>
  );
}
