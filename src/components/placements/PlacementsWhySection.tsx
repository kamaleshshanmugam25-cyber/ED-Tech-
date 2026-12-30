import { WHY_CHOOSE_ITEMS } from '../../data/content';

const ECOSYSTEM_TOPICS = [
  'Python',
  'PyTorch',
  'Scikit-learn',
  'FastAPI',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'SQL',
  'Git & GitHub',
  'Docker Basics',
  'REST APIs',
  'Data Storytelling',
];

export function PlacementsWhySection() {
  return (
    <section id="placements" className="relative overflow-hidden border-y border-line bg-surfaceAlt py-24 text-ink sm:py-28 lg:py-32">
      <div className="mb-20 overflow-hidden border-y border-line bg-white py-5">
        <div className="animate-marquee items-center gap-10">
          {[...ECOSYSTEM_TOPICS, ...ECOSYSTEM_TOPICS].map((tool, i) => (
            <div key={`${tool}-${i}`} className="flex items-center gap-10">
              <span className="whitespace-nowrap font-display text-xl font-bold uppercase tracking-[0.06em] text-ink/80 sm:text-2xl">
                {tool}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>

      <div className="editorial-container">
        <div className="grid grid-cols-1 gap-12 border-b border-line pb-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              09 / Career Readiness &amp; Certification
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl">
              Prepared for Real Engineering Teams.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-body sm:text-base">
              Portfolio quality, debugging fluency, and clear technical communication—without
              invented partner logos or unverified claims.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              { index: '01', title: 'Portfolio Reviews', body: 'Structured critiques of your GitHub repos, architecture READMEs, and live demos.' },
              { index: '02', title: 'Mock Technical Rounds', body: 'Practice explaining trade-offs, API design, and debugging steps clearly.' },
              { index: '03', title: 'Completion Certificates', body: 'Issued after meeting assignment checkpoints, project standards, and final reviews.' },
              { index: '04', title: 'Partner & Alumni Slots', body: 'Ready for verified hiring partners and cohort placements as they are announced.' },
            ].map((card) => (
              <div
                key={card.index}
                className="rounded-xl border border-line bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-300"
              >
                <span className="font-mono text-xs font-bold text-accent">{card.index}</span>
                <h3 className="mt-3 font-display text-xl font-bold text-ink">{card.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">{card.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-20">
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            Why Ed-Tech Academy
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">
            Built Like a Studio, Not a Coaching Template.
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.index}
                className="rounded-xl border border-line bg-white p-6 shadow-soft transition-colors hover:border-blue-300"
              >
                <span className="font-mono text-xs font-bold text-accent">{item.index}</span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-body">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
