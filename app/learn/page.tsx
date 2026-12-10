import Link from "next/link";
import { getAllArticleMeta } from "@/lib/articles";
import { RailedLayout } from "@/components/RailedLayout";
import { AdsterraBanner } from "@/components/AdsterraBanner";

export const metadata = {
  alternates: { canonical: "/learn" },
  title: "Learn about homelessness",
  description:
    "Practical guides to shelter, food, ID, housing and local support in the United States and Canada, plus resources for volunteers and researchers.",
};

const topicOrder = [
  "Shelter and intake", "Food and daily needs", "Communication and travel",
  "Documents and records", "Housing applications", "Rent and housing stability",
  "Work, benefits and banking", "Families and school", "Health access and weather",
  "Outreach and service access", "Volunteering and giving", "Foundations",
  "Populations", "Solutions", "Action", "Research and service data",
];

function topicId(category: string) {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export default function LearnIndex() {
  const articles = getAllArticleMeta();
  const grouped = articles.reduce<Record<string, typeof articles>>((acc, a) => {
    acc[a.category] = acc[a.category] ?? [];
    acc[a.category].push(a);
    return acc;
  }, {});
  const topics = [...topicOrder, ...Object.keys(grouped).filter((category) => !topicOrder.includes(category))]
    .filter((category) => grouped[category]);
  return (
    <RailedLayout>
    <section className="mx-auto max-w-4xl px-4 py-8">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-ink">Learn about homelessness</h1>
          <p className="mt-2 text-ink-soft">
            Find practical steps for getting help, supporting a local service or researching homelessness
            in the United States and Canada.
          </p>
        </div>
        <a
          href="/feed.xml"
          className="rounded-md border border-brand-light/60 px-3 py-1.5 text-xs font-medium text-ink-muted hover:border-brand hover:text-brand"
        >
          📡 RSS feed
        </a>
      </header>

      <AdsterraBanner size="leaderboard" />

      <nav aria-label="Guide topics" className="mt-8">
        <h2 className="text-lg font-semibold text-ink">Browse by topic</h2>
        <ul className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((category) => (
            <li key={category}>
              <a href={`#${topicId(category)}`} className="text-sm text-brand underline">
                {category}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-8 space-y-10">
        {topics.map((cat) => (
            <section key={cat} aria-labelledby={topicId(cat)}>
              <h2 id={topicId(cat)} className="scroll-mt-24 text-lg font-semibold text-ink">{cat}</h2>
              <ul className="mt-3 grid gap-3 md:grid-cols-2">
                {grouped[cat].map((a) => (
                  <li key={a.slug}>
                    <Link
                      href={`/learn/${a.slug}`}
                      prefetch={false}
                      className="block rounded-lg border border-brand-light/60 bg-white p-4 hover:border-brand"
                    >
                      <p className="font-semibold text-ink">{a.title}</p>
                      <p className="mt-1 text-sm text-ink-soft">{a.summary}</p>
                      <p className="mt-2 text-xs text-ink-muted">{a.readMinutes} min read</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
      </div>
      <AdsterraBanner size="rectangle" />
    </section>
    </RailedLayout>
  );
}
