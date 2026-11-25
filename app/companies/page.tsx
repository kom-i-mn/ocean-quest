import { RdFx } from "@/components/RdFx";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/seo";
import { fetchMicroCmsPageHero } from "@/lib/microcms";

export const metadata = pageMetadata({
  title: "企業向け採用支援 | 海洋産業特化の採用パートナー | Ocean Quest",
  description:
    "海洋産業に特化した採用支援。採用戦略設計、採用ブランディング、専門人材スカウト、母集団形成まで、業界理解を土台に採用を設計します。",
  path: "/companies",
});

// 採用活動の6つの段階。段階ごとに「よくあるお悩み」→「できること」→「サービス名」の順で見せる
// （専門用語だけでは採用が初めての方に伝わらないため、お悩みから選べる形にしている）
const phases = [
  {
    step: "業界を知る",
    state: "海洋産業を、キャリアの選択肢として認識する",
    worry: "そもそも海の仕事が、転職を考える人に知られていない",
    can: "Ocean Questのメディア（記事・動画・海の地図など）や広報・PRで、海洋産業の仕事を業界の外の方にも分かる言葉で発信し、「海で働く」という選択肢を知っていただくきっかけをつくります。",
    services: ["Ocean Quest メディア", "広報・PR"],
  },
  {
    step: "企業を知る",
    state: "海洋産業の中に、どのような企業があるのかを知る",
    worry: "会社名を知られていないので、求人を出しても見つけてもらえない",
    can: "取材記事やSNSで貴社の取り組みを発信します。あわせて、求人サイトで候補者の方に直接メッセージをお送りし（ダイレクトリクルーティング）、貴社を知っていただく入口を増やします。",
    services: ["採用広報", "ダイレクトリクルーティング", "SNS運用"],
  },
  {
    step: "魅力を理解する",
    state: "企業・事業・技術・仕事の魅力を理解する",
    worry: "技術や事業はすごいのに、専門的すぎて候補者にうまく伝わらない",
    can: "事業・技術・仕事・働く方々について伺い、他社と比べてどこが強いのか、候補者にとって何が魅力なのかを、専門外の方にも伝わる言葉にまとめます（魅力設計）。",
    services: ["採用ブランディング", "魅力設計"],
  },
  {
    step: "興味・関心を持つ",
    state: "その企業で働くことに興味を持つ",
    worry: "会社の説明はしているのに、「ここで働いてみたい」と思ってもらえない",
    can: "まとめた魅力をもとに、会社説明の資料（採用ピッチ資料）や採用記事、採用サイトをつくり、候補者の方が読んで働く姿を思い描ける情報をお届けします。",
    services: ["採用ピッチ資料", "採用広報", "採用サイト制作"],
  },
  {
    step: "応募・転職を検討する",
    state: "自身の経験を活かせる仕事と出会う",
    worry: "応募が集まらない。海洋産業の経験者だけでは、必要な人数がそろわない",
    can: "海洋産業に関心をお持ちの方や、自動車・電機・ITなど他業界で経験を積まれた方の中から、貴社の仕事で経験を生かせる方をご紹介します。スカウトの送付や日程の調整など、採用の実務をお引き受けすることもできます（採用代行）。",
    services: ["海洋産業特化型人材紹介", "採用代行"],
  },
  {
    step: "選考・入社する",
    state: "企業と求職者の双方が納得したうえで入社する",
    worry: "面接で魅力を伝えきれない。内定をお出ししても辞退されてしまう",
    can: "面接での伝え方や選考の進め方を一緒に見直し、候補者の方の不安や迷いも伺いながら、企業と候補者の双方が納得したうえで入社を決められるよう支援します。",
    services: ["海洋産業特化型人材紹介", "採用コンサルティング"],
  },
];

const process = [
  "採用課題と事業フェーズのヒアリング",
  "職種・候補者・競合採用市場の整理",
  "スカウト文面、採用広報、コンテンツ導線の設計",
  "実行支援と週次改善",
];

const defaultHero = {
  kicker: "FOR COMPANIES — 企業向け採用支援",
  heading: "海洋産業の採用を、\n専門理解から設計する。",
  lead: "技術や事業の魅力が伝わりにくい海洋産業だからこそ、候補者に届く言葉と接点設計が重要です。採用ブランディング、スカウト、母集団形成、コンテンツ企画まで支援します。",
};

