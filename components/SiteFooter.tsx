import Link from "next/link";
import areas from "@/data/areas.json";
import rules from "@/data/rules.json";
import GrLogo from "@/components/top/GrLogo";

export default function SiteFooter() {
  return (
    <footer className="bg-secondary text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="mb-4"><GrLogo tone="light" size={32} /></h3>
            <p className="text-sm text-amber-100 leading-relaxed">
              庭・外構リフォームの費用相場、業者比較、見積もりに関する情報を発信する専門メディアです。
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-amber-200">外構業者の比較</h4>
            <ul className="space-y-2 text-sm text-amber-100">
              <li><Link href="/ranking/" className="hover:text-white transition-colors">外構業者の比較</Link></li>
              <li><Link href="/ranking/cheap/" className="hover:text-white transition-colors">外構費用を抑える方法</Link></li>
              <li><Link href="/ranking/estimate/" className="hover:text-white transition-colors">おすすめの見積もりサービス</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-amber-200">工事の種類</h4>
            <ul className="space-y-2 text-sm text-amber-100">
              <li><Link href="/work/wood-deck/" className="hover:text-white transition-colors">ウッドデッキ</Link></li>
              <li><Link href="/work/carport/" className="hover:text-white transition-colors">カーポート</Link></li>
              <li><Link href="/work/fence/" className="hover:text-white transition-colors">フェンス・塀</Link></li>
              <li><Link href="/work/concrete/" className="hover:text-white transition-colors">コンクリート舗装</Link></li>
              <li><Link href="/work/garden-room/" className="hover:text-white transition-colors">ガーデンルーム</Link></li>
            </ul>
            <h4 className="font-bold mb-3 mt-6 text-amber-200">法令・手続きガイド</h4>
            <ul className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-amber-100">
              <li><Link href="/rule/" className="hover:text-white transition-colors">ガイド一覧</Link></li>
              {rules.map((r) => (
                <li key={r.slug}>
                  <Link href={`/rule/${r.slug}/`} className="hover:text-white transition-colors">
                    {r.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-3 text-amber-200">費用・シーン</h4>
            <ul className="space-y-2 text-sm text-amber-100">
              <li><Link href="/cost/total/" className="hover:text-white transition-colors">外構費用の総まとめ</Link></li>
              <li><Link href="/scene/new-house/" className="hover:text-white transition-colors">新築外構</Link></li>
              <li><Link href="/scene/reform/" className="hover:text-white transition-colors">庭リフォーム</Link></li>
              <li><Link href="/scene/barrier-free/" className="hover:text-white transition-colors">バリアフリー</Link></li>
              <li><Link href="/scene/diy/" className="hover:text-white transition-colors">DIYと業者工事の併用</Link></li>
              <li><Link href="/scene/narrow/" className="hover:text-white transition-colors">狭小・変形地の庭</Link></li>
            </ul>
            <h4 className="font-bold mb-3 mt-6 text-amber-200">エリア別ガイド</h4>
            <ul className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-amber-100">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/area/${a.slug}/`} className="hover:text-white transition-colors">
                    {a.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/city/" className="hover:text-white transition-colors">
                  市区町村別
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-amber-700 mt-8 pt-6 text-xs text-amber-200">
          <p className="text-center mb-3">※当サイトは情報提供を目的としています。ご利用前に、各サービスの公式サイトにて最新情報をご確認ください。</p>
          <div className="flex flex-wrap justify-center gap-4 mb-3">
            <Link href="/about/" className="hover:text-white transition-colors">運営者情報</Link>
            <Link href="/terms/" className="hover:text-white transition-colors">利用規約</Link>
            <Link href="/privacy/" className="hover:text-white transition-colors">プライバシーポリシー</Link>
            <Link href="/content-policy/" className="hover:text-white transition-colors">記事の制作ポリシー</Link>
          </div>
          <p className="text-center"> 2025 庭リフォームナビ. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
