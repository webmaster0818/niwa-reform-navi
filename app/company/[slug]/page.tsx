import { notFound } from "next/navigation";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import companies from "@/data/companies.json";
import reviewPages from "@/data/reviews.json";

// このページの本文に口コミ（出典つき）を載せている社だけ、title に「口コミ・評判」を入れる。
// 2026-11-03 時点ではどの社も本文に口コミが無いため、全社「特徴・メリット・デメリット」になる。
// 口コミは /review/{slug}/ に出典つきでまとめている。
function hasSourcedReviews(company: unknown): boolean {
  const r = (company as { reviews?: unknown[] }).reviews;
  return Array.isArray(r) && r.length > 0;
}

export async function generateStaticParams() {
  return companies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const company = companies.find((c) => c.slug === slug);
  if (!company) return {};
  return {
    title: hasSourcedReviews(company)
      ? `${company.name}の口コミ・評判・特徴 | 庭リフォームナビ`
      : `${company.name}の特徴・メリット・デメリット | 庭リフォームナビ`,
    description: `${company.name}の特徴・メリット・デメリットを解説しています。${company.tagline}。`,
    alternates: { canonical: `/company/${company.slug}/` },
  };
}

export default async function CompanyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const company = companies.find((c) => c.slug === slug);
  if (!company) notFound();

  const rank = companies.findIndex((c) => c.slug === slug) + 1;
  const reviewPage = (reviewPages as { slug: string }[]).find((r) => r.slug === slug);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Breadcrumb items={[
        { label: "外構業者の比較", href: "/ranking/" },
        { label: company.name },
      ]} />

      {/* Header */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              {/* 2026-11-04：「総合 n位」→ /ranking/ と同じ「掲載順 n」（11/3 の 2-11 で評価による順位ではなく掲載順に変更）。ガーデンプラスは okina 判断20 で表示しない */}
              {slug !== "garden-plus" && <span className="bg-gray-400 text-white text-xs font-bold px-2 py-1 rounded">掲載順 {rank}</span>}
              <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded">対応エリア: {company.coverage}</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">{company.name}</h1>
            <p className="text-primary font-medium mt-1">{company.tagline}</p>
          </div>
        </div>
        <p className="text-gray-600 leading-relaxed">{company.description}</p>
      </div>

      {/* Key Info */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-bg rounded-xl p-4 text-center">
          <div className="text-xs text-gray-500 mb-1">対応エリア</div>
          <div className="font-bold text-gray-800">{company.coverage}</div>
        </div>
        <div className="bg-accent text-white rounded-xl p-4 text-center">
          <div className="text-xs text-blue-100 mb-1">無料見積もり</div>
          <div className="font-bold">公式サイトで依頼</div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <h2 className="text-lg font-bold mb-4 text-gray-800">主な特徴・サービス</h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {company.features.map((feature, i) => (
            <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
              <span className="w-5 h-5 bg-primary rounded-full flex items-center justify-center text-white text-xs shrink-0"></span>
              {feature}
            </li>
          ))}
        </ul>
      </div>

      {/* Pros & Cons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {company.pros.length > 0 && (
        <div className="bg-green-50 rounded-2xl p-6 border border-green-200">
          <h2 className="text-lg font-bold mb-4 text-green-800">メリット</h2>
          <ul className="space-y-3">
            {company.pros.map((pro, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-green-700">
                <span className="text-green-500 font-bold mt-0.5">◎</span>
                {pro}
              </li>
            ))}
          </ul>
        </div>
        )}
        {company.cons.length > 0 && (
        <div className="bg-red-50 rounded-2xl p-6 border border-red-200">
          <h2 className="text-lg font-bold mb-4 text-red-800">デメリット</h2>
          <ul className="space-y-3">
            {company.cons.map((con, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-red-700">
                <span className="text-red-500 font-bold mt-0.5">△</span>
                {con}
              </li>
            ))}
          </ul>
        </div>
        )}
      </div>

      {reviewPage && (
        <p className="text-sm text-gray-700 mb-6">
          {(reviewPage as { reviews?: unknown[] }).reviews?.length ? (
            <>
              {company.name}の口コミ・評判は、
              <Link href={`/review/${slug}/`} className="text-primary underline">{company.name}の評判（別ページ）</Link>
              にまとめています。
            </>
          ) : (
            <>
              {company.name}の運営会社・対応エリア・サービス内容は、
              <Link href={`/review/${slug}/`} className="text-primary underline">{company.name}の基本情報（別ページ）</Link>
              にまとめています。
            </>
          )}
        </p>
      )}

      {/* 「ガーデンプラス やばい」「高い」への回答（2026-12-29 追加。国土交通省・特定商取引法ガイドで同日に確認した内容だけ。ガーデンプラスの評判は断定しない） */}
      {slug === "garden-plus" && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <h2 className="text-lg font-bold mb-3 text-gray-800">ガーデンプラスは「やばい」「高い」のか：契約の前に確認できること</h2>
          <div className="text-sm text-gray-700 leading-relaxed space-y-4">
            <p>
              「やばい」という言葉だけでは、会社に問題があるかどうかは判断できません。契約の前に自分で確かめられるのは、建設業の許可、過去の行政処分、見積書と契約書の内容の3つです。ガーデンプラスに限らず、外構工事を頼むどの会社にも同じ方法が使えます。
            </p>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">1. 建設業の許可を確かめる</h3>
              <p>
                外構工事のように建築一式工事に当たらない工事は、1件の請負代金が500万円（税込）以上になると、建設業の許可が必要です。500万円未満の工事だけを請け負う会社は、許可がなくても営業できます。許可の有効期間は5年間で、更新しなければ失効します。会社名で許可を調べる方法は、
                <Link href="/rule/kensetsugyo-kyoka/" className="text-primary underline">外構業者の建設業許可と契約書</Link>
                で解説しています。
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">2. 過去の行政処分を調べる</h3>
              <p>
                国土交通省の
                <a href="https://www.mlit.go.jp/nega-inf/" target="_blank" rel="noopener noreferrer" className="text-primary underline">ネガティブ情報等検索サイト</a>
                では、建設業者の過去の処分歴を調べられます。「建設工事」の「建設業者」を選び、運営会社の正式な名称（株式会社ガーデンプラス）を入力します。処分歴が見つからないことは、工事の品質を保証するものではありません。
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">3. 見積書と契約書の条件を読む</h3>
              <p>
                「高い」かどうかは、同じ図面・同じ商品で他社の見積もりも取り、総額と内訳で比べると判断しやすくなります。見積書の確認点は
                <Link href="/ranking/cheap/" className="text-primary underline">外構工事の費用を抑える方法</Link>
                、着手金・支払い時期・保証の条件は
                <Link href="/compare/ex-shop-vs-garden-plus/" className="text-primary underline">エクスショップとガーデンプラスの違い</Link>
                で確認できます。契約書では、着手金の額と支払う日、解約した場合の費用、工事の完了を確認する期限、保証の期間と対象外の条件を、署名の前に確かめます。
              </p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">契約の後に困ったときの相談先</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="text-left p-3 border-b w-1/3">相談先</th>
                      <th className="text-left p-3 border-b">できること</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="align-top">
                      <th className="text-left p-3 border-b font-bold text-gray-800">消費者ホットライン（188）</th>
                      <td className="p-3 border-b">全国共通の番号から、身近な消費生活相談窓口の案内を受けられます。</td>
                    </tr>
                    <tr className="align-top">
                      <th className="text-left p-3 border-b font-bold text-gray-800">建設工事紛争審査会（国土交通省と各都道府県）</th>
                      <td className="p-3 border-b">工事の不具合や代金、契約の解除をめぐる争いで、あっせん・調停・仲裁を申請できます。契約の当事者の一方または双方が建設業者である場合が対象です。申請手数料は、請求額が100万円までならあっせん10,000円・調停20,000円、200万円ならあっせん12,000円・調停24,000円です。ほかに通信運搬費などがかかります。</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <p>
              自宅への訪問販売で契約した場合は、法律で決められた書面を受け取った日から数えて8日以内であれば、クーリング・オフができます。自分から業者を自宅に呼んで契約した場合は対象外になることがあるため、
              <Link href="/rule/cooling-off/" className="text-primary underline">外構・庭工事のクーリング・オフ</Link>
              で条件を確認してください。
            </p>
            <p className="text-xs text-gray-500">
              出典：国土交通省{" "}
              <a href="https://www.mlit.go.jp/totikensangyo/const/1_6_bt_000080.html" target="_blank" rel="noopener noreferrer" className="underline">建設業の許可とは</a>
              ／
              <a href="https://www.mlit.go.jp/nega-inf/about.html" target="_blank" rel="noopener noreferrer" className="underline">ネガティブ情報等検索サイトについて</a>
              ／
              <a href="https://www.mlit.go.jp/totikensangyo/const/totikensangyo_const_tk1_000073.html" target="_blank" rel="noopener noreferrer" className="underline">建設工事紛争審査会で取り扱う事件</a>
              ／
              <a href="https://www.mlit.go.jp/totikensangyo/const/totikensangyo_const_tk1_000076.html" target="_blank" rel="noopener noreferrer" className="underline">紛争処理に要する費用</a>
              、特定商取引法ガイド{" "}
              <a href="https://www.no-trouble.caa.go.jp/what/doortodoorsales/" target="_blank" rel="noopener noreferrer" className="underline">訪問販売</a>
              ／
              <a href="https://www.no-trouble.caa.go.jp/consultation/" target="_blank" rel="noopener noreferrer" className="underline">お問合せ窓口</a>
              （いずれも2026年12月29日確認。国の公表内容を要約し、200万円の手数料は算出表から計算）
            </p>
          </div>
        </div>
      )}

      {/* CTA */}
      <div className="bg-gradient-to-r from-accent to-blue-700 rounded-2xl p-8 text-white text-center mb-6">
        <h2 className="text-xl font-bold mb-2">{company.name}の無料見積もり</h2>
        <p className="text-blue-100 mb-4 text-sm">無料で複数の業者から見積もりを取得し、比較できます</p>
        <a
          href={company.officialUrl}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="bg-white text-accent px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors inline-block"
        >
          <span className="text-xs bg-accent text-white px-1.5 py-0.5 rounded font-bold mr-2">PR</span>
          公式サイトで無料見積もりを依頼する →
        </a>
      </div>

      {/* ガーデンプラス公式トップで確認した事実（2026-11-04 追加。trust-audit C7 対応。原文の表示を確認したものだけ） */}
      {slug === "garden-plus" && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <h2 className="text-lg font-bold mb-3 text-gray-800">公式サイトで確認できる施工事例と工事メニュー</h2>
          <div className="text-sm text-gray-700 leading-relaxed space-y-3">
            <p>
              ガーデンプラスの公式サイトのトップページには「施工事例 29818 件掲載中」と表示されています。施工事例は、トップページの「外構メニューから探す」にある次の12の区分から探せます。
            </p>
            <p>
              駐車スペース・車庫／駐輪スペース・自転車置き場／門柱・門まわり／ブロック塀・デザイン塀／アプローチ／境界・外周／デッキ・テラス／庭／花壇・植栽スペース／勝手口まわり・収納／犬走り／土留め・法面
            </p>
            <p>
              掲載件数は増減するため、最新の数は公式サイトでご確認ください。
            </p>
            <p className="text-xs text-gray-500">
              出典：<a href="https://www.garden.ne.jp/" target="_blank" rel="noopener noreferrer" className="underline">エクステリア外構工事を激安で提案 | 外構工事のガーデンプラス</a>（2026年11月4日確認）
            </p>
          </div>
        </div>
      )}

      {/* 公式情報にもとづく関連ページ（2026-11-01 追加。エクスショップ・ガーデンプラスのみ） */}
      {(slug === "ex-shop" || slug === "garden-plus") && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
          <h2 className="text-lg font-bold mb-3 text-gray-800">{company.name}の対応エリア・比較</h2>
          <ul className="space-y-2 text-sm">
            {slug === "ex-shop" ? (
              <li><Link href="/company/ex-shop/area/" className="text-primary underline">エクスショップの施工対応エリア（都道府県別の施工店数）</Link></li>
            ) : (
              <li><Link href="/company/garden-plus/shop/" className="text-primary underline">ガーデンプラスの店舗・対応エリア（都道府県別の拠点数）</Link></li>
            )}
            <li><Link href="/compare/ex-shop-vs-garden-plus/" className="text-primary underline">エクスショップとガーデンプラスの違い</Link></li>
          </ul>
        </div>
      )}

      {/* Other Companies */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-bold mb-4 text-gray-800">他の業者との比較</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {companies.filter((c) => c.slug !== slug).slice(0, 6).map((c) => (
            <Link
              key={c.slug}
              href={`/company/${c.slug}/`}
              className="text-center p-3 bg-bg rounded-lg hover:bg-emerald-100 transition-colors text-sm font-medium text-gray-700"
            >
              {c.name}
            </Link>
          ))}
        </div>
        <div className="text-center mt-4">
          <Link href="/ranking/" className="text-primary text-sm font-bold hover:underline">
            全10社の比較を見る →
          </Link>
        </div>
      </div>
    </div>
  );
}