export default async function CompaniesPage() {
  const cmsHero = await fetchMicroCmsPageHero("companies");
  const hero = cmsHero ?? defaultHero;

  return (
    <main className="rd">
      <SiteHeader solid />
      <RdFx />

      <section className="rd-sub-hero">
        <div className="rd-sub-hero-bg" style={{ backgroundImage: "url('/images/backgrounds/port-cranes.jpg')" }} />
        <div className="rd-sub-hero-inner">
          <p className="rd-kicker-w rd-rv">{hero.kicker}</p>
          <h1 className="rd-rv rd-rv-slow">
            {hero.heading.split("\n").map((line, i) => (
              <span key={i}>
                {i > 0 && <br />}
                {line}
              </span>
            ))}
          </h1>
          <p className="rd-lead-w rd-rv rd-rv-slow">{hero.lead}</p>
          <div className="rd-final-ctas rd-rv" style={{ justifyContent: "flex-start", marginTop: 44 }}>
            <a className="rd-btn rd-btn-primary" href="/contact">
              採用支援を相談する
            </a>
          </div>
        </div>
      </section>

      <section className="rd-sec" id="support" aria-label="支援内容">
        <div className="rd-rv">
          <p className="rd-kicker">SUPPORT</p>
          <h2 className="rd-title">
            業界の認知拡大から、<em>採用決定まで</em>。
          </h2>
          <p className="rd-lead">
            海洋産業における人材不足に対し、採用活動の各段階に応じた支援を提供します。「いま、どこでつまずいているか」に近いお悩みから、必要な支援をお選びください。
          </p>
        </div>
        <ol className="rd-phase-list">
          {phases.map(({ step, state, worry, can, services }, i) => (
            <li className="rd-phase rd-rv" key={step}>
              <div className="rd-phase-head">
                <p className="rd-phase-no">{String(i + 1).padStart(2, "0")}</p>
                <h3>{step}</h3>
                <p className="rd-phase-state">{state}</p>
              </div>
              <div className="rd-phase-body">
                <p className="rd-phase-label">こんなお悩みのときに</p>
                <p className="rd-phase-worry">「{worry}」</p>
                <p className="rd-phase-label">Ocean Questができること</p>
                <p className="rd-phase-can">{can}</p>
                <ul className="rd-phase-tags" aria-label="対応するサービス">
                  {services.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <p className="rd-phase-close rd-rv">
          人材を獲得するだけでなく、海洋産業に関心を持つ人材の母集団そのものを広げる。
        </p>
      </section>

      <section className="rd-dark-band" aria-label="Ocean Questの特徴">
        <div className="rd-dark-band-inner">
          <div className="rd-rv">
            <p className="rd-kicker">WHY OCEAN QUEST</p>
            <h2 className="rd-title">
              採用支援とメディアを、<em>分けずに設計する</em>。
            </h2>
            <p className="rd-lead" style={{ color: "rgba(255,255,255,0.62)" }}>
              採用市場にまだ十分な認知がない領域では、求人票やスカウトだけでは候補者に届きません。Ocean
              Questは、業界理解のコンテンツ、企業の魅力発信、候補者への接点づくりを同時に組み立てます。
            </p>
          </div>
          <div className="rd-stat-row">
            <div className="rd-stat rd-rv">
              <p className="rd-v" style={{ fontSize: "clamp(26px, 3vw, 44px)" }}>
                採用ブランディング設計
              </p>
              <p className="rd-n">魅力の言語化から、候補者に届く発信まで。</p>
            </div>
            <div className="rd-stat rd-rv">
              <p className="rd-v" style={{ fontSize: "clamp(26px, 3vw, 44px)" }}>
                海洋産業特化の訴求整理
              </p>
              <p className="rd-n">業界文脈を踏まえた、伝わる訴求へ。</p>
            </div>
            <div className="rd-stat rd-rv">
              <p className="rd-v" style={{ fontSize: "clamp(26px, 3vw, 44px)" }}>
                スカウト改善と母集団形成
              </p>
              <p className="rd-n">週次の改善サイクルで、出会いを増やす。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="rd-sec" aria-label="相談後の進め方">
        <div className="rd-rv">
          <p className="rd-kicker">PROCESS</p>
          <h2 className="rd-title">
            相談後の、<em>進め方</em>。
          </h2>
        </div>
        <div className="rd-tlist">
          {process.map((item) => (
            <div className="rd-tlist-row rd-rv" key={item}>
              <h3>{item}</h3>
              <p />
            </div>
          ))}
        </div>
      </section>

      <section className="rd-final rd-sub-final">
        <div className="rd-final-bg" style={{ backgroundImage: "url('/images/backgrounds/container-port.jpg')" }} />
        <div className="rd-final-inner">
          <h2 className="rd-rv rd-rv-slow">
            求人票を作る前から、
            <br />
            相談できます。
          </h2>
          <p className="rd-final-sub rd-rv rd-rv-slow">
            採用計画が固まっていない段階でも大丈夫です。現状の整理から、一緒に。
          </p>
          <div className="rd-final-ctas rd-rv">
            <a className="rd-btn rd-btn-primary" href="/contact">
              採用について無料相談する
            </a>
            <a className="rd-btn rd-btn-ghost" href="/notes">
              発信コンテンツを見る
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
