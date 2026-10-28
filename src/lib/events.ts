export type CampusEvent = {
  id: string; title: string; category: string; date: string; time: string;
  venue: string; seats: number; organizer: string; description: string;
};

export const events: CampusEvent[] = [
  { id: "tech-symposium", title: "TechNova Symposium 2026", category: "Technical", date: "2026-11-12", time: "10:00 AM", venue: "Main Auditorium", seats: 300, organizer: "Dept. of CSE", description: "Talks on AI, robotics and cloud from industry leaders, plus a live project expo." },
  { id: "hackathon", title: "24-Hour Hackathon", category: "Technical", date: "2026-11-20", time: "9:00 AM", venue: "Innovation Lab", seats: 120, organizer: "Coding Club", description: "Build solutions for smart campus problems in teams of four. Prizes worth ₹1,00,000." },
  { id: "cultural-fest", title: "Rhythm Cultural Fest", category: "Cultural", date: "2026-12-02", time: "5:00 PM", venue: "Open Air Theatre", seats: 800, organizer: "Cultural Committee", description: "Music, dance, drama and fashion show celebrating talent across departments." },
  { id: "sports-meet", title: "Annual Sports Meet", category: "Sports", date: "2026-12-10", time: "7:00 AM", venue: "Campus Ground", seats: 500, organizer: "Physical Education Dept.", description: "Track, field and team sports competitions between houses." },
  { id: "career-workshop", title: "Placement Prep Workshop", category: "Workshop", date: "2026-11-15", time: "2:00 PM", venue: "Seminar Hall B", seats: 150, organizer: "Placement Cell", description: "Resume building, mock interviews and aptitude tips from HR experts." },
  { id: "green-campus", title: "Green Campus Drive", category: "Social", date: "2026-11-25", time: "8:00 AM", venue: "Admin Block Lawn", seats: 200, organizer: "NSS Unit", description: "Tree planting and awareness drive for a sustainable campus." },
];

const KEY = "campus-registrations";
export type Registration = { eventId: string; name: string; email: string; dept: string; at: string };
export const getRegs = (): Registration[] => JSON.parse(localStorage.getItem(KEY) || "[]");
export const addReg = (r: Registration) => localStorage.setItem(KEY, JSON.stringify([...getRegs(), r]));
export const fmtDate = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
