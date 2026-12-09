import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticle, getArticleMeta, getArticleSlugs, getAllArticleMeta } from "@/lib/articles";
import { RailedLayout } from "@/components/RailedLayout";
import { CitationBox } from "@/components/CitationBox";
import { AdsterraBanner } from "@/components/AdsterraBanner";

interface Params {
  params: { slug: string };
}

export function generateStaticParams() {
  return getArticleSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Params) {
  const slugs = getArticleSlugs();
  if (!slugs.includes(params.slug)) return {};
  const article = getArticleMeta(params.slug);
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/learn/${params.slug}` },
    openGraph: {
      type: "article",
      siteName: "HomelessHelp",
      title: article.title,
      description: article.summary,
      url: `/learn/${params.slug}`,
      section: article.category,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.summary,
    },
  };
}

export default async function ArticlePage({ params }: Params) {
  const slugs = getArticleSlugs();
  if (!slugs.includes(params.slug)) notFound();
  const article = await getArticle(params.slug);
  const related = article.relatedSlugs.filter((slug) => slug !== article.slug && slugs.includes(slug));
  const recommendations = related.length
    ? related.map(getArticleMeta)
    : getAllArticleMeta().filter((a) => a.slug !== article.slug && a.category === article.category);
  const url = `https://www.homelesshelp.net/learn/${article.slug}`;
  const articleData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.summary,
    articleSection: article.category,
    mainEntityOfPage: url,
    publisher: { "@type": "Organization", name: "HomelessHelp", url: "https://www.homelesshelp.net/" },
  };

  return (
    <RailedLayout>
    <article className="mx-auto max-w-3xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleData).replace(/</g, "\\u003c") }}
      />
      <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
        <Link href="/learn" className="hover:text-brand">Learn</Link> · {article.category}
      </p>
      <h1 className="mt-2 text-3xl font-bold text-ink">{article.title}</h1>
      <p className="mt-3 text-lg text-ink-soft">{article.summary}</p>
      <p className="mt-2 text-xs text-ink-muted">{article.readMinutes} min read</p>

      <div
        className="prose-article mt-8 max-w-none"
        dangerouslySetInnerHTML={{ __html: article.html }}
      />

      <AdsterraBanner size="rectangle" />

      <CitationBox
        title={article.title}
        url={url}
      />

      <hr className="my-12 border-brand-light/40" />

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">Keep reading</p>
        <ul className="mt-3 grid gap-3 md:grid-cols-2">
          {recommendations.slice(0, 4).map((a) => (
            <li key={a.slug}>
              <Link
                href={`/learn/${a.slug}`}
                className="block rounded-lg border border-brand-light/60 bg-white p-4 hover:border-brand"
              >
                <p className="font-semibold text-ink">{a.title}</p>
                <p className="mt-1 text-sm text-ink-muted">{a.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
    </RailedLayout>
  );
}
