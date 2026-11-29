import { CmsHeroHeading, CmsLines } from "@/components/CmsText";
import { HeroVideo } from "@/components/HeroVideo";
import { RdFx } from "@/components/RdFx";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { fetchMicroCmsPageHero } from "@/lib/microcms";

// microCMS(slug="top")未設定時に使う初期文言。CMS側を消してもトップが壊れないようにする
const topHeroFallback = {
  kicker: "OCEAN QUEST — 海洋産業特化の人材紹介",
  heading: "日本の国土は、世界61位。\n深海の海水量は、世界【1位】。",
  lead: "海に眠っているのは資源だけじゃない。\nこのポテンシャルも。あなたのキャリアも。",
  sectionKicker: "日本は、深海で【世界一】の国だ。",
  sectionHeading: "水深5,000m以深の海水保有体積は世界1位。領海と排他的経済水域（約447万km²）は世界6位。",
};

const faqItems = [
  {
    question: "海洋産業とは？",
    answer:
      "海運、造船、漁業、洋上風力、海洋資源開発など、海の利用・開発・保全に関わる産業全体を指します。近年は洋上風力やAUV・ROVなどの新しい技術領域も拡大しています。",
  },
  {
    question: "未経験でも海洋業界へ転職できますか？",
    answer:
      "はい、可能です。海洋産業には専門知識が必要な仕事だけでなく、事業開発、営業、マーケティング、採用など幅広い職種があり、他業界での経験を活かして海洋業界へ転職する方が増えています。",
  },
  {
    question: "どのような企業を紹介していますか？",
    answer:
      "海運、造船、AUV・ROV、洋上風力、海洋土木、水産など、海洋産業に関わるさまざまな企業の求人・採用情報を扱っています。大手企業からスタートアップまで幅広くご紹介可能です。",
  },
  {
    question: "採用相談・キャリア相談は無料ですか？",
    answer:
      "はい、無料です。転職を検討していない段階での情報収集や、企業の採用に関するご相談もお気軽にご利用いただけます。",
  },
  {
    question: "地方企業でも相談できますか？",
    answer:
      "はい、対応しています。海洋産業は港湾や造船所など地方に拠点を持つ企業も多く、地域を問わずキャリア相談・採用相談を承っています。",
  },
];

const relatedKeywords = [
  "海洋産業とは",
  "海洋業界とは",
  "海洋企業一覧",
  "海洋転職",
  "海洋求人",
  "海洋エンジニアとは",
  "洋上風力とは",
];

const contents = [
  { title: "動画", body: "専門家インタビューと業界解説で、海洋産業のリアルを。", href: "/videos", cta: "見る" },
  { title: "note", body: "海洋産業の魅力とキャリアの可能性を、ブログで。", href: "/notes", cta: "読む" },
  { title: "イベント", body: "海洋産業に関わる人と企業が出会える場を、準備中。", href: "/events", cta: "知る" },
  { title: "海の地図（β）", body: "海流・港湾・灯台・海底ケーブルを、地図から探索。", href: "/map", cta: "探す" },
  { title: "ニュース", body: "洋上風力、海底ケーブル、漁業など、業界の動きをキーワードで自動収集。", href: "/news", cta: "読む" },
  { title: "キャリア診断", body: "11問・約3分。あなたに合う海の入口が、無料でわかる。", href: "/diagnosis", cta: "診断する" },
];

const industryTypes = [
  {
    title: "海洋空間活動型",
    body: "海・海底・沿岸・港湾など、海洋空間そのものを使う仕事。海運、漁業、洋上風力、海底資源、海底ケーブル、海洋調査。",
  },
  {
    title: "素材・サービス等供給型",
    body: "海の現場で使われるモノとサービスを供給する仕事。造船、船用機器、港湾設備、AUV・ROV・水中ロボット。",
  },
  {
    title: "海洋資源活用型",
    body: "海から得た資源を加工・流通・販売する仕事。水産加工、製塩、海藻・藻類活用、海洋バイオ。",
  },
];

