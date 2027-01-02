import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import areas from "@/data/areas.json";
import { cityGuides } from "@/data/cityGuides";
import { OG_IMAGE } from "@/lib/og";

const SITE = "https://garden-reform-navi.com";
const HUB = "/city/";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return cityGuides.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = cityGuides.find((x) => x.slug === slug);
  if (!c) return {};
  const url = `${SITE}${HUB}${c.slug}/`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: c.metaTitle, description: c.metaDescription, url, type: "article", images: [OG_IMAGE] },
  };
}

function RelatedLink({ href, label }: { href: string; label: string }) {
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
        {label}
      </a>
    );
  }
  return (
    <Link href={href} className="text-primary hover:underline">
      {label}
    </Link>
  );
}

export default async function CityGuidePage({ params }: Props) {
  const { slug } = await params;
  const c = cityGuides.find((x) => x.slug === slug);
  if (!c) notFound();
  const url = `${SITE}${HUB}${c.slug}/`;
  const region = areas.find((a) => a.slug === c.region);
  const others = cityGuides.filter((x) => x.slug !== c.slug);

  const toc = [
    { id: "summary", label: `${c.name}の制度の早見表` },
    ...c.sections.map((s) => ({ id: s.id, label: s.heading })),
    { id: "checklist", label: c.checklistHeading },
    { id: "faq", label: "よくある質問" },
    { id: "sources", label: "出典" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "市区町村別の外構ガイド", item: `${SITE}${HUB}` },
          { "@type": "ListItem", position: 3, name: c.name, item: url },
        ],
      },
      {
        "@type": "Article",
        headline: c.h1,
        description: c.metaDescription,
        mainEntityOfPage: url,
        dateModified: c.checked,
        author: { "@type": "Organization", name: "庭リフォームナビ" },
        publisher: { "@type": "Organization", name: "庭リフォームナビ" },
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  const allSources = c.sections
    .flatMap((s) => s.sources)
    .filter((x, i, arr) => arr.findIndex((y) => y.url === x.url) === i);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Breadcrumb items={[{ label: "市区町村別の外構ガイド", href: HUB }, { label: c.name }]} />

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-snug">{c.h1}</h1>
        <p className="text-gray-600 leading-relaxed">{c.lead}</p>
        <div className="flex flex-wrap gap-2 mt-4">
          <span className="bg-bg text-primary text-xs px-3 py-1 rounded-full border border-emerald-200">{c.pref}</span>
          <span className="bg-bg text-primary text-xs px-3 py-1 rounded-full border border-emerald-200">{c.name}</span>
        </div>
        <p className="text-xs text-gray-400 mt-4">{`最終更新日：${c.checked}（${c.name}の公式ページを同日に確認）`}</p>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 mb-6">
        <h2 className="text-base font-bold text-amber-900 mb-2">本ページの見方</h2>
        <ul className="space-y-1.5 text-sm text-amber-900/90 leading-relaxed">
          <li>金額・条件・受付期間は、{c.checked}に{c.name}の公式ページで確認した内容です。各項目の下に出典と公式ページの更新日を付けています。</li>
          <li>補助制度は年度ごとに内容や受付期間が変わります。申請の前に、公式ページと担当窓口で最新の内容を確認してください。</li>
          <li>個別の工事が補助の対象になるか、手続きが必要かの判定は、当サイトでは行っていません。業者の紹介や地域ごとの料金相場は、このページの対象外です。</li>
        </ul>
      </div>

      <nav className="bg-bg rounded-2xl p-6 mb-6" aria-label="目次">
        <h2 className="text-base font-bold text-gray-800 mb-3">目次</h2>
        <ol className="space-y-2 text-sm">
          {toc.map((t, i) => (
            <li key={t.id} className="flex items-start gap-2">
              <span className="text-primary font-bold shrink-0">{i + 1}.</span>
              <a href={`#${t.id}`} className="text-gray-700 hover:text-primary hover:underline leading-relaxed">
                {t.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <section id="summary" className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6 scroll-mt-4">
        <h2 className="text-lg font-bold mb-4 text-gray-800">{c.name}の制度の早見表</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-bg text-left">
                <th className="p-3 font-bold text-gray-700 whitespace-nowrap">制度・手続き</th>
                <th className="p-3 font-bold text-gray-700">{`要点（${c.checked}確認）`}</th>
              </tr>
            </thead>
            <tbody>
              {c.summary.map((r) => (
                <tr key={r.label} className="border-t border-gray-100 align-top">
                  <td className="p-3 font-bold text-gray-800">{r.label}</td>
                  <td className="p-3 text-gray-700 leading-relaxed">{r.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {c.sections.map((s) => (
        <section key={s.id} id={s.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6 scroll-mt-4">
          <h2 className="text-lg font-bold mb-1 text-gray-800">{s.heading}</h2>
          <p className="text-xs text-gray-500 mb-3">窓口：{s.dept}</p>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">{s.intro}</p>
          {s.more && (
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              詳しくは
              <Link href={s.more.href} className="text-primary hover:underline">{s.more.label}</Link>
              をご覧ください。
            </p>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <tbody>
                {s.rows.map((r) => (
                  <tr key={r.label} className="border-t border-gray-100 align-top">
                    <th className="p-3 font-bold text-gray-800 text-left bg-bg w-40">{r.label}</th>
                    <td className="p-3 text-gray-700 leading-relaxed">{r.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {s.notes.length > 0 && (
            <ul className="space-y-2 mt-4">
              {s.notes.map((n, i) => (
                <li key={i} className="bg-bg rounded-xl p-3 text-sm text-gray-700 leading-relaxed">
                  {n}
                </li>
              ))}
            </ul>
          )}
          <p className="text-xs text-gray-500 mt-4 leading-relaxed">
            出典：
            {s.sources.map((src, i) => (
              <span key={src.url}>
                {i > 0 && "／"}
                <a href={src.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                  {src.title}
                </a>
                {`（${src.updated ? `公式ページ更新日 ${src.updated}・` : ""}${c.checked}確認）`}
              </span>
            ))}
          </p>
        </section>
      ))}

      <section id="checklist" className="bg-bg rounded-2xl p-6 mb-6 scroll-mt-4">
        <h2 className="text-lg font-bold mb-4 text-gray-800">{c.checklistHeading}</h2>
        <ol className="space-y-3">
          {c.checklist.map((step, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-700 bg-white rounded-xl p-3 leading-relaxed">
              <span className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-xs shrink-0 font-bold">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <h2 className="text-lg font-bold mb-3 text-gray-800">あわせて読みたいページ</h2>
        <ul className="space-y-2 text-sm">
          {c.related.map((r) => (
            <li key={r.href}>
              <RelatedLink href={r.href} label={r.label} />
            </li>
          ))}
          {region && (
            <li>
              <Link href={`/area/${region.slug}/`} className="text-primary hover:underline">
                {region.name}の外構・庭リフォーム業者を対応エリア表記で比較
              </Link>
              <span className="text-xs text-gray-500">（{c.pref}を含む地方のページ）</span>
            </li>
          )}
        </ul>
      </section>

      <section id="faq" className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6 scroll-mt-4">
        <h2 className="text-lg font-bold mb-4 text-gray-800">よくある質問</h2>
        <div className="space-y-4">
          {c.faqs.map((faq, i) => (
            <details key={i} className="border border-gray-200 rounded-xl">
              <summary className="px-4 py-3 cursor-pointer font-medium text-gray-800 text-sm list-none flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="text-primary font-bold">Q</span>
                  {faq.question}
                </span>
                <span className="text-primary shrink-0 ml-2">▼</span>
              </summary>
              <div className="px-4 pb-3 pt-2 text-sm text-gray-600 border-t border-gray-100 leading-relaxed">
                <span className="text-secondary font-bold mr-1">A</span>
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section id="sources" className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6 scroll-mt-4">
        <h2 className="text-lg font-bold mb-3 text-gray-800">出典</h2>
        <ul className="space-y-2 text-sm">
          {allSources.map((r) => (
            <li key={r.url}>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                {r.title}
              </a>
              <span className="text-xs text-gray-400">{`（${c.checked}確認）`}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <h2 className="text-lg font-bold mb-4 text-gray-800">ほかの市の外構ガイド</h2>
        <ul className="flex flex-wrap gap-2 text-sm">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`${HUB}${o.slug}/`} className="inline-block bg-bg rounded-full px-3 py-1.5 text-gray-700 hover:bg-emerald-100 transition-colors">
                {o.name}（{o.pref}）
              </Link>
            </li>
          ))}
          <li>
            <Link href={HUB} className="inline-block rounded-full px-3 py-1.5 text-primary font-bold hover:underline">
              市区町村別の一覧へ
            </Link>
          </li>
        </ul>
      </section>

      <div className="bg-gradient-to-r from-accent to-blue-700 rounded-2xl p-8 text-white text-center">
        <h2 className="text-xl font-bold mb-2">補助を使う工事も、見積もりは複数社で比べる</h2>
        <p className="text-blue-100 mb-4 text-sm">交付決定の前に着工できない制度が多いため、工期に余裕を持って見積もりを依頼するのが安心です</p>
        <Link
          href="/ranking/estimate/"
          className="bg-white text-accent px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors inline-block"
        >
          <span className="text-xs bg-accent text-white px-1.5 py-0.5 rounded font-bold mr-2">PR</span>
          一括見積もりサービスを比較する →
        </Link>
      </div>
    </div>
  );
}
