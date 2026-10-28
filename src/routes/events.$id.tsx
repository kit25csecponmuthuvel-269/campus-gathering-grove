import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Nav } from "@/components/Nav";
import { events, addReg, fmtDate } from "@/lib/events";

export const Route = createFileRoute("/events/$id")({
  loader: ({ params }) => {
    const e = events.find((x) => x.id === params.id);
    if (!e) throw notFound();
    return e;
  },
  head: ({ loaderData }) => ({ meta: [
    { title: loaderData ? `${loaderData.title} — CampusPulse` : "Event — CampusPulse" },
    { name: "description", content: loaderData?.description ?? "Campus event" },
    { property: "og:title", content: loaderData?.title ?? "Event" },
    { property: "og:description", content: loaderData?.description ?? "Campus event" },
  ] }),
  notFoundComponent: () => <div className="p-12 text-center">Event not found. <Link to="/events" className="text-primary">Back</Link></div>,
  component: Detail,
});

function Detail() {
  const e = Route.useLoaderData();
  const [done, setDone] = useState(false);
  const [f, setF] = useState({ name: "", email: "", dept: "" });
  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    addReg({ eventId: e.id, ...f, at: new Date().toISOString() });
    setDone(true);
  };
  const input = "w-full rounded-lg border bg-background px-4 py-2.5";
  return (
    <div>
      <Nav />
      <main className="mx-auto max-w-6xl px-6 py-12 grid md:grid-cols-[1fr_380px] gap-10">
        <div>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">{e.category}</span>
          <h1 className="mt-4 text-5xl font-bold">{e.title}</h1>
          <p className="mt-6 text-lg">{e.description}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            {[["Date", fmtDate(e.date)], ["Time", e.time], ["Venue", e.venue], ["Seats", String(e.seats)], ["Organizer", e.organizer]].map(([k, v]) => (
              <div key={k} className="rounded-lg border bg-card p-4"><dt className="text-xs uppercase text-muted-foreground">{k}</dt><dd className="font-semibold">{v}</dd></div>
            ))}
          </dl>
        </div>
        <aside className="rounded-xl border bg-card p-6 h-fit">
          {done ? (
            <div><h2 className="text-2xl font-bold">You're registered! 🎉</h2><p className="mt-2 text-muted-foreground">See it in My Registrations.</p>
              <Link to="/my-registrations" className="mt-4 inline-block text-primary font-semibold">View registrations →</Link></div>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              <h2 className="text-2xl font-bold">Register</h2>
              <input required placeholder="Full name" className={input} value={f.name} onChange={(x) => setF({ ...f, name: x.target.value })} />
              <input required type="email" placeholder="College email" className={input} value={f.email} onChange={(x) => setF({ ...f, email: x.target.value })} />
              <input required placeholder="Department" className={input} value={f.dept} onChange={(x) => setF({ ...f, dept: x.target.value })} />
              <button className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground hover:opacity-90">Confirm registration</button>
            </form>
          )}
        </aside>
      </main>
    </div>
  );
}
