import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Nav, EventCard } from "@/components/Nav";
import { events } from "@/lib/events";

export const Route = createFileRoute("/events/")({
  head: () => ({ meta: [
    { title: "All Events — CampusPulse" },
    { name: "description", content: "Search and filter all upcoming campus events." },
    { property: "og:title", content: "All Events — CampusPulse" },
    { property: "og:description", content: "Search and filter all upcoming campus events." },
  ] }),
  component: Events,
});

const cats = ["All", ...Array.from(new Set(events.map((e) => e.category)))];

function Events() {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const list = events.filter((e) => (cat === "All" || e.category === cat) && e.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <Nav />
      <main className="mx-auto max-w-6xl px-6 py-12">
        <h1 className="text-4xl font-bold">All events</h1>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search events..." className="mt-6 w-full rounded-lg border bg-card px-4 py-3" />
        <div className="mt-4 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-1.5 text-sm font-medium border ${cat === c ? "bg-primary text-primary-foreground" : "bg-card"}`}>{c}</button>
          ))}
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-6">{list.map((e) => <EventCard key={e.id} e={e} />)}</div>
        {!list.length && <p className="mt-8 text-muted-foreground">No events match.</p>}
      </main>
    </div>
  );
}