export default async function Home() {
  const cms = await fetchMicroCmsPageHero("top");
  const hero = {
    kicker: cms?.kicker || topHeroFallback.kicker,
    heading: cms?.heading || topHeroFallback.heading,
    lead: cms?.lead || topHeroFallback.lead,
    sectionKicker: cms?.sectionKicker || topHeroFallback.sectionKicker,
    sectionHeading: cms?.sectionHeading || topHeroFallback.sectionHeading,
  };

  return (
    <main className="rd">
      <SiteHeader />
      <RdFx />

      {/* HERO: 温存していた「国土61位・海6位」を親サイトトップで使用 */}
      <section className="rd-hero">
        <div className="rd-hero-bg">
          <HeroVideo />
        </div>
        <div className="rd-hero-lockup" aria-label="Ocean Quest × POTENTIALIGHT">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="rd-lockup-oq" src="/images/brand/ocean-quest-logo.png" alt="Ocean Quest" />
          <span aria-hidden="true">×</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="rd-lockup-pl" src="/images/brand/potentialight-logo-white.png" alt="POTENTIALIGHT" />
        </div>
        <div className="rd-hero-inner">
          <p className="rd-kicker-w rd-rv">{hero.kicker}</p>
          <h1 className="rd-rv rd-rv-slow">
            <CmsHeroHeading text={hero.heading} />
          </h1>
          <p className="rd-hero-sub rd-rv rd-rv-slow">
            <CmsLines text={hero.lead} keyBase="hero-sub" />
          </p>
        </div>
        <div className="rd-scroll-cue">SCROLL</div>
      </section>

      {/* 余白 */}
      <section className="rd-breath">
        <p className="rd-line rd-rv">
          <CmsLines text={hero.sectionKicker} keyBase="breath" />
        </p>
        <small className="rd-rv">{hero.sectionHeading}</small>
      </section>

      {/* ストーリー */}
      <div className="rd-story">
        <div className="rd-story-row">
          <div className="rd-story-num rd-rv">
            12<small>倍</small>
          </div>
          <div className="rd-story-copy rd-rv">
            <span className="rd-tag">海のポテンシャル</span>
            <h2>
              国土の12倍の「現場」が、
              <br />
              海の中にある。
            </h2>
            <p>
              海運、造船、洋上風力、水中ロボット、海洋資源。社会を支える仕事と、日本の未来をつくる挑戦が、海には広がっています。
            </p>
            <details className="rd-story-more">
              <summary>なぜポテンシャルがあるのか、もっと詳しく</summary>
              <div className="rd-story-more-body">
                <div className="rd-more-item">
                  <p className="rd-more-lead">海は、地球の70%。</p>
                  <p>
                    地球規模の熱と物質の循環のほとんどは、海を舞台に起きています。生命の起源も海。地球という惑星を理解しようとすると、海は避けて通れません。
                  </p>
                </div>
                <div className="rd-more-item">
                  <p className="rd-more-lead">日本でしか採れない資源が、海の底に眠っている。</p>
                  <p>
                    メタンハイドレート（燃える氷）、海底熱水鉱床、コバルトリッチクラスト。世界6位のEEZ（約447万km²）の中に眠りますが、そのほとんどは水深2,000〜6,000m。採りに行く技術はこれからで、商業利用できる「最初の国」になれる可能性があります。深さで見ると、水深5,000m以深の海水保有体積は世界1位（笹川平和財団 海洋政策研究所調べ）。日本の海は、広さだけでなく深さでも世界屈指です。
                  </p>
                </div>
                <div className="rd-more-item">
                  <p className="rd-more-lead">探査に必要な技術が、すでに国内に揃っている。</p>
                  <p>
                    造船技術、素材、高性能センサー、精密機械、IT。海を探査・開発するために欠かせない産業基盤が日本には揃っています。4つのプレートが交わる地震大国だからこそ磨かれてきた、他国が真似しにくい強みです。
                  </p>
                </div>
                <div className="rd-more-item">
                  <p className="rd-more-lead">国も、本気で動き始めている。</p>
                  <p>
                    政府の成長戦略の重点分野に造船が入り、AUV（海のドローン）、革新的海底開発技術、海洋状況把握（MDA）の3テーマに投資が集まっています。あとは「どう産業化するか」のフェーズです。
                  </p>
                </div>
              </div>
            </details>
          </div>
        </div>
        <div className="rd-story-row">
          <div className="rd-story-num rd-rv">?</div>
          <div className="rd-story-copy rd-rv">
            <span className="rd-tag">情報のギャップ</span>
            <h2>
              それなのに、海の仕事は
              <br />
              ほとんど知られていない。
            </h2>
            <p>
              海洋転職や海洋求人の情報は、まだ十分に届いていません。求人票の職種名だけでは、その仕事が社会のどこにつながっているのか伝わらないからです。
            </p>
            <details className="rd-story-more">
              <summary>どんなギャップがあるのか、もっと詳しく</summary>
              <div className="rd-story-more-body">
                <div className="rd-more-item">
                  <p className="rd-more-lead">海は、生活のすぐ隣にある。なのに見えていない。</p>
                  <p>
                    ホルムズ海峡の緊張で、ガソリンは高騰し、ポテトチップスの袋は白黒になり、医療用手袋まで足りなくなりました。輸入の生命線は海。それでも私たちの目は、陸と宇宙にばかり向いています。
                  </p>
                </div>
                <div className="rd-more-item">
                  <p className="rd-more-lead">深海は、月の裏側より未知。</p>
                  <p>
                    海はまだ数%しか解明されていないと言われます。人類が宇宙に目を向け始めた一方で、地球の70%を占める海は、いまだにほぼ未開拓のフロンティアのままです。
                  </p>
                </div>
                <div className="rd-more-item">
                  <p className="rd-more-lead">「世界6位の資産」は、ほとんど語られない。</p>
                  <p>
                    失われた30年、GDP横ばい、物価高——聞こえてくるのはそんな話ばかり。でも日本には世界6位の海と、それを活かす技術があります。この事実が知られていないこと自体が、これから入る人のチャンスです。
                  </p>
                </div>
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* 写真だけ */}
      <section className="rd-bleed" aria-hidden="true">
        <div className="rd-bleed-bg" style={{ backgroundImage: "url('/images/backgrounds/shoreline.jpg')" }} />
        <p className="rd-rv rd-rv-slow">
          海の仕事を、
          <br />
          キャリアの選択肢に。
        </p>
      </section>

      {/* FOR YOU */}
      <section className="rd-foryou" aria-label="Ocean Questを使う3つの立場">
        <div className="rd-rv">
          <p className="rd-kicker">FOR YOU</p>
          <h2 className="rd-title">
            あなたは、<em>どの入口</em>から？
          </h2>
        </div>
        <div className="rd-foryou-list">
          <a className="rd-fy-row rd-rv" href="/diagnosis">
            <span className="rd-fy-no">01</span>
            <div>
              <h3>海の仕事に、転職したい。</h3>
              <p className="rd-d">
                海運、造船、AUV、洋上風力——異業種の経験がどう活きるか、診断とキャリア相談で一緒に整理します。
              </p>
            </div>
            <span className="rd-link">キャリア診断へ</span>
          </a>
          <a className="rd-fy-row rd-rv" href="#contents">
            <span className="rd-fy-no">02</span>
            <div>
              <h3>まず、海洋産業を知りたい。</h3>
              <p className="rd-d">どんな産業で、どんな仕事があるのか。動画とnoteで、わかりやすく発信しています。</p>
            </div>
            <span className="rd-link">コンテンツへ</span>
          </a>
          <a className="rd-fy-row rd-rv" href="/companies">
            <span className="rd-fy-no">03</span>
            <div>
              <h3>海洋人材を、採用したい。</h3>
              <p className="rd-d">
                海洋産業に特化した人材紹介で、貴社の仕事に経験を生かせる方をご紹介します。採用計画が固まっていない段階からご相談いただけます。
              </p>
            </div>
            <span className="rd-link">人材紹介へ</span>
          </a>
        </div>
      </section>

      {/* ABOUT: 誰のための何のためのサイトか。なぜ生まれたか */}
      <section className="rd-about" id="about">
        <div className="rd-rv">
          <p className="rd-kicker">WHY OCEAN QUEST</p>
          <h2 className="rd-title">
            世界に誇る日本の産業を、<em>海洋からもう一度</em>。
          </h2>
          <p className="rd-lead">
            海の仕事は、エネルギー・物流・食料など、日本の産業を支えています。洋上風力や水中ロボティクス、造船、養殖のように、これから人が必要になる領域も広がっています。けれど、求人を掲載するだけでは、また海洋の仕事を深く知らないまま言葉を重ねても、その仕事の面白さや社会とのつながりは伝わりきりません。Ocean
            Questは、海洋産業に特化した人材紹介サービスです。展示会や研究・開発の現場に足を運び、企業の事業と仕事を深く理解しているからこそ、他業界で経験を積んだ方にも、海の仕事の面白さを具体的な言葉でお伝えできます。一人でも多くの方が、海で働く選択肢を持てるようにします。
          </p>
        </div>
        <div className="rd-about-grid">
          <figure className="rd-about-photo rd-rv">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/minenaho-profile.jpg" alt="Ocean Questを運営するミネナホのプロフィール写真" />
            <figcaption>
              FOUNDER — 株式会社ポテンシャライト
              <br />
              Ocean Quest 責任者 ミネナホ
            </figcaption>
          </figure>
          <div className="rd-about-copy rd-rv">
            <h3>
              海洋産業に特化した、
              <br />
              人材紹介の入口をつくる。
            </h3>
            <p>
              世界6位の海を持つ国なのに、その海の仕事への入口は、まだ限られています——このサイトは、そのギャップから生まれました。
            </p>
            <p>
              だからこそ私は、海洋産業について日本で最も深く理解する人材紹介のパートナーでありたいと考えています。企業が求める人材と、個人のキャリアの可能性、その両方に向き合いながら、海洋産業に関わる人を増やしていきます。
            </p>
            <p className="rd-strong-line">海のしごとの面白さを、キャリアの選択肢に。</p>
          </div>
        </div>
      </section>

      {/* QUEST */}
      <section className="rd-quest" id="quest" aria-label="領域別Quest">
        <div className="rd-quest-inner">
          <div className="rd-rv">
            <p className="rd-kicker">OCEAN QUEST FAMILY</p>
            <h2 className="rd-title">
              領域を選んで、<em>深く潜る</em>。
            </h2>
          </div>
          <a className="rd-quest-feature rd-rv" href="/robotics">
            <div className="rd-quest-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/backgrounds/journey-deepsea.jpg" alt="QUEST 01 水中ロボティクスのしごと" />
            </div>
            <div className="rd-quest-copy">
              <span className="rd-qno">QUEST 01</span>
              <h3>
                水中ロボティクスの
                <br />
                しごと
              </h3>
              <p className="rd-d">
                人が潜れるのは、40m。日本の水中ロボットは、8,000m。ROV・AUVをつくる人、動かす人のための領域ガイド。
              </p>
              <span className="rd-link">この領域に潜る</span>
            </div>
          </a>
          <div className="rd-quest-next rd-rv">
            <p className="rd-qn">
              <span>QUEST 02 — COMING SOON</span>洋上風力のしごと
            </p>
            <p className="rd-qn">
              <span>QUEST 03 — COMING SOON</span>海運・造船のしごと
            </p>
          </div>
        </div>
      </section>

      {/* 3分類 */}
      <section className="rd-types" aria-label="海洋産業の3分類">
        <div className="rd-rv">
          <p className="rd-kicker">CATEGORY</p>
          <h2 className="rd-title">
            海洋産業は、<em>3つの型</em>でつかめる。
          </h2>
        </div>
        <div className="rd-tlist">
          {industryTypes.map(({ title, body }) => (
            <div className="rd-tlist-row rd-rv" key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
        <figure className="rd-types-map rd-rv">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/ocean-industry-map.jpg"
            alt="海洋産業を海洋空間活動型、素材・サービス等供給型、海洋資源活用型の3分類で整理した図"
            loading="lazy"
          />
        </figure>
        <p className="rd-src rd-rv">
          3分類（海洋空間活動型・素材・サービス等供給型・海洋資源活用型）は内閣府「海洋産業の活動状況に関する調査」（平成20年度）・第4期海洋基本計画等に基づく。各分類内の業種の整理・分類は、公開資料をもとにしたOcean
          Questによる独自の見解を含みます。
        </p>
      </section>

      {/* CONTENTS */}
      <section className="rd-contents" id="contents" aria-label="コンテンツ">
        <div className="rd-rv">
          <p className="rd-kicker">CONTENTS</p>
          <h2 className="rd-title">知ることから、始まる。</h2>
        </div>
        <div className="rd-contents-grid">
          {contents.map(({ title, body, href, cta }) => (
            <a className="rd-content-cell rd-rv" href={href} key={href}>
              <h3>{title}</h3>
              <p>{body}</p>
              <span className="rd-link">{cta}</span>
            </a>
          ))}
        </div>
      </section>

      {/* FOR COMPANIES */}
      <section className="rd-companies" id="companies" aria-label="企業の方へ">
        <div className="rd-companies-bg" style={{ backgroundImage: "url('/images/backgrounds/container-port.jpg')" }} />
        <div className="rd-companies-inner">
          <div className="rd-rv">
            <p className="rd-kicker">FOR COMPANIES</p>
            <h2>
              海洋産業の採用を、
              <br />
              人材紹介で支える。
            </h2>
            <p className="rd-lead-w">
              海洋産業で働いた経験のある方は限られています。海洋の経験者に加え、他業界で経験を積まれた方の中から、貴社の仕事に経験を生かせる方をご紹介します。求人票を作る前の段階から、ご相談ください。
            </p>
            <a className="rd-btn rd-btn-primary" href="/companies">
              人材紹介について見る
            </a>
          </div>
          <div className="rd-support-list rd-rv">
            <div>
              <span className="rd-sno">01</span>求人と事業を伺う
            </div>
            <div>
              <span className="rd-sno">02</span>求める経験を整理する
            </div>
            <div>
              <span className="rd-sno">03</span>候補者を探し、ご紹介する
            </div>
            <div>
              <span className="rd-sno">04</span>入社まで、双方に伴走する
            </div>
          </div>
        </div>
      </section>

      {/* FAQ + 検索キーワード（静かに） */}
      <section className="rd-faq" aria-label="よくある質問" style={{ paddingTop: "18vh" }}>
        <div className="rd-rv">
          <p className="rd-kicker">FAQ</p>
          <h2 className="rd-title">よくあるご質問</h2>
        </div>
        <div className="rd-faq-list rd-rv">
          {faqItems.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <div className="rd-keywords rd-rv">
          <p>よく検索されるキーワードから探す</p>
          <div className="rd-keywords-tags">
            {relatedKeywords.map((keyword) => (
              <a href="/notes" key={keyword}>
                {keyword}
              </a>
            ))}
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: {
                "@type": "Answer",
                text: answer,
              },
            })),
          }),
        }}
      />

      {/* FINAL */}
      <section className="rd-final" id="final">
        <div className="rd-final-bg" style={{ backgroundImage: "url('/images/backgrounds/harbor-sunset.jpg')" }} />
        <div className="rd-final-inner">
          <h2 className="rd-rv rd-rv-slow">
            世界6位の海が、
            <br />
            あなたを待っている。
          </h2>
          <p className="rd-final-sub rd-rv rd-rv-slow">
            キャリアの相談も、採用の相談も、無料です。
            <br />
            まずは、話すところから。
          </p>
          <div className="rd-final-ctas rd-rv">
            <a className="rd-btn rd-btn-primary" href="/contact">
              キャリア相談をする
            </a>
            <a className="rd-btn rd-btn-ghost" href="/companies">
              人材紹介について相談する
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
