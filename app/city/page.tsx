import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { cityGuides, cityGuideHub } from "@/data/cityGuides";
import { OG_IMAGE } from "@/lib/og";

const SITE = "https://garden-reform-navi.com";
const url = `${SITE}/city/`;

export const metadata: Metadata = {
  title: cityGuideHub.metaTitle,
  description: cityGuideHub.metaDescription,
  alternates: { canonical: url },
  openGraph: { title: cityGuideHub.metaTitle, description: cityGuideHub.metaDescription, url, type: "website", images: [OG_IMAGE] },
};

export default function CityHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "ホーム", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: "市区町村別の外構ガイド", item: url },
        ],
      },
      {
        "@type": "ItemList",
        itemListElement: cityGuides.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: c.h1,
          url: `${SITE}/city/${c.slug}/`,
        })),
      },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Breadcrumb items={[{ label: "市区町村別の外構ガイド" }]} />

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-snug">{cityGuideHub.h1}</h1>
        <p className="text-gray-600 leading-relaxed">{cityGuideHub.lead}</p>
      </div>

      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <h2 className="text-lg font-bold mb-4 text-gray-800">掲載している市（{cityGuides.length}市）</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-bg text-left">
                <th className="p-3 font-bold text-gray-700 whitespace-nowrap">市</th>
                <th className="p-3 font-bold text-gray-700">掲載している制度・手続き</th>
                <th className="p-3 font-bold text-gray-700 whitespace-nowrap">確認日</th>
              </tr>
            </thead>
            <tbody>
              {cityGuides.map((c) => (
                <tr key={c.slug} className="border-t border-gray-100 align-top">
                  <td className="p-3 whitespace-nowrap">
                    <Link href={`/city/${c.slug}/`} className="font-bold text-primary hover:underline">
                      {c.name}
                    </Link>
                    <div className="text-xs text-gray-500">{c.pref}</div>
                  </td>
                  <td className="p-3 text-gray-700 leading-relaxed">{c.summary.map((s) => s.label).join("・")}</td>
                  <td className="p-3 text-gray-500 whitespace-nowrap">{c.checked}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-bg rounded-2xl p-6 mb-6">
        <h2 className="text-lg font-bold mb-3 text-gray-800">制度ごとに複数の自治体を比べる場合</h2>
        <ul className="space-y-2 text-sm">
          <li>
            <Link href="/rule/block-wall-subsidy/" className="text-primary hover:underline">ブロック塀撤去の補助金一覧</Link>
          </li>
          <li>
            <Link href="/rule/ikegaki-subsidy/" className="text-primary hover:underline">生垣・緑化の助成制度一覧</Link>
          </li>
          <li>
            <Link href="/rule/gaiko-hojokin/" className="text-primary hover:underline">外構工事に使える補助金・助成の種類</Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
