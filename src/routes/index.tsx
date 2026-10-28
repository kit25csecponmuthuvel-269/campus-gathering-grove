import { createFileRoute, Link } from "@tanstack/react-router";
import hero from "@/assets/hero.jpg";
import { Nav, EventCard } from "@/components/Nav";
import { events } from "@/lib/events";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "CampusPulse — Smart Campus Event Management" },
    { name: "description", content: "Discover, register and manage campus events in one place." },
    { property: "og:title", content: "CampusPulse — Smart Campus Event Management" },
    { property: "og:description", content: "Discover, register and manage campus events in one place." },
  ] }),
  component: Index,
});

function Index() {
  const upcoming = [...events].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 3);
  return (
    <div>
      <Nav />
      <section className="mx-auto max-w-6xl px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Smart Campus Events</p>
          <h1 className="mt-4 text-5xl md:text-6xl font-bold leading-tight">Every campus moment, one tap away.</h1>
          <p className="mt-6 text-lg text-muted-foreground">Browse fests, workshops, hackathons and sports meets. Register instantly and keep track of everything you've joined.</p>
          <div className="mt-8 flex gap-3">
            <Link to="/events" className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground hover:opacity-90">Explore events</Link>
            <Link to="/my-registrations" className="rounded-lg border px-6 py-3 font-semibold hover:bg-accent">My registrations</Link>
          </div>
        </div>
        <img src={hero} width={1600} height={912} alt="Students at a campus festival" className="rounded-2xl shadow-2xl" />
      </section>
      <section className="bg-secondary/50 py-12">
        <div className="mx-auto max-w-6xl px-6 grid grid-cols-3 gap-6 text-center">
          {[["6+", "Upcoming events"], ["2,000+", "Seats available"], ["5", "Categories"]].map(([n, l]) => (
            <div key={l}><div className="text-4xl font-bold" style={{ fontFamily: "var(--font-display)" }}>{n}</div><div className="text-sm text-muted-foreground">{l}</div></div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-3xl font-bold">Coming up next</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">{upcoming.map((e) => <EventCard key={e.id} e={e} />)}</div>
      </section>
    </div>
  );
}
