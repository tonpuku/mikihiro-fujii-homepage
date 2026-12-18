document.addEventListener("DOMContentLoaded", () => {
  const current = window.location.pathname.split("/").pop() || "index.html";
  const siteBaseUrl = "https://tonpuku.github.io/mikihiro-fujii-homepage/";
  const siteImageUrl = `${siteBaseUrl}assets/img/site-logo-512.png`;
  const translations = {
    en: {
      "common.nav.home": "Home",
      "common.nav.cv": "CV",
      "common.nav.research": "Research",
      "common.nav.lecture": "Lecture",
      "common.nav.links": "Links",
      "common.language": "Language",
      "common.desktopView": "Desktop view",
      "common.mobileView": "Mobile view",
      "home.name": "Mikihiro Fujii",
      "home.profile": "Profile",
      "home.institution": "Institution",
      "home.institution.value": "Graduate School of Science, Nagoya City University",
      "home.email": "E-mail",
      "home.research": "Research",
      "home.research.value": "Mathematical analysis of nonlinear PDEs in fluid dynamics",
      "home.research.detail": "My research field is the mathematical analysis of nonlinear partial differential equations. In particular, I mainly study partial differential equations arising in fluid dynamics, such as the Navier-Stokes equations. The methods I use are primarily harmonic analysis, and I am interested in well/ill-posedness in scaling critical spaces and quantitive properties of solutions via the asymptotic behavior or singular limit.",
      "home.researchAreas": "Research Areas",
      "home.tag.navier": "Navier-Stokes equations",
      "home.tag.critical": "Critical spaces",
      "home.tag.fluid": "Fluid dynamics",
      "home.tag.qg": "Quasi-geostrophic equations",
      "home.tag.hall": "Hall-MHD system",
      "home.tag.boussinesq": "Boussinesq equations",
      "home.tag.compressible": "Compressible flows",
      "home.news.title": "NEWS",
      "home.news.papers": "Papers",
      "home.news.talks": "Talks",
      "home.news.other": "Other",
      "home.news.empty": "No current items.",
      "cv.eyebrow": "Curriculum Vitae",
      "cv.title": "CV",
      "cv.employment": "Employment",
      "cv.education": "Education",
      "cv.awards": "Awards",
      "cv.award.ncuResearchRecognition": "Research Achievement Recognition Program, Nagoya City University",
      "cv.award.takebe": "2026 MSJ Takebe Katahiro Prize",
      "cv.award.takebe.achievement": "Well-posedness and long time behavior of solutions for the fluid mechanics via the method of harmonic analysis",
      "cv.award.takebe.url": "https://www.mathsoc.jp/en/publicity/takebe2026-en.html",
      "cv.award.kyushuYoungMathematician": "Kyushu Young Mathematician Award, Kyushu Branch of the Mathematical Society of Japan",
      "cv.award.kyushuYoungPresentation": "Kyushu Young Mathematician Presentation Award, Kyushu Branch of the Mathematical Society of Japan",
      "cv.date.fy2020": "FY 2020",
      "cv.date.fy2019": "FY 2019",
      "cv.role.lecturer": "Lecturer",
      "cv.role.partTime": "Part-time Lecturer",
      "cv.role.assistantProfessor": "Assistant Professor",
      "cv.role.jspsPd": "JSPS Research Fellow (PD)",
      "cv.role.jspsDc": "JSPS Research Fellow (DC1)",
      "cv.role.ta": "Teaching Assistant",
      "cv.affiliation.ncu": "Nagoya City University",
      "cv.affiliation.fit": "Fukuoka Institute of Technology",
      "cv.affiliation.imiKyushu": "Institute of Mathematics for Industry, Kyushu University",
      "cv.affiliation.kyutech": "Kyushu Institute of Technology",
      "cv.affiliation.kyushuFacultyMath": "Faculty of Mathematics, Kyushu University",
      "cv.affiliation.kyushuGraduateMath": "Graduate School of Mathematics, Kyushu University",
      "cv.affiliation.kyushuUniversity": "Kyushu University",
      "cv.education.graduateMath": "Graduate School of Mathematics",
      "cv.education.undergraduateMath": "Faculty of Mathematics",
      "cv.date.2024-10.present": "October 2024 - present",
      "cv.date.2023-09.2024-03": "September 2023 - March 2024",
      "cv.date.2023-01.2024-09": "January 2023 - September 2024",
      "cv.date.2022-10.2023-03": "October 2022 - March 2023",
      "cv.date.2023-10.2024-03": "October 2023 - March 2024",
      "cv.date.2022-10.2022-12": "October 2022 - December 2022",
      "cv.date.2020-04.2022-09": "April 2020 - September 2022",
      "cv.date.2018-04.2020-09": "April 2018 - September 2020",
      "cv.date.2021-04.2022-09": "April 2021 - September 2022",
      "cv.date.2018-04.2022-09": "April 2018 - September 2022",
      "cv.date.2014-04.2018-03": "April 2014 - March 2018",
      "cv.date.2026-09": "September 2026",
      "research.eyebrow": "Papers and talks",
      "research.title": "Research",
      "research.description": "Mathematical analysis of nonlinear PDEs in fluid dynamics, especially Navier-Stokes type systems and critical function spaces.",
      "research.preprints": "Preprints",
      "research.journals": "Journal Papers (Peer Reviewed)",
      "research.proceedingsPeer": "Proceedings (Peer Reviewed)",
      "research.proceedings": "Proceedings (Without Peer Review)",
      "research.talks": "Talks",
      "research.funding": "Competitive Research Funding",
      "research.funding.ncu.period": "FY 2026",
      "research.funding.ncu.title": "Special Research Encouragement Grant for International Exchange",
      "research.funding.ncu.detail": "Nagoya City University",
      "research.funding.earlyCareer.period": "FY 2025–2028",
      "research.funding.earlyCareer.title": "Mathematical Analysis of Nonexistence for Stationary Problems in Two-Dimensional Viscous Fluid Equations",
      "research.funding.earlyCareer.detail": "JSPS KAKENHI, Grant-in-Aid for Early-Career Scientists (25K17279)",
      "research.funding.startUp.period": "FY 2023–2025",
      "research.funding.startUp.title": "Mathematical analysis for the compressible viscous rotating flow",
      "research.funding.startUp.detail": "JSPS KAKENHI, Grant-in-Aid for Research Activity Start-up (23K19011)",
      "research.funding.dc1.period": "FY 2020–2022",
      "research.funding.dc1.title": "Analysis of dispersive effects for partial differential equations appeared in the geophysical fluid dynamics",
      "research.funding.dc1.detail": "JSPS KAKENHI, Grant-in-Aid for JSPS Fellows (DC1, 20J20941)",
      "research.outreach": "Outreach Activities",
      "research.outreach.nikkei.date": "Released November 25, 2026",
      "research.outreach.nikkei.title": "Nikkei Science, January 2027 issue",
      "research.outreach.nikkei.detail": "Interviewed about the Navier-Stokes Millennium Prize Problem for the issue's feature on AI and mathematics.",
      "research.outreach.salon.date": "May 13, 2025",
      "research.outreach.salon.title": "Mathematical Analysis of the Navier-Stokes Equations",
      "research.outreach.salon.detail": "Talk at the 14th Science Salon, Nagoya City University.",
      "research.outreach.school.date": "April 11, 2023",
      "research.outreach.school.title": "Guest Lecture for High School Students",
      "research.outreach.school.detail": "Eisugakkan Senior High School",
      "research.outreach.kyushu.date": "October 6, 2021",
      "research.outreach.kyushu.title": "The World of Equations That Describe Physical Phenomena",
      "research.outreach.kyushu.detail": "Contributed a research article for high school and undergraduate students to the Kyushu University Faculty of Science newsletter.",
      "paper.eyebrow": "Paper Details",
      "paper.abstract": "Abstract",
      "paper.links": "Links",
      "paper.journal": "Journal",
      "paper.back": "Back to Research",
      "paper.notFound": "Paper not found.",
      "lecture.eyebrow": "Teaching",
      "lecture.title": "Lecture",
      "lecture.kyushuTa": "Teaching Assistant at Kyushu University",
      "lecture.kyutech": "Part-time Lecturer at Kyushu Institute of Technology",
      "lecture.fit": "Part-time Lecturer at Fukuoka Institute of Technology",
      "lecture.kyushu": "Lectures at Kyushu University",
      "lecture.ncu": "Lectures at Nagoya City University",
      "links.eyebrow": "Resources",
      "links.title": "Links",
      "links.ncu": "Nagoya City University",
      "links.kyushu": "Kyushu University"
    },
    ja: {
      "common.nav.home": "ホーム",
      "common.nav.cv": "略歴",
      "common.nav.research": "研究業績",
      "common.nav.lecture": "教育活動",
      "common.nav.links": "リンク",
      "common.language": "言語",
      "common.desktopView": "デスクトップ表示",
      "common.mobileView": "スマホ表示",
      "home.name": "藤井 幹大",
      "home.profile": "プロフィール",
      "home.institution": "所属",
      "home.institution.value": "名古屋市立大学大学院理学研究科",
      "home.email": "メール",
      "home.research": "研究分野",
      "home.research.value": "流体力学に現れる非線形偏微分方程式の数学解析",
      "home.research.detail": "私の研究分野は非線形偏微分方程式の数学解析であり，特にNavier-Stokes方程式などの流体力学に現れる偏微分方程式を主要な考察対象としております．研究においては調和解析的手法を主に用いており，スケール臨界空間における適切性・非適切性および解の定量的な性質を漸近挙動等を通じて調べることに興味があります．",
      "home.researchAreas": "研究テーマ",
      "home.tag.navier": "Navier-Stokes 方程式",
      "home.tag.critical": "臨界空間",
      "home.tag.fluid": "流体力学",
      "home.tag.qg": "準地衡流方程式",
      "home.tag.hall": "Hall-MHD 系",
      "home.tag.boussinesq": "Boussinesq 方程式",
      "home.tag.compressible": "圧縮性流体",
      "home.news.title": "NEWS",
      "home.news.papers": "論文情報",
      "home.news.talks": "講演情報",
      "home.news.other": "その他",
      "home.news.empty": "現在掲載する情報はありません．",
      "cv.eyebrow": "履歴",
      "cv.title": "略歴",
      "cv.employment": "職歴",
      "cv.education": "学歴",
      "cv.awards": "受賞歴",
      "cv.award.ncuResearchRecognition": "名古屋市立大学 研究成果顕彰",
      "cv.award.takebe": "2026年度日本数学会賞建部賢弘特別賞",
      "cv.award.takebe.achievement": "調和解析的手法による流体方程式の適切性と解の長時間挙動",
      "cv.award.takebe.url": "https://www.mathsoc.jp/publicity/takebe2026.html",
      "cv.award.kyushuYoungMathematician": "日本数学会九州支部会 九州若手数学賞",
      "cv.award.kyushuYoungPresentation": "日本数学会九州支部会 九州若手数学者発表賞",
      "cv.date.fy2020": "2020年度",
      "cv.date.fy2019": "2019年度",
      "cv.role.lecturer": "講師",
      "cv.role.partTime": "非常勤講師",
      "cv.role.assistantProfessor": "助教",
      "cv.role.jspsPd": "日本学術振興会特別研究員 (PD)",
      "cv.role.jspsDc": "日本学術振興会特別研究員 (DC1)",
      "cv.role.ta": "ティーチングアシスタント",
      "cv.affiliation.ncu": "名古屋市立大学大学院理学研究科",
      "cv.affiliation.fit": "福岡工業大学",
      "cv.affiliation.imiKyushu": "九州大学マス・フォア・インダストリ研究所",
      "cv.affiliation.kyutech": "九州工業大学",
      "cv.affiliation.kyushuFacultyMath": "九州大学数理学研究院",
      "cv.affiliation.kyushuGraduateMath": "九州大学大学院数理学府",
      "cv.affiliation.kyushuUniversity": "九州大学",
      "cv.education.graduateMath": "大学院数理学府",
      "cv.education.undergraduateMath": "理学部数学科",
      "cv.date.2024-10.present": "2024年10月 - 現在",
      "cv.date.2023-09.2024-03": "2023年9月 - 2024年3月",
      "cv.date.2023-01.2024-09": "2023年1月 - 2024年9月",
      "cv.date.2022-10.2023-03": "2022年10月 - 2023年3月",
      "cv.date.2023-10.2024-03": "2023年10月 - 2024年3月",
      "cv.date.2022-10.2022-12": "2022年10月 - 2022年12月",
      "cv.date.2020-04.2022-09": "2020年4月 - 2022年9月",
      "cv.date.2018-04.2020-09": "2018年4月 - 2020年9月",
      "cv.date.2021-04.2022-09": "2021年4月 - 2022年9月",
      "cv.date.2018-04.2022-09": "2018年4月 - 2022年9月",
      "cv.date.2014-04.2018-03": "2014年4月 - 2018年3月",
      "cv.date.2026-09": "2026年9月",
      "research.eyebrow": "論文・講演",
      "research.title": "研究業績",
      "research.description": "流体力学に現れる非線形偏微分方程式、特に Navier-Stokes 型方程式と臨界関数空間の数学解析を研究しています。",
      "research.preprints": "プレプリント",
      "research.journals": "査読付き学術論文",
      "research.proceedingsPeer": "査読付きプロシーディングス",
      "research.proceedings": "査読なしプロシーディングス",
      "research.talks": "講演履歴",
      "research.funding": "競争的研究資金",
      "research.funding.ncu.period": "2026年度",
      "research.funding.ncu.title": "特別研究奨励費（国際交流の推進事業）",
      "research.funding.ncu.detail": "名古屋市立大学",
      "research.funding.earlyCareer.period": "2025〜2028年度",
      "research.funding.earlyCareer.title": "2次元粘性流体方程式の定常問題に対する非可解性の数学解析",
      "research.funding.earlyCareer.detail": "日本学術振興会 科研費 若手研究（25K17279）",
      "research.funding.startUp.period": "2023〜2025年度",
      "research.funding.startUp.title": "圧縮性回転粘性流体方程式の数学解析とその応用",
      "research.funding.startUp.detail": "日本学術振興会 科研費 研究活動スタート支援（23K19011）",
      "research.funding.dc1.period": "2020〜2022年度",
      "research.funding.dc1.title": "地球流体力学に現れる偏微分方程式の分散効果に関する解析",
      "research.funding.dc1.detail": "日本学術振興会 科研費 特別研究員奨励費（DC1，20J20941）",
      "research.outreach": "アウトリーチ活動",
      "research.outreach.nikkei.date": "2026年11月25日発売",
      "research.outreach.nikkei.title": "『日経サイエンス』2027年1月号",
      "research.outreach.nikkei.detail": "特集「AI数学の衝撃」に関連して，Navier-Stokes方程式に関するミレニアム懸賞問題について取材を受けました．",
      "research.outreach.salon.date": "2025年5月13日",
      "research.outreach.salon.title": "Navier-Stokes方程式の数学解析",
      "research.outreach.salon.detail": "名古屋市立大学の第14回理学サロンで講演しました．",
      "research.outreach.school.date": "2023年4月11日",
      "research.outreach.school.title": "高校生向け出前講義",
      "research.outreach.school.detail": "英数学館高等学校",
      "research.outreach.kyushu.date": "2021年10月6日",
      "research.outreach.kyushu.title": "物理現象を記述する数式の世界",
      "research.outreach.kyushu.detail": "高校生・学部生向けの研究紹介記事を九州大学理学部ニュースに寄稿しました．",
      "paper.eyebrow": "論文詳細",
      "paper.abstract": "アブストラクト",
      "paper.links": "リンク",
      "paper.journal": "ジャーナル",
      "paper.back": "研究ページに戻る",
      "paper.notFound": "論文が見つかりませんでした。",
      "lecture.eyebrow": "教育",
      "lecture.title": "教育活動",
      "lecture.kyushuTa": "九州大学におけるティーチングアシスタント (TA)",
      "lecture.kyutech": "九州工業大学における非常勤講師",
      "lecture.fit": "福岡工業大学における非常勤講師",
      "lecture.kyushu": "九州大学における講義",
      "lecture.ncu": "名古屋市立大学における講義等",
      "links.eyebrow": "リソース",
      "links.title": "リンク",
      "links.ncu": "名古屋市立大学",
      "links.kyushu": "九州大学"
    }
  };

  const getInitialLanguage = () => {
    const stored = localStorage.getItem("site-language");
    return stored === "ja" || stored === "en" ? stored : "en";
  };

  const formulaBackgroundMarkup = String.raw`
      <div class="home-formula-bg page-formula-bg" aria-hidden="true">
        <div class="formula-field">
          <div class="formula-tile formula-tile-system formula-tile-half" style="--row: 1 / 3; --c: 1 / 7; --r: -6deg;">$$\begin{gathered}\partial_t \rho+\nabla\cdot(\rho u)=0\\ \partial_t(\rho u)+\nabla\cdot(\rho u\otimes u)+\nabla P(\rho)=\operatorname{div}\mathbb S(u)\end{gathered}$$</div>
          <div class="formula-tile formula-tile-half" style="--row: 1; --c: 7 / 13; --r: 4deg;">$$\partial_t\theta+R^\perp\theta\cdot\nabla\theta+\kappa\Lambda^\alpha\theta=f$$</div>
          <div class="formula-tile formula-tile-half" style="--row: 2; --c: 7 / 13; --r: -5deg;">$$\partial_t\omega+u\cdot\nabla\omega=0$$</div>
          <div class="formula-tile formula-tile-main formula-tile-long" style="--row: 3 / 5; --c: 2 / 12; --r: -4deg;">$$\begin{gathered}\partial_t u-\Delta u+(u\cdot\nabla)u+\nabla p=0\\ \nabla \cdot u = 0\end{gathered}$$</div>
          <div class="formula-tile formula-tile-system formula-tile-long" style="--row: 5 / 7; --c: 1 / 13; --r: 5deg;">$$\begin{gathered}\partial_t u-\Delta u+u\cdot\nabla u+\nabla p=(B\cdot\nabla)B\\ \partial_tB-\Delta B+u\cdot\nabla B-B\cdot\nabla u+\nabla\times((\nabla\times B)\times B)=0\\ \nabla\cdot u=\nabla\cdot B=0\end{gathered}$$</div>
          <div class="formula-tile formula-tile-system formula-tile-half" style="--row: 7 / 9; --c: 1 / 7; --r: -5deg;">$$\begin{gathered}\partial_t v-\Delta_{\rm h}v+v\cdot\nabla v+\nabla p=N\theta e_3\\ \partial_t\theta-\Delta_{\rm h}\theta+v\cdot\nabla\theta=-Nv_3\\ \nabla\cdot v=0\end{gathered}$$</div>
          <div class="formula-tile formula-tile-system formula-tile-half" style="--row: 7 / 9; --c: 7 / 13; --r: 4deg;">$$\begin{gathered}-\Delta U+(U\cdot\nabla)U+\nabla P=f\\ \nabla \cdot U = 0\end{gathered}$$</div>
          <div class="formula-tile formula-tile-system formula-tile-half" style="--row: 9 / 11; --c: 1 / 7; --r: 5deg;">$$\begin{gathered}\partial_tu+\Omega e_3\times u-\Delta u+(u\cdot\nabla)u+\nabla p=0\\ \nabla\cdot u=0\end{gathered}$$</div>
          <div class="formula-tile formula-tile-system formula-tile-half" style="--row: 9 / 11; --c: 7 / 13; --r: -6deg;">$$\begin{gathered}\partial_t \rho+\nabla\cdot(\rho u)=0\\ \varepsilon^2(\partial_tu+u\cdot\nabla u)+\nabla\rho=\varepsilon\nu\Delta u\end{gathered}$$</div>
          <div class="formula-tile formula-tile-system formula-tile-half" style="--row: 11 / 13; --c: 1 / 7; --r: -4deg;">$$\begin{gathered}\partial_t u-\Delta_{\rm h}u+(u\cdot\nabla)u+\nabla p=0\\ \nabla\cdot u=0\end{gathered}$$</div>
          <div class="formula-tile formula-tile-half" style="--row: 11; --c: 7 / 13; --r: 7deg;">$$\kappa\Lambda^\alpha\Theta+R^\perp\Theta\cdot\nabla\Theta=f$$</div>
          <div class="formula-tile formula-tile-half" style="--row: 12; --c: 7 / 13; --r: -5deg;">$$\partial_t\omega+u\cdot\nabla\omega-\Delta\omega=\omega\cdot\nabla u$$</div>
        </div>
      </div>`;

  const ensurePageFormulaBackground = () => {
    const main = document.querySelector("main");
    if (!main || main.querySelector(".home-formula-bg")) return;
    main.insertAdjacentHTML("afterbegin", formulaBackgroundMarkup);
  };

  const viewportMeta = document.querySelector('meta[name="viewport"]');
  const defaultViewport = viewportMeta?.getAttribute("content") || "width=device-width, initial-scale=1";
  const desktopViewport = "width=1100";
  let currentViewMode = localStorage.getItem("site-view-mode") === "desktop" ? "desktop" : "auto";
  const viewModeButton = document.createElement("button");
  viewModeButton.type = "button";
  viewModeButton.className = "view-mode-toggle";

  const updateViewModeButton = (language = document.documentElement.lang) => {
    const dictionary = translations[language] || translations.en;
    const isDesktopMode = currentViewMode === "desktop";
    const canShow = isDesktopMode || window.matchMedia("(max-width: 760px)").matches;
    viewModeButton.hidden = !canShow;
    viewModeButton.textContent = dictionary[isDesktopMode ? "common.mobileView" : "common.desktopView"];
    viewModeButton.setAttribute("aria-pressed", String(isDesktopMode));
  };

  const applyViewMode = (mode, { persist = true } = {}) => {
    currentViewMode = mode === "desktop" ? "desktop" : "auto";
    if (viewportMeta) {
      viewportMeta.setAttribute("content", currentViewMode === "desktop" ? desktopViewport : defaultViewport);
    }
    document.body.classList.toggle("force-desktop-view", currentViewMode === "desktop");
    if (persist) localStorage.setItem("site-view-mode", currentViewMode);
    updateViewModeButton();
  };

  const applyLanguage = (language) => {
    const dictionary = translations[language] || translations.en;
    const languageLabels = {
      ja: "日本語",
      en: "ENGLISH"
    };
    const shortLanguageLabels = {
      ja: "JA",
      en: "EN"
    };
    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      if (dictionary[key]) {
        element.textContent = dictionary[key];
      }
    });

    document.querySelectorAll("[data-lang-option]").forEach((button) => {
      const option = button.getAttribute("data-lang-option");
      const isActive = option === language;
      const label = languageLabels[option] || option;
      button.textContent = label;
      button.setAttribute("aria-label", label);
      button.dataset.shortLabel = shortLanguageLabels[option] || option.toUpperCase();
      button.setAttribute("aria-pressed", String(isActive));
    });

    document.querySelectorAll("[data-i18n-label]").forEach((element) => {
      const key = element.getAttribute("data-i18n-label");
      if (dictionary[key]) {
        element.setAttribute("aria-label", dictionary[key]);
      }
    });

    document.querySelectorAll("[data-i18n-href]").forEach((element) => {
      const key = element.getAttribute("data-i18n-href");
      if (dictionary[key]) {
        element.setAttribute("href", dictionary[key]);
      }
    });

    localStorage.setItem("site-language", language);
    renderNews(language);
    renderPaperDetail(language);
    applySubmittedLabels(language);
    updateViewModeButton(language);
  };

  const normalizeTitle = (value) =>
    value
      .replace(/\s+/g, " ")
      .replace(/--/g, "-")
      .replace(/[‐‑‒–—]/g, "-")
      .replace(/\$\\widehat\{L\^p\}\$/g, "critical \\widehat{L^p}")
      .replace(/\$3\$/g, "3")
      .replace(/\$2\$/g, "2")
      .replace(/\\widehat\{L\^p\}/g, "\\widehat{L^p}")
      .trim()
      .toLowerCase();

  const getPaperMap = () => {
    const papers = window.PAPERS || [];
    const map = new Map();
    papers.forEach((paper) => {
      map.set(normalizeTitle(paper.listTitle || paper.title), paper);
      map.set(normalizeTitle(paper.title), paper);
    });
    return map;
  };

  const linkResearchPapers = () => {
    if (!window.PAPERS || !document.querySelector(".paper-list")) return;
    const paperMap = getPaperMap();

    document.querySelectorAll(".paper-list li em").forEach((titleElement) => {
      const paper = paperMap.get(normalizeTitle(titleElement.textContent));
      if (!paper) return;

      const href = `paper.html?id=${encodeURIComponent(paper.id)}`;
      const parentLink = titleElement.closest("a");
      if (parentLink) {
        parentLink.href = href;
        return;
      }

      const link = document.createElement("a");
      link.href = href;
      titleElement.replaceWith(link);
      link.appendChild(titleElement);
    });
  };

  const cleanLine = (value) =>
    value
      .replace(/\s+/g, " ")
      .replace(/^[,\s]+/, "")
      .replace(/[.\s]+$/, "")
      .trim();

  const splitVenueAndYear = (value) => {
    const cleaned = cleanLine(value);
    const yearMatch = cleaned.match(/\((\d{4})\)/);
    if (!yearMatch) {
      const toAppearMatch = cleaned.match(/,\s*(to appear\.?.*)$/i);
      if (toAppearMatch) {
        return {
          venue: cleanLine(cleaned.slice(0, toAppearMatch.index)),
          year: "",
          suffix: cleanLine(toAppearMatch[1])
        };
      }
      return { venue: cleaned, year: "", suffix: "" };
    }

    return {
      venue: cleanLine(cleaned.slice(0, yearMatch.index)),
      year: yearMatch[1],
      suffix: cleanLine(cleaned.slice(yearMatch.index + yearMatch[0].length).replace(/^\s*,?\s*/, ""))
    };
  };

  function parseSubmittedMeta(value) {
    const match = String(value || "")
      .trim()
      .replace(/[.\s]+$/, "")
      .match(/^submitted(?:,\s*(.+))?$/i);
    return match ? { detail: match[1] || "" } : null;
  }

  function getSubmittedLabel(language = document.documentElement.lang) {
    return language === "ja" ? "投稿中" : "submitted";
  }

  function createSubmittedLabel(language = document.documentElement.lang) {
    const element = document.createElement("span");
    element.dataset.submittedLabel = "true";
    element.textContent = getSubmittedLabel(language);
    return element;
  }

  const journalPaperReferenceLinks = {
    "17": "paper.html?id=time-periodic-navier-stokes-whole-space"
  };

  const linkJournalPaperReferences = (element) => {
    if (!element) return;
    const text = element.textContent || "";
    const match = text.match(/Journal Paper (\d+)/);
    if (!match || !journalPaperReferenceLinks[match[1]]) return;

    element.textContent = "";
    element.append(text.slice(0, match.index));
    element.append("Journal Paper ");
    const link = document.createElement("a");
    link.href = journalPaperReferenceLinks[match[1]];
    link.textContent = match[1];
    element.appendChild(link);
    element.append(text.slice(match.index + match[0].length));
  };

  function applySubmittedLabels(language = document.documentElement.lang) {
    document.querySelectorAll("[data-submitted-label]").forEach((element) => {
      element.textContent = getSubmittedLabel(language);
    });
  }

  function appendPreprintIdentifier(parent, identifier) {
    if (!identifier) return;
    parent.append(", ");
    const identifierElement = document.createElement("span");
    identifierElement.className = "paper-preprint-id";
    identifierElement.textContent = identifier;
    parent.appendChild(identifierElement);
  }

  const getLocalDateKey = (date = new Date()) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  const getLocalizedValue = (value, language) => {
    if (value && typeof value === "object") {
      return value[language] || value.en || value.ja || "";
    }
    return value || "";
  };

  const formatNewsDate = (date, language) => {
    const match = String(date || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return date || "";
    const [, year, month, day] = match;
    if (language === "ja") {
      return `${Number(year)}年${Number(month)}月${Number(day)}日`;
    }
    const monthName = new Intl.DateTimeFormat("en", { month: "long" }).format(
      new Date(Number(year), Number(month) - 1, Number(day))
    );
    return `${monthName} ${Number(day)}, ${year}`;
  };

  const appendNewsText = (element, item, language) => {
    const text = String(getLocalizedValue(item.text, language));
    const linkText = String(getLocalizedValue(item.linkText, language));
    const href = String(getLocalizedValue(item.href, language));
    const linkIndex = linkText ? text.indexOf(linkText) : -1;

    if (!href || linkIndex < 0) {
      element.textContent = text;
      return;
    }

    element.append(text.slice(0, linkIndex));
    const link = document.createElement("a");
    link.className = "news-link";
    link.href = href;
    link.textContent = linkText;
    element.appendChild(link);
    element.append(text.slice(linkIndex + linkText.length));
  };

  const updateNewsListViewport = (list) => {
    const visibleItemCount = 5;
    const items = Array.from(list.children);
    const isScrollable = items.length > visibleItemCount;
    list.classList.toggle("news-list-scrollable", isScrollable);
    list.style.removeProperty("--news-list-max-height");
    if (!isScrollable) return;

    const rowGap = Number.parseFloat(getComputedStyle(list).rowGap) || 0;
    const visibleHeight = items
      .slice(0, visibleItemCount)
      .reduce((height, item) => height + item.getBoundingClientRect().height, 0);
    const gapHeight = rowGap * (visibleItemCount - 1);
    list.style.setProperty("--news-list-max-height", `${Math.ceil(visibleHeight + gapHeight)}px`);
  };

  const updateNewsListViewports = () => {
    document.querySelectorAll(".news-list").forEach(updateNewsListViewport);
  };

  const renderNews = (language = document.documentElement.lang) => {
    const groupsElement = document.querySelector("[data-news-groups]");
    if (!groupsElement) return;

    const dictionary = translations[language] || translations.en;
    const categories = ["papers", "talks", "other"];
    const newsItems = Array.isArray(window.NEWS) ? window.NEWS : [];
    groupsElement.textContent = "";

    categories.forEach((category) => {
      const groupElement = document.createElement("section");
      groupElement.className = "news-group";

      const heading = document.createElement("h3");
      heading.textContent = dictionary[`home.news.${category}`];
      groupElement.appendChild(heading);

      const list = document.createElement("ul");
      list.className = "news-list";
      list.classList.add(`news-list-${category}`);
      const categoryItems = newsItems
        .filter((item) => item.category === category)
        .sort((a, b) => {
          if (category === "talks") {
            return String(b.eventDate || "").localeCompare(String(a.eventDate || ""));
          }
          return String(b.date || "").localeCompare(String(a.date || ""));
        });

      if (!categoryItems.length) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "news-empty";
        emptyItem.textContent = dictionary["home.news.empty"];
        list.appendChild(emptyItem);
      } else {
        categoryItems.forEach((item) => {
          const newsItem = document.createElement("li");
          const message = document.createElement("span");
          message.className = "news-text";
          appendNewsText(message, item, language);

          if (category === "talks") {
            newsItem.className = "news-talk-item";
            newsItem.appendChild(message);
          } else {
            const date = document.createElement("time");
            date.className = "news-date";
            date.dateTime = item.date || "";
            date.textContent = formatNewsDate(item.date, language);
            newsItem.append(date, message);
          }
          list.appendChild(newsItem);
        });
      }

      groupElement.appendChild(list);
      groupsElement.appendChild(groupElement);
      updateNewsListViewport(list);
    });
  };

  const isNewPeriodActive = (newUntil) => {
    const until = String(newUntil || "").trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(until) && getLocalDateKey() <= until;
  };

  const appendNewBadge = (parent, newUntil) => {
    if (!isNewPeriodActive(newUntil)) return;
    const badge = document.createElement("span");
    badge.className = "paper-new-badge";
    badge.textContent = "NEW!!";
    badge.setAttribute("aria-label", "New");
    parent.appendChild(badge);
  };

  const getPreprintIdentifier = (paper) => {
    if (!paper || !paper.preprintUrl) return "";
    const url = paper.preprintUrl;
    const arxivMatch = url.match(/arxiv\.org\/(?:abs|pdf)\/([^?#/]+)/i);
    if (arxivMatch) return `arXiv:${arxivMatch[1].replace(/\.pdf$/i, "")}`;

    const halMatch = url.match(/hal\.science\/([^?#/]+)/i);
    if (halMatch) return `HAL: ${halMatch[1]}`;

    return paper.preprintLabel || "";
  };

  const getPaperDisplayJournal = (paper) => {
    if (!paper) return "";
    const identifier = getPreprintIdentifier(paper);
    if (identifier && /^submitted$/i.test(paper.journal || "")) {
      return `${paper.journal}, ${identifier}`;
    }
    return paper.journal || "";
  };

  const getPaperDetailJournal = (paper) => paper?.detailJournal || getPaperDisplayJournal(paper);

  const splitDetailJournalNameAndVolume = (value) => {
    const cleaned = cleanLine(value);
    const match = cleaned.match(/^(.+?)\s+([0-9][0-9A-Za-z.-]*)$/);
    if (!match) return { name: cleaned, volume: "" };
    return {
      name: cleanLine(match[1]),
      volume: cleanLine(match[2])
    };
  };

  const getPaperDetailJournalText = (journal, publicationDate, language = document.documentElement.lang) => {
    if (!journal) return "";
    const submittedMeta = parseSubmittedMeta(journal);
    if (submittedMeta) {
      return submittedMeta.detail ? `${getSubmittedLabel(language)}, ${submittedMeta.detail}` : getSubmittedLabel(language);
    }

    const { venue, year, suffix } = splitVenueAndYear(journal);
    const publicationDateText = getPublicationDateDisplayText(publicationDate, language);
    const { name, volume } = publicationDateText
      ? splitDetailJournalNameAndVolume(venue || journal)
      : { name: venue || journal, volume: "" };
    if (publicationDateText) {
      const detail = [volume, suffix].filter(Boolean).join(", ");
      return detail ? `${name} ${detail}` : name;
    }
    if (year) return `${name} (${year})${suffix ? `, ${suffix}` : ""}`;
    if (suffix) return `${name}, ${suffix}`;
    return name;
  };

  const formatPaperLists = () => {
    const paperMap = getPaperMap();
    document.querySelectorAll(".paper-list li").forEach((item) => {
      if (item.dataset.formattedPaper === "true") return;

      const titleElement = item.querySelector("em");
      if (!titleElement) return;

      const titleText = titleElement.textContent.trim();
      const fullText = item.textContent.replace(/\s+/g, " ").trim();
      const titleIndex = fullText.indexOf(titleText);
      if (titleIndex < 0) return;

      const paper = paperMap.get(normalizeTitle(titleText));
      const isPreprintSection =
        item.closest(".pub-section")?.querySelector("h2")?.dataset.i18n === "research.preprints";
      const preprintIdentifier = isPreprintSection ? getPreprintIdentifier(paper) : "";
      const authors = cleanLine(fullText.slice(0, titleIndex));
      const afterTitle = fullText.slice(titleIndex + titleText.length);
      const listJournal = paper?.journal ? getPaperDisplayJournal(paper) : afterTitle;
      const { venue, year, suffix } = splitVenueAndYear(listJournal);
      const isSubmittedPreprint = isPreprintSection && parseSubmittedMeta(venue);
      const venueText =
        isSubmittedPreprint
          ? preprintIdentifier
          : preprintIdentifier && !venue.toLowerCase().includes(preprintIdentifier.toLowerCase())
          ? cleanLine(`${venue}, ${preprintIdentifier}`)
          : venue;
      const existingLink = titleElement.closest("a");
      const titleHref = existingLink?.getAttribute("href") || "";
      const titleLine = document.createElement(titleHref ? "a" : "span");
      titleLine.className = "paper-title-line";
      if (titleHref) titleLine.href = titleHref;

      const titleEm = document.createElement("em");
      titleEm.textContent = titleText;
      titleLine.appendChild(titleEm);

      const titleRow = document.createElement("span");
      titleRow.className = "paper-title-row";
      titleRow.appendChild(titleLine);
      appendNewBadge(titleRow, paper?.newUntil || item.dataset.newUntil);

      const authorsLine = document.createElement("span");
      authorsLine.className = "paper-authors-line";
      authorsLine.textContent = authors;

      item.replaceChildren(authorsLine, titleRow);

      if (isSubmittedPreprint) {
        const metaLine = document.createElement("span");
        metaLine.className = "paper-year-line";
        metaLine.appendChild(createSubmittedLabel());
        appendPreprintIdentifier(metaLine, venueText);
        item.appendChild(metaLine);
      } else if (venueText) {
        const venueLine = document.createElement("span");
        venueLine.className = "paper-venue-line";
        venueLine.textContent = venueText;
        linkJournalPaperReferences(venueLine);
        if (year || suffix) {
          const yearElement = document.createElement("span");
          yearElement.className = "paper-year-inline";
          if (year) {
            venueLine.append(" ");
            yearElement.textContent = `(${year})${suffix ? `, ${suffix}` : ""}`;
          } else {
            yearElement.textContent = `, ${suffix}`;
          }
          linkJournalPaperReferences(yearElement);
          venueLine.appendChild(yearElement);
        }
        item.appendChild(venueLine);
      }

      item.dataset.formattedPaper = "true";
    });
  };

  const formatTalkLists = () => {
    document.querySelectorAll(".talk-list li").forEach((item) => {
      if (item.dataset.formattedTalk === "true") return;

      const metaElement = item.querySelector(".talk-meta");
      const metaText = metaElement?.textContent.trim() || "";
      const leadingText = cleanLine(item.textContent.replace(metaText, ""));
      const match = leadingText.match(/^(.+?),\s*「(.+?)」,\s*(.*)$/);
      if (!match) return;

      const authorsLine = document.createElement("span");
      authorsLine.className = "talk-authors-line";
      authorsLine.textContent = cleanLine(match[1]);

      const titleLine = document.createElement("span");
      titleLine.className = "talk-title-line";
      titleLine.textContent = `「${cleanLine(match[2])}」`;

      const venueLine = document.createElement("span");
      venueLine.className = "talk-venue-line";
      venueLine.textContent = cleanLine(match[3]).replace(/,+$/, "").trim();

      item.replaceChildren(authorsLine, titleLine, venueLine);

      if (metaText) {
        const dateLine = document.createElement("span");
        dateLine.className = "talk-date-line";
        dateLine.textContent = metaText;
        item.appendChild(dateLine);
      }

      item.dataset.formattedTalk = "true";
    });
  };

  const applyReverseListNumbering = () => {
    document.querySelectorAll(".paper-list").forEach((list) => {
      list.style.setProperty("--paper-list-start", String(list.children.length + 1));
      list.dataset.reverseNumbering = "true";
      list.setAttribute("reversed", "");
    });

    document.querySelectorAll(".talk-list").forEach((list) => {
      list.style.setProperty("--talk-list-start", String(list.children.length + 1));
      list.dataset.reverseNumbering = "true";
      list.setAttribute("reversed", "");
    });
  };

  const setVisible = (element, isVisible) => {
    if (!element) return;
    element.hidden = !isVisible;
  };

  const stripTex = (text) =>
    String(text || "")
      .replace(/\\widehat\{([^}]+)\}/g, "$1")
      .replace(/\\mathbb\{([^}]+)\}/g, "$1")
      .replace(/\\dot\{([^}]+)\}/g, "$1")
      .replace(/\\[a-zA-Z]+/g, "")
      .replace(/\$+/g, "")
      .replace(/[{}]/g, "")
      .replace(/\s+/g, " ")
      .trim();

  const setMeta = (attribute, key, content) => {
    if (!content) return;
    let meta = document.head.querySelector(`meta[${attribute}="${key}"]`);
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute(attribute, key);
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", content);
  };

  const setCanonical = (href) => {
    if (!href) return;
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = href;
  };

  const setJsonLd = (id, data) => {
    let script = document.getElementById(id);
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = id;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  };

  const getPublicationIsoDate = (publicationDate) => {
    const text = publicationDate?.en || "";
    const match = text.match(/([A-Z][a-z]+)\s+([0-9]{1,2}),\s+([0-9]{4})$/);
    if (!match) return "";
    const months = {
      January: "01",
      February: "02",
      March: "03",
      April: "04",
      May: "05",
      June: "06",
      July: "07",
      August: "08",
      September: "09",
      October: "10",
      November: "11",
      December: "12"
    };
    const month = months[match[1]];
    if (!month) return "";
    return `${match[3]}-${month}-${match[2].padStart(2, "0")}`;
  };

  const getPublicationDateDisplayText = (publicationDate, language) => {
    const text =
      typeof publicationDate === "string"
        ? publicationDate
        : publicationDate?.[language] || publicationDate?.en || "";
    return text
      .replace(/^(Published online|Available online|Published)[:：]?\s*/i, "")
      .replace(/^(オンライン公開|オンライン出版|出版)[:：]?\s*/, "")
      .trim();
  };

  const getJournalName = (journal) => {
    if (!journal) return "";
    if (parseSubmittedMeta(journal)) return "";
    return splitVenueAndYear(journal).venue || journal.replace(/\s*\([0-9]{4}\)\s*$/, "").trim();
  };

  const updatePaperSeo = (paper, id) => {
    const cleanTitle = stripTex(paper.listTitle || paper.title);
    const displayJournal = getPaperDetailJournal(paper);
    const paperUrl = `${siteBaseUrl}paper.html?id=${encodeURIComponent(id)}`;
    const description = stripTex(
      `${cleanTitle} by ${paper.authors}. ${displayJournal ? `${displayJournal}. ` : ""}Abstract, preprint links, and journal links.`
    );
    const shortDescription = description.length > 220 ? `${description.slice(0, 217)}...` : description;

    document.title = `${cleanTitle} | Mikihiro Fujii`;
    setCanonical(paperUrl);
    setMeta("name", "description", shortDescription);
    setMeta("property", "og:type", "article");
    setMeta("property", "og:title", `${cleanTitle} | Mikihiro Fujii`);
    setMeta("property", "og:description", shortDescription);
    setMeta("property", "og:url", paperUrl);
    setMeta("property", "og:image", siteImageUrl);
    setMeta("name", "twitter:title", `${cleanTitle} | Mikihiro Fujii`);
    setMeta("name", "twitter:description", shortDescription);
    setMeta("name", "twitter:image", siteImageUrl);

    const datePublished = getPublicationIsoDate(paper.publicationDate);
    if (datePublished) {
      setMeta("property", "article:published_time", datePublished);
    }

    const sameAs = [paper.preprintUrl, paper.journalUrl].filter(Boolean);
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": "ScholarlyArticle",
      headline: cleanTitle,
      name: cleanTitle,
      author: paper.authors.split(",").map((name) => ({
        "@type": "Person",
        name: name.trim()
      })),
      url: paperUrl,
      image: siteImageUrl,
      inLanguage: ["en", "ja"],
      abstract: stripTex(getPaperOverview(paper, "en")).slice(0, 5000),
      sameAs
    };
    const journalName = getJournalName(paper.journal);
    if (journalName && !/^submitted$/i.test(journalName)) {
      jsonLd.isPartOf = {
        "@type": "Periodical",
        name: journalName
      };
    }
    if (datePublished) {
      jsonLd.datePublished = datePublished;
    }
    setJsonLd("paper-json-ld", jsonLd);
  };

  const setJournalMeta = (element, journal, publicationDate, language = document.documentElement.lang) => {
    if (!element) return;
    element.textContent = "";
    if (!journal) {
      setVisible(element, false);
      return;
    }

    const submittedMeta = parseSubmittedMeta(journal);
    if (submittedMeta) {
      const submittedLine = document.createElement("span");
      submittedLine.className = "paper-detail-journal-year";
      submittedLine.appendChild(createSubmittedLabel(language));
      appendPreprintIdentifier(submittedLine, submittedMeta.detail);
      element.appendChild(submittedLine);
      setVisible(element, true);
      return;
    }

    const { venue, year, suffix } = splitVenueAndYear(journal);
    const publicationDateText = getPublicationDateDisplayText(publicationDate, language);
    const { name, volume } = publicationDateText
      ? splitDetailJournalNameAndVolume(venue || journal)
      : { name: venue || journal, volume: "" };
    const nameElement = document.createElement("span");
    nameElement.className = "paper-detail-journal-name";
    nameElement.textContent = name;
    element.appendChild(nameElement);

    if (year || suffix) {
      const yearText = publicationDateText
        ? [volume, suffix].filter(Boolean).join(", ")
        : year
        ? `(${year})${suffix ? `, ${suffix}` : ""}`
        : `, ${suffix}`;
      if (yearText) {
        const yearElement = document.createElement("span");
        yearElement.className = "paper-detail-journal-year";
        element.append(yearText.startsWith(",") ? "" : " ");
        yearElement.textContent = yearText;
        element.appendChild(yearElement);
      }
    }

    if (publicationDateText) {
      element.append("\n");
      const dateElement = document.createElement("span");
      dateElement.className = "paper-detail-publication-date";
      dateElement.textContent = publicationDateText;
      element.appendChild(dateElement);
    }

    setVisible(element, true);
  };

  const getPaperOverview = (paper, language) =>
    paper?.abstract?.[language] ||
    paper?.abstract?.en ||
    paper?.commentary?.[language] ||
    paper?.commentary?.en ||
    "";

  const getPaperOverviewLabel = (paper, language, dictionary) =>
    paper?.overviewLabel?.[language] ||
    paper?.overviewLabel?.en ||
    dictionary["paper.abstract"];

  const renderPaperOverview = (element, text) => {
    if (!element) return;
    element.textContent = "";
    const paragraphs = String(text || "")
      .split(/\n{2,}/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);
    paragraphs.forEach((paragraph) => {
      const paragraphElement = document.createElement("p");
      paragraphElement.textContent = paragraph;
      element.appendChild(paragraphElement);
    });
  };

  function renderPaperDetail(language) {
    const detail = document.querySelector("[data-paper-detail]");
    if (!detail || !window.PAPERS) return;

    const dictionary = translations[language] || translations.en;
    const id = new URLSearchParams(window.location.search).get("id");
    const paper = window.PAPERS.find((candidate) => candidate.id === id);
    const titleElement = document.querySelector("[data-paper-title]");
    const authorsElement = document.querySelector("[data-paper-authors]");
    const journalMetaElement = document.querySelector("[data-paper-journal-meta]");
    const overviewHeadingElement = document.querySelector("[data-paper-overview-heading]");
    const abstractElement = document.querySelector("[data-paper-abstract]");
    const preprintRow = document.querySelector("[data-paper-preprint-row]");
    const preprintLabel = document.querySelector("[data-paper-preprint-label]");
    const preprintLink = document.querySelector("[data-paper-preprint-link]");
    const journalRow = document.querySelector("[data-paper-journal-row]");
    const journalLink = document.querySelector("[data-paper-journal-link]");

    if (!paper) {
      document.title = `${dictionary["paper.notFound"]} | Mikihiro Fujii`;
      if (titleElement) titleElement.textContent = dictionary["paper.notFound"];
      if (authorsElement) authorsElement.textContent = "";
      setJournalMeta(journalMetaElement, "");
      if (overviewHeadingElement) overviewHeadingElement.textContent = dictionary["paper.abstract"];
      if (abstractElement) abstractElement.textContent = "";
      setVisible(preprintRow, false);
      setVisible(journalRow, false);
      return;
    }

    if (titleElement) titleElement.textContent = paper.title;
    if (authorsElement) authorsElement.textContent = paper.authors;
    updatePaperSeo(paper, id);
    setJournalMeta(journalMetaElement, getPaperDetailJournal(paper), paper.publicationDate, language);
    if (overviewHeadingElement) {
      overviewHeadingElement.textContent = getPaperOverviewLabel(paper, language, dictionary);
    }
    renderPaperOverview(abstractElement, getPaperOverview(paper, language));

    if (paper.preprintUrl) {
      setVisible(preprintRow, true);
      if (preprintLabel) preprintLabel.textContent = paper.preprintLabel || "arXiv";
      if (preprintLink) {
        preprintLink.href = paper.preprintUrl;
        preprintLink.textContent = paper.preprintUrl;
      }
    } else {
      setVisible(preprintRow, false);
    }

    if (paper.journalUrl) {
      setVisible(journalRow, true);
      if (journalLink) {
        journalLink.href = paper.journalUrl;
        journalLink.textContent =
          getPaperDetailJournalText(getPaperDetailJournal(paper), paper.publicationDate, language) || paper.journalUrl;
      }
    } else {
      setVisible(journalRow, false);
    }
  }

  document.querySelectorAll(".site-nav a").forEach((link) => {
    const target = link.getAttribute("href");
    if (target === current || (current === "paper.html" && target === "research.html")) {
      link.setAttribute("aria-current", "page");
    }
  });

  document.querySelectorAll("[data-lang-option]").forEach((button) => {
    button.addEventListener("click", () => {
      applyLanguage(button.getAttribute("data-lang-option"));
      renderMath();
    });
  });

  viewModeButton.addEventListener("click", () => {
    applyViewMode(currentViewMode === "desktop" ? "auto" : "desktop");
  });
  document.body.appendChild(viewModeButton);
  window.addEventListener("resize", () => {
    updateViewModeButton();
    updateNewsListViewports();
  });
  applyViewMode(currentViewMode, { persist: false });

  linkResearchPapers();
  formatPaperLists();
  formatTalkLists();
  applyReverseListNumbering();
  ensurePageFormulaBackground();
  applyLanguage(getInitialLanguage());

  function renderMath() {
    if (!window.renderMathInElement) return;
    window.renderMathInElement(document.body, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\[", right: "\\]", display: true },
        { left: "\\(", right: "\\)", display: false },
        { left: "$", right: "$", display: false }
      ],
      ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
      throwOnError: false,
      trust: false
    });
  }

  renderMath();
});
