import { RdFx } from "@/components/RdFx";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/seo";
import { fetchMicroCmsPageHero } from "@/lib/microcms";

export const metadata = pageMetadata({
  title: "企業向け人材紹介 | 海洋産業特化の人材紹介 | Ocean Quest",
  description:
    "海洋産業に特化した人材紹介。水中ロボティクス・洋上風力・造船・養殖などの企業に、海洋の経験者に加え、他業界で経験を積まれた方もご紹介します。",
  path: "/companies",
});

// 2026-11-30 人材紹介を主役に組み替え（ミネナホさん判断）。
// 業界を知る・企業を知る・魅力を理解する（旧6段階の前半）は、人材紹介を支える取り組みとして下に小さく残す。

// 人材紹介の流れ
const flow = [
  {
    title: "求人と事業を伺う",
    body: "募集の背景、仕事の中身、配属先のチーム、事業のこれからを伺います。求人票に書かれていないことまで理解したうえで、候補者の方にお伝えします。",
  },
  {
    title: "求める経験を整理する",
    body: "海洋の経験がなければ難しい部分と、自動車・電機・プラント・ITなど他業界の経験で生かせる部分を分けて整理し、探す範囲を広げます。",
  },
  {
    title: "候補者を探し、ご紹介する",
    body: "海洋産業に関心をお持ちの方や、他業界で経験を積まれた方に、貴社の仕事の面白さをお伝えしたうえでご紹介します。",
  },
  {
    title: "入社まで、双方に伴走する",
    body: "面接日程の調整から条件のすり合わせまでを担当し、候補者の方の不安や迷いも伺いながら、双方が納得したうえで入社を決められるよう支えます。",
  },
];

// 人材紹介を支える取り組み（旧6段階の 01〜03）
const approaches = [
  {
    step: "業界を知る",
    body: "記事・動画・海の地図などのメディアや広報・PRで、海の仕事を業界の外の方にも分かる言葉で発信しています。",
    services: ["Ocean Quest メディア", "広報・PR"],
  },
  {
    step: "企業を知る",
    body: "取材記事やSNSで、貴社の取り組みを発信します。会社名を知っていただく入口を増やします。",
    services: ["採用広報", "SNS運用"],
  },
  {
    step: "魅力を理解する",
    body: "事業・技術・仕事について伺い、候補者にとって何が魅力なのかを、専門外の方にも伝わる言葉にまとめます。",
    services: ["採用ブランディング", "魅力設計"],
  },
];

const defaultHero = {
  kicker: "FOR COMPANIES — 海洋産業特化の人材紹介",
  heading: "求める人材に、\n直接お会いいただくために。",
  lead: "Ocean Questは、海洋産業に特化した人材紹介サービスです。貴社の事業と仕事を理解したうえで、その経験を生かせる方を探し、ご紹介します。",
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
              人材紹介について相談する
            </a>
          </div>
        </div>
      </section>

      <section className="rd-sec" id="service" aria-label="人材紹介の流れ">
        <div className="rd-rv">
          <p className="rd-kicker">SERVICE</p>
          <h2 className="rd-title">
            海洋産業特化の、<em>人材紹介</em>。
          </h2>
          <p className="rd-lead">
            採用したい方に、直接お会いいただくことが目的です。求人と事業を深く理解したうえで候補者を探し、入社までを担当します。
          </p>
        </div>
        <div className="rd-tlist">
          {flow.map(({ title, body }) => (
            <div className="rd-tlist-row rd-rv" key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rd-dark-band" aria-label="他業界の経験を生かす">
        <div className="rd-dark-band-inner">
          <div className="rd-rv">
            <p className="rd-kicker">WHY OCEAN QUEST</p>
            <h2 className="rd-title">
              海洋の経験者だけでは、<em>人がそろわない</em>。
            </h2>
            <p className="rd-lead" style={{ color: "rgba(255,255,255,0.62)" }}>
              海の仕事は、エネルギー・物流・食料など、日本の産業を支えています。洋上風力や水中ロボティクスのように、これから人が必要になる領域も広がっています。一方で、海洋産業で働いた経験のある方は限られています。だからこそ、他業界で経験を積まれた方に、海の仕事の面白さを知っていただくことから始めます。
            </p>
          </div>
          <div className="rd-stat-row rd-stat-row-2">
            <div className="rd-stat rd-rv">
              <p className="rd-v">
                5<small>件 / 660件</small>
              </p>
              <p className="rd-l">海洋の経験を「必須」とする求人</p>
              <p className="rd-n">
                水中ロボティクス・洋上風力・造船・養殖の462社が公開している求人（代表的な求人を1社最大3件、計660件）を、Ocean Questが2026年11月に調べた結果。
              </p>
            </div>
            <div className="rd-stat rd-rv">
              <p className="rd-v" style={{ fontSize: "clamp(26px, 3vw, 44px)" }}>
                他業界の経験を、海の仕事に。
              </p>
              <p className="rd-n">
                応募の要件まで確かめられた242件のうち、237件は海洋の経験がなくても応募できる求人でした。自動車・電機・ITなどで培われた経験が、海の仕事でどう生きるのかを、候補者の方に具体的にお伝えします。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="rd-sec rd-approach" aria-label="採用を成功させるための取り組み">
        <div className="rd-rv">
          <p className="rd-kicker">APPROACH</p>
          <h2 className="rd-approach-title">採用を成功させるために、あわせて行っていること</h2>
          <p className="rd-approach-lead">
            求職者が限られる中で、まず「海が面白い」「この企業が面白い」と感じていただくことが、ご紹介の土台になります。人材紹介とあわせて、次の取り組みも行っています。
          </p>
        </div>
        <ol className="rd-approach-list">
          {approaches.map(({ step, body, services }, i) => (
            <li className="rd-rv" key={step}>
              <p className="rd-approach-no">{String(i + 1).padStart(2, "0")}</p>
              <h3>{step}</h3>
              <p>{body}</p>
              <ul className="rd-phase-tags" aria-label="対応するサービス">
                {services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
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
            採用計画が固まっていない段階でも大丈夫です。どのような方を探すかの整理から、一緒に進めます。
          </p>
          <div className="rd-final-ctas rd-rv">
            <a className="rd-btn rd-btn-primary" href="/contact">
              人材紹介について相談する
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
