import Link from "next/link";

export default function Home() {
  const speakers = [
    { name: "Darrell Steward", role: "Product Design Lead", initials: "DS" },
    { name: "Maya Robinson", role: "UX Research Director", initials: "MR" },
    { name: "Jamal Kline", role: "Frontend Architect", initials: "JK" },
    { name: "Helena Price", role: "Growth Strategist", initials: "HP" },
    { name: "Ravi Shah", role: "AI Product Manager", initials: "RS" },
  ];

  const sessions = [
    { date: "16 JUN 2024", title: "The Conference Construct Millennial", speakers: "Reena John & Lorance" },
    { date: "17 JAN 2024", title: "Local Business Global Event", speakers: "Martin Luthar" },
    { date: "18 FEB 2024", title: "Product-Led UX in SaaS", speakers: "Amelia Perez" },
  ];

  return (
    <main className="relative overflow-hidden pb-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_8%_6%,rgba(200,231,255,0.8),transparent_30%),radial-gradient(circle_at_90%_14%,rgba(255,232,238,0.85),transparent_30%),linear-gradient(to_bottom,#f8fbff,#f5f8ff_45%,#fbfdff)]" />

      <section id="home" className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 pt-14 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:pt-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-700">Starts on 16 June 2024</p>
          <h1 className="mt-4 max-w-xl text-4xl font-bold leading-tight text-slate-950 sm:text-6xl">
            User Experience Conference
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
            We offer a new generation of product and experience strategy talks. Plan, connect, and
            track ideas with world-class operators from SaaS and digital teams.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/pricing"
              className="rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-sky-500"
            >
              Buy access pass
            </Link>
            <Link
              href="/signup"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              Add to calendar
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_20px_60px_rgba(15,23,42,0.12)]">
            <div className="aspect-[4/3] rounded-[1.4rem] bg-[linear-gradient(140deg,#06224a,#0f4ea0_45%,#5fa8ff)] p-6 text-white">
              <p className="text-xs uppercase tracking-[0.22em] text-sky-200">Featured Session</p>
              <h2 className="mt-5 text-2xl font-semibold">The Biggest Digital Event in 2024</h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-sky-100">
                Product, UX, growth, and engineering leaders gathered for two days of practical talks and
                tactical workshops.
              </p>
              <div className="mt-8 flex items-center gap-2 text-sm text-sky-100">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20">16</span>
                <span>June 2024 • Auditorium Hall A</span>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-lg">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Upcoming Conferences</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">12 Events</p>
          </div>
        </div>
      </section>

      <section id="about" className="relative mx-auto mt-20 w-full max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-700">User Experience Conference</p>
        <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">Best Online and Offline Conferences</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">
          Sometimes by accident, sometimes by design, great products emerge when the right people are in
          the same room. This event connects operators who build memorable digital experiences every day.
        </p>
      </section>

      <section id="speakers" className="relative mx-auto mt-20 w-full max-w-6xl px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-700">User Experience Conference</p>
        <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">World Class Speakers</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {speakers.map((speaker) => (
            <article key={speaker.name} className="rounded-3xl border border-slate-200 bg-white p-4 text-center shadow-sm">
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-[linear-gradient(145deg,#0b2d64,#2d7dd9)] text-2xl font-bold text-white">
                {speaker.initials}
              </div>
              <h3 className="mt-4 text-base font-semibold text-slate-900">{speaker.name}</h3>
              <p className="mt-1 text-sm text-slate-500">{speaker.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="schedule" className="relative mx-auto mt-20 w-full max-w-6xl px-4 sm:px-6">
        <div className="grid gap-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1fr_1.1fr] lg:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-sky-700">Ticket Prices</p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950">The Biggest Digital Event in 2024</h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Many variations of conference experiences are available, but this one keeps a practical,
              builder-first agenda with tactical talks and direct Q&A.
            </p>
            <div className="mt-6 space-y-3 rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="text-sm text-slate-600">Early birds</span>
                <span className="text-xl font-bold text-slate-900">$100</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Late birds</span>
                <span className="text-xl font-bold text-slate-900">$150</span>
              </div>
            </div>
            <Link
              href="/pricing"
              className="mt-6 inline-flex rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Book ticket
            </Link>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-slate-900">Upcoming Conference</h3>
            {sessions.map((session) => (
              <article key={session.date} className="rounded-2xl border border-slate-200 p-4 transition hover:border-sky-300 hover:bg-sky-50/40">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">{session.date}</p>
                <h4 className="mt-2 text-lg font-semibold text-slate-900">{session.title}</h4>
                <p className="mt-1 text-sm text-slate-600">Speech by {session.speakers}</p>
                <Link href="/pricing" className="mt-3 inline-flex text-sm font-semibold text-sky-700 hover:text-sky-600">
                  Book Ticket
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mx-auto mt-20 w-full max-w-6xl px-4 sm:px-6">
        <h3 className="text-2xl font-bold text-slate-950">Previous Year Highlights</h3>
        <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
          Many variations of passages are available, but the majority have suffered alteration. These are
          the headline metrics from last year.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
            <p className="text-4xl font-bold text-slate-900">10k+</p>
            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-slate-500">Ticket confirmed</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
            <p className="text-4xl font-bold text-slate-900">16</p>
            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-slate-500">Partners</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center">
            <p className="text-4xl font-bold text-slate-900">150k+</p>
            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-slate-500">Participants</p>
          </div>
        </div>
      </section>

      <section className="relative mx-auto mt-20 w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-[2rem] bg-[linear-gradient(125deg,#051a3d,#0a3472_52%,#2d7dd9)] p-7 text-white sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-sky-200">Testimonials</p>
          <h3 className="mt-3 text-3xl font-bold">What Our Attendees Say</h3>
          <p className="mt-4 max-w-3xl text-base leading-7 text-sky-100">
            My busy schedule leaves little time for networking, but Symposium changed that. The speaker
            quality and practical sessions gave our team immediate wins.
          </p>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.22em] text-sky-200">Jordhan Daniyel</p>
        </div>
      </section>

      <section className="relative mx-auto mt-20 w-full max-w-6xl px-4 sm:px-6">
        <div className="rounded-[2rem] border border-slate-200 bg-white px-6 py-10 text-center shadow-sm sm:px-10">
          <h3 className="text-3xl font-bold text-slate-950 sm:text-4xl">Become a Part of the Digital Evolution!</h3>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Join founders, product teams, and growth leaders for two days of insights, workshops, and
            deep conversation.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/pricing"
              className="rounded-full bg-sky-600 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-500"
            >
              Book ticket
            </Link>
            <Link
              href="/dashboard"
              className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100"
            >
              View dashboard
            </Link>
          </div>
        </div>
      </section>

      <footer className="relative mx-auto mt-20 w-full max-w-6xl border-t border-slate-200 px-4 py-10 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-semibold text-slate-900">Symposium</p>
            <p className="mt-2 text-sm text-slate-600">All rights reserved. Conference-inspired SaaS landing experience.</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-600">
            <Link href="#home" className="hover:text-slate-900">Home</Link>
            <Link href="#speakers" className="hover:text-slate-900">Speakers</Link>
            <Link href="#schedule" className="hover:text-slate-900">Schedule</Link>
            <Link href="#about" className="hover:text-slate-900">About</Link>
            <Link href="/pricing" className="hover:text-slate-900">Sponsors</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
