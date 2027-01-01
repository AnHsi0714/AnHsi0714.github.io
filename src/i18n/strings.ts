/** 句子中間有一個定時替換的詞（見 RotatingWord）：before + 詞 + after */
export interface RotatingSentence {
  before: string;
  words: string[];
  after: string;
}

export interface Strings {
  nav: {
    skipToContent: string;
    about: string;
    experience: string;
    projects: string;
    articles: string;
    gallery: string;
    dreams: string;
    friends: string;
    devComponents: string;
    devCreature: string;
    devCreatureBuilder: string;
    playground: string;
    cv: string;
  };
  playground: {
    title: string;
    subtitle: string;
    galleryDesc: string;
    dreamsDesc: string;
    friendsDesc: string;
    devComponentsDesc: string;
    devCreatureDesc: string;
    devCreatureBuilderDesc: string;
    miniWorksLabel: string;
    miniWorksDesc: string;
    miniWorks: {
      title: string;
      subtitle: string;
      backToPlayground: string;
      nameCardLabel: string;
      nameCardDesc: string;
      brandGuideLabel: string;
      brandGuideDesc: string;
      weatherBoxLabel: string;
      weatherBoxDesc: string;
      weatherBoxCaption: string;
      notFoundTitle: string;
      notFoundDesc: string;
      backToList: string;
    };
  };
  languageToggle: {
    switchToEnglish: string;
    switchToChinese: string;
    hintToEnglish: string;
    hintToChinese: string;
  };
  common: {
    filterSort: string;
    searchTitle: string;
    keywordPlaceholder: string;
    startMonth: string;
    endMonth: string;
    startDate: string;
    endDate: string;
    sort: string;
    newest: string;
    oldest: string;
    viewGithub: string;
    noPreviewImage: string;
    filterAll: string;
    filterFeatured: string;
    filterNotFeatured: string;
    featuredFilterLabel: string;
    backToHome: string;
    pageNotFoundTitle: string;
    pageNotFoundDesc: string;
    loading: string;
  };
  home: {
    titleZh: string;
    titleEn: string;
    /** 純文字版簡介，給 meta description 用 */
    bio: string;
    /** 標題下的主色標語 */
    tagline: string;
    /** 標語下的簡介，結尾的詞會輪播 */
    bioRotating: RotatingSentence;
    aboutMe: string;
    viewProjects: string;
    featuredProjects: string;
    featuredProjectsGoto: (group: number) => string;
    featuredArticles: string;
    featuredArticlesGoto: (group: number) => string;
    explore: string;
    advisor: string;
    quickLinkExperience: string;
    quickLinkExperienceDesc: string;
    quickLinkArticles: string;
    quickLinkArticlesDesc: string;
    quickLinkGallery: string;
    quickLinkGalleryDesc: string;
    quickLinkProjects: string;
    quickLinkProjectsDesc: string;
    quickLinkMiniWorks: string;
    quickLinkMiniWorksDesc: string;
    email: string;
  };
  about: {
    skills: string;
    education: string;
    researchInterests: string;
    researchStatement: string;
    researchOutcomes: string;
    experience: string;
    viewFullExperience: string;
    interests: string;
    downloadResume: string;
    resumeDownloadStarted: string;
    professionalDirection: string;
  };
  experience: {
    title: string;
    subtitle: string;
    otherAwards: string;
    viewPhotos: string;
    viewPhotoGoto: (index: number) => string;
    previousPhoto: string;
    nextPhoto: string;
  };
  projects: {
    title: string;
    subtitle: string;
    subtitleRotating: RotatingSentence;
    status: Record<"todo" | "in-progress" | "done", string>;
    noMatch: string;
    tryAdjustFilter: string;
    notFoundTitle: string;
    notFoundDesc: string;
    backToList: string;
    period: string;
    teamSize: (count: number) => string;
    advisor: string;
    featuredSectionTitle: string;
    allSectionTitle: string;
    tableOfContents: string;
  };
  articles: {
    title: string;
    subtitle: string;
    sectionAll: string;
    sectionAcademic: string;
    sectionTechnical: string;
    sectionReading: string;
    sectionNotes: string;
    searchLabel: string;
    minRating: string;
    unlimited: string;
    andAbove: string;
    noMatch: string;
    tryAdjustFilter: string;
    notFoundTitle: string;
    notFoundDesc: string;
    backToList: string;
    featuredSectionTitle: string;
    allSectionTitle: string;
    ratingLabel: (rating: number) => string;
    draftBadge: string;
    writtenLabel: string;
    readingTime: (minutes: number) => string;
    tableOfContents: string;
    previousArticle: string;
    nextArticle: string;
  };
  gallery: {
    title: string;
    tagline: RotatingSentence;
    subtitle: string;
    noMatch: string;
    tryAdjustFilter: string;
    back: string;
    notFound: string;
    viewOnOpenProcessing: string;
    saveHint: (key: string) => string;
    // 篩選標籤跟 hints 分開：篩選只需要「有沒有拖曳互動」這麼粗的分類，
    // drag-draw／drag-physics 兩種 interaction 在這裡合併成同一個 drag。
    // living 不是互動類型，是額外疊加的標籤：畫面會自己持續變化、不需要
    // 任何操作就值得留著看的作品（見 sketches/index.ts 的 animated 欄位）。
    tags: Record<
      | "click-regenerate"
      | "drag"
      | "mouse-move"
      | "keyboard-game"
      | "button-game"
      | "static"
      | "living",
      string
    >;
    hints: Record<
      | "click-regenerate"
      | "drag-draw"
      | "keyboard-game"
      | "button-game"
      | "drag-physics"
      | "mouse-move",
      string
    >;
    // living 作品在作品詳細頁的操作提示裡額外加一句，跟 hints 分開放
    // （不是互動說明，是告訴觀者不用做任何事，畫面自己會變）。
    livingHint: string;
    // 單一作品的脈絡圖（/gallery?lineage=slug）：從說明卡或作品頁進入，只畫這件所在的家族
    lineage: {
      title: (name: string) => string;
      open: string;
      backToWall: string;
      intro: string;
      fork: string;
      concept: string;
      forkedFrom: string;
      forks: string;
      concepts: string;
    };
  };
  dreams: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    status: {
      achieved: string;
      "in-progress": string;
      "not-started": string;
    };
    filterAll: string;
    showAll: (count: number) => string;
    showLess: string;
  };
  friends: {
    title: string;
    subtitle: string;
    iHaveCode: string;
    backendNotConfigured: string;
    loading: string;
    loadFailed: string;
    emptyTitle: string;
    emptyDesc: string;
    prev: string;
    next: string;
    goto: (index: number, nickname: string) => string;
    gotoPlain: (nickname: string) => string;
    openDetail: (nickname: string) => string;
    dragToRotate: string;
    threeDCreature: string;
  };
  term: {
    inThisProject: string;
    inThisArticle: string;
    viewNode: string;
  };
  knowledge: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    categoryNames: Record<string, string>;
    subcategoryNames: Record<string, string>;
    allSubcategories: string;
    noMatch: string;
    tryAdjustFilter: string;
    notFoundTitle: string;
    notFoundDesc: string;
    backToList: string;
    backToGraph: string;
    relatedProjects: string;
    relatedArticles: string;
    relatedNodes: string;
    timeline: string;
    relationType: Record<
      "prerequisite" | "related" | "applies-to" | "contrasts-with",
      string
    >;
    entryPointHint: string;
    relatedKnowledge: string;
    tableOfContents: string;
    gotoApplication: (group: number) => string;
    graphViewLabel: string;
    graphViewTitle: string;
    graphViewSubtitle: string;
    graphViewMobileNotice: string;
    graphFullscreen: string;
    graphExitFullscreen: string;
  };
  creator: {
    inviteCode: string;
    inviteCodePlaceholder: string;
    nickname: string;
    nicknamePlaceholder: string;
    codeRequired: string;
    nicknameRequired: string;
    checkError: string;
    checking: string;
    start: string;
    invalidCode: string;
    pageTitle: string;
    backendNotConfigured: string;
    updatedTitle: string;
    submittedTitle: string;
    thanksEdit: (nickname: string) => string;
    thanksCreate: (nickname: string) => string;
    viewWall: string;
    gateSubtitle: string;
    asIdentity: (nickname: string) => string;
    editIdentity: string;
    editModeNotice: string;
    chooseKind: string;
    kind2d: string;
    kind3d: string;
    chooseGridSize: string;
    color: string;
    brush: string;
    fill: string;
    erase: string;
    undo: string;
    redo: string;
    clear: string;
    thumbnailPreview: string;
    introLabel2d: string;
    introPlaceholder2d: string;
    introPlaceholder3d: string;
    submitFailed: string;
    submitting: string;
    update: string;
    submit: string;
    paint: string;
    dragToRotateHint: string;
  };
  componentsPreview: {
    tocTitle: string;
    loading: string;
    openModal: string;
    modalAriaLabel: string;
    modalTitle: string;
    modalDesc: string;
    close: string;
    keywordRequired: string;
    shakeButton: string;
    toastInfo: string;
    toastSuccess: string;
    toastError: string;
    cardPlain: string;
    cardHoverable: string;
    imagePlaceholder: string;
    sampleProjectName: string;
    clampNote: string;
    artworkTitle: string;
    artworkMeta: string;
    artworkDesc: string;
    expandNote: string;
    articleThumb: string;
    sampleArticleTitle: string;
    chipDesc: string;
    chipSelectedStatic: string;
    noMatch: string;
    floatingLabel: string;
    shakeDesc: string;
    alertInfo: string;
    alertSuccess: string;
    alertError: string;
    toastDesc: string;
    bookUnit: string;
    segmented: string;
    footprint: string;
    textLink: string;
    tooltipDesc: string;
    tooltipSentenceBefore: string;
    tooltipSentenceAfter: string;
    categoryTooltipDesc: string;
    emptyTitle: string;
    emptyDesc: string;
  };
}

export const strings: Record<"zh" | "en", Strings> = {
  zh: {
    nav: {
      skipToContent: "跳到主要內容",
      about: "關於",
      experience: "經歷",
      projects: "專案",
      articles: "文章",
      gallery: "藝術畫廊",
      dreams: "夢想",
      friends: "朋友創作",
      devComponents: "組件預覽",
      devCreature: "怪獸預覽",
      devCreatureBuilder: "怪獸捏造",
      playground: "Playground",
      cv: "履歷",
    },
    playground: {
      title: "Playground",
      subtitle: "比較個人、還在玩的東西：生成藝術、夢想清單、開發用的小工具。",
      galleryDesc: "p5.js 互動式生成藝術創作",
      dreamsDesc: "想做的事",
      friendsDesc: "朋友們用邀請碼創作的 2D 像素畫與 3D 怪獸",
      devComponentsDesc: "UI 組件庫預覽（開發用）",
      devCreatureDesc: "3D 怪獸走路動畫驗證（開發用）",
      devCreatureBuilderDesc: "堆積木雕刻 3D 怪獸形狀（開發用）",
      miniWorksLabel: "小作品",
      miniWorksDesc: "課堂作業、Codepen 練習等小型互動作品",
      miniWorks: {
        title: "小作品",
        subtitle: "課堂作業、Codepen 練習等小型互動作品。",
        backToPlayground: "← 回 Playground",
        nameCardLabel: "名片",
        nameCardDesc: "動畫網頁課程作業：互動名片",
        brandGuideLabel: "品牌視覺",
        brandGuideDesc: "動畫網頁課程作業：品牌網頁視覺引導",
        weatherBoxLabel: "動態互動天氣盒子",
        weatherBoxDesc: "動畫網頁課程作業：純 CSS 動態互動天氣盒子",
        weatherBoxCaption: "點一下動態互動天氣盒子，切換日／夜模式",
        notFoundTitle: "找不到這個小作品",
        notFoundDesc: "可能已經被移除或網址有誤。",
        backToList: "← 回小作品列表",
      },
    },
    languageToggle: {
      switchToEnglish: "切換成英文",
      switchToChinese: "切換成中文",
      hintToEnglish: "點擊切換成英文",
      hintToChinese: "點擊切換成中文",
    },
    common: {
      filterSort: "篩選 / 排序",
      searchTitle: "搜尋標題",
      keywordPlaceholder: "輸入關鍵字",
      startMonth: "起始月份",
      endMonth: "結束月份",
      startDate: "起始日期",
      endDate: "結束日期",
      sort: "排序",
      newest: "最新",
      oldest: "最久",
      viewGithub: "查看 GitHub →",
      noPreviewImage: "尚無預覽圖",
      filterAll: "不限",
      filterFeatured: "精選",
      filterNotFeatured: "非精選",
      featuredFilterLabel: "精選狀態",
      backToHome: "← 回首頁",
      pageNotFoundTitle: "找不到這個頁面",
      pageNotFoundDesc: "網址可能有誤，或這個頁面不存在。",
      loading: "載入中…",
    },
    home: {
      titleZh: "鄭安琋",
      titleEn: "Cheng An Hsi",
      bio: "研究人機互動、學習科技與資訊視覺化，結合互動系統實作與使用者研究，探索互動介面如何幫助人理解資訊、真正學會。",
      tagline: "研究人機互動、學習科技與資訊視覺化",
      bioRotating: {
        before: "結合互動系統實作與使用者研究，探索互動介面如何幫助人",
        words: ["理解資訊", "學得更好", "看懂資料"],
        after: "。",
      },
      aboutMe: "關於我",
      viewProjects: "查看專案",
      featuredProjects: "精選專案",
      featuredProjectsGoto: (group: number) => `切換至第 ${group} 組精選專案`,
      featuredArticles: "精選文章",
      featuredArticlesGoto: (group: number) => `切換至第 ${group} 組精選文章`,
      explore: "更多內容",
      advisor: "指導教授：",
      quickLinkExperience: "經歷",
      quickLinkExperienceDesc: "競賽、實習與教學經歷",
      quickLinkArticles: "文章",
      quickLinkArticlesDesc: "學術筆記、技術文章與讀書心得",
      quickLinkGallery: "藝術畫廊",
      quickLinkGalleryDesc: "p5.js 互動式創作",
      quickLinkProjects: "全部專案",
      quickLinkProjectsDesc: "完整專案列表",
      quickLinkMiniWorks: "小作品",
      quickLinkMiniWorksDesc: "名片、Codepen 練習等課堂與課外小品",
      email: "zhenganxi8@gmail.com",
    },
    about: {
      skills: "專業技能",
      education: "學歷",
      researchInterests: "研究興趣",
      researchStatement: "研究動機",
      researchOutcomes: "研究與專題成果",
      experience: "競賽與經歷",
      viewFullExperience: "查看完整經歷 →",
      interests: "休閒興趣",
      downloadResume: "下載履歷",
      resumeDownloadStarted: "開始下載履歷",
      professionalDirection: "專業方向",
    },
    experience: {
      title: "競賽與經歷",
      subtitle: "參與過的競賽、交流活動與工作經歷。",
      otherAwards: "其他獎項",
      viewPhotos: "查看照片",
      viewPhotoGoto: (index: number) => `切換至第 ${index} 張照片`,
      previousPhoto: "上一張照片",
      nextPhoto: "下一張照片",
    },
    projects: {
      title: "專案",
      subtitle: "做過、正在做的專案。",
      subtitleRotating: {
        before: "做過、正在做的",
        words: ["網頁", "遊戲", "AI", "視覺化", "教育"],
        after: "專案。",
      },
      status: {
        todo: "待處理",
        "in-progress": "進行中",
        done: "已完成",
      },
      noMatch: "沒有符合條件的專案",
      tryAdjustFilter: "試試調整篩選條件。",
      notFoundTitle: "找不到這個專案",
      notFoundDesc: "可能已經被移除或網址有誤。",
      backToList: "← 回專案列表",
      period: "期間：",
      teamSize: (count) => (count === 1 ? "個人專案" : `${count} 人專案`),
      advisor: "指導教授：",
      featuredSectionTitle: "精選",
      allSectionTitle: "全部",
      tableOfContents: "專案目錄",
    },
    articles: {
      title: "文章",
      subtitle:
        "學術筆記展現文獻評析能力，技術文章證明工程硬實力，讀書心得補上思考的人文向度。",
      sectionAll: "全部",
      sectionAcademic: "學術",
      sectionTechnical: "技術",
      sectionReading: "讀書心得",
      sectionNotes: "雜記",
      searchLabel: "搜尋標題或標籤",
      minRating: "最低評分",
      unlimited: "不限",
      andAbove: " 以上",
      noMatch: "沒有符合條件的內容",
      tryAdjustFilter: "試試調整篩選條件。",
      notFoundTitle: "找不到這篇文章",
      notFoundDesc: "可能已經被移除或網址有誤。",
      backToList: "← 回文章列表",
      featuredSectionTitle: "精選",
      allSectionTitle: "全部",
      ratingLabel: (rating: number) => `評分 ${rating} / 5`,
      draftBadge: "草稿",
      writtenLabel: "撰寫期間",
      readingTime: (minutes: number) => `約 ${minutes} 分鐘`,
      tableOfContents: "文章目錄",
      previousArticle: "上一篇文章",
      nextArticle: "下一篇文章",
    },
    gallery: {
      title: "藝術畫廊",
      tagline: {
        before: "一些",
        words: ["生成式", "可互動", "會演化"],
        after: "的 p5.js 實驗。",
      },
      subtitle:
        "展覽牆的畫作會自動橫移，點縮圖直接進入互動版本，點作品名稱看介紹。",
      noMatch: "沒有符合條件的作品",
      tryAdjustFilter: "試試調整篩選條件。",
      back: "← 回畫廊",
      notFound: "找不到這件作品。",
      viewOnOpenProcessing: "在 OpenProcessing 查看原稿 ↗",
      saveHint: (key: string) => `按下 ${key} 儲存目前畫面`,
      tags: {
        "click-regenerate": "點擊重製",
        drag: "拖曳",
        "mouse-move": "滑鼠移動",
        "keyboard-game": "鍵盤遊戲",
        "button-game": "按鈕遊戲",
        static: "靜態展示",
        living: "持續變動",
      },
      hints: {
        "click-regenerate": "點擊畫布重新產生一次構圖",
        "drag-draw": "按住滑鼠拖曳可以在畫布上留下筆觸",
        "keyboard-game": "方向鍵／WASD 移動，點擊畫面上的按鈕與選項開始遊戲",
        "button-game": "點擊 START 按鈕開始，每輪結束後再按 START 進下一輪",
        "drag-physics": "按住滑鼠可以抓取、拖曳畫面上的物件",
        "mouse-move": "不用點擊，移動滑鼠游標就會改變畫面",
      },
      livingHint: "畫面會持續自行變化，靜靜看著就好",
      lineage: {
        title: (name: string) => `「${name}」的作品脈絡`,
        open: "查看作品脈絡 →",
        backToWall: "← 回展牆",
        intro:
          "實線是直接 fork 程式碼改出來的，虛線是概念上的延伸；點作品進入互動版本。",
        fork: "fork（程式衍生）",
        concept: "概念延伸",
        forkedFrom: "衍生自",
        forks: "衍生作品",
        concepts: "概念相關",
      },
    },
    dreams: {
      title: "夢想",
      subtitle: "想做的事，以及為什麼想做。",
      emptyTitle: "尚無夢想清單",
      emptyDesc: "之後會陸續補上想做的事。",
      status: {
        achieved: "已實現",
        "in-progress": "進行中",
        "not-started": "還沒開始",
      },
      filterAll: "全部",
      showAll: (count) => `顯示全部（${count}）`,
      showLess: "收合",
    },
    friends: {
      title: "朋友創作",
      subtitle: "朋友們用邀請碼創作的 2D 像素畫與 3D 怪獸。",
      iHaveCode: "我有邀請碼，我要作畫",
      backendNotConfigured:
        "後端尚未設定（缺 Supabase 環境變數），暫時無法載入朋友作品。",
      loading: "載入朋友作品中…",
      loadFailed: "載入失敗：",
      emptyTitle: "尚無朋友創作",
      emptyDesc: "之後會陸續累積邀請碼兌換後的作品。",
      prev: "上一個作品",
      next: "下一個作品",
      goto: (index: number, nickname: string) =>
        `前往第 ${index} 個作品：${nickname}`,
      gotoPlain: (nickname: string) => `前往 ${nickname} 的作品`,
      openDetail: (nickname: string) => `${nickname} 的作品，點擊放大查看`,
      dragToRotate: "拖曳旋轉視角，滾輪縮放",
      threeDCreature: "3D 怪獸",
    },
    term: {
      inThisProject: "在此專案中：",
      inThisArticle: "在此文章中：",
      viewNode: "深入了解 →",
    },
    knowledge: {
      title: "知識",
      subtitle: "所學過、應用過的概念，串連專案與文章背後的知識點。",
      searchPlaceholder: "搜尋知識點",
      allCategories: "全部分類",
      categoryNames: {
        ALGO: "演算法",
        DA: "資料分析",
        DB: "資料庫",
        EVAL: "評估",
        FLT: "形式語言理論",
        BIZ: "管理與行銷",
        HCI: "人機互動",
        NLP: "自然語言處理",
        PSY: "心理學",
        RES: "研究方法",
        WEB: "網頁開發",
      },
      // 依這裡的順序排子領域篩選
      subcategoryNames: {
        management: "管理",
        risk: "風險與治理",
        marketing: "行銷",
        economy: "經濟",
        http: "網路與 HTTP",
        backend: "後端",
        frontend: "前端",
        rxjs: "RxJS",
      },
      allSubcategories: "全部子領域",
      noMatch: "沒有符合條件的知識點",
      tryAdjustFilter: "試試調整搜尋或分類篩選。",
      notFoundTitle: "找不到這個知識點",
      notFoundDesc: "可能已經被移除或網址有誤。",
      backToList: "← 回知識列表",
      backToGraph: "← 回知識圖譜",
      relatedProjects: "相關專案",
      relatedArticles: "相關文章",
      relatedNodes: "相關知識點",
      timeline: "時間軸",
      relationType: {
        prerequisite: "先備知識",
        related: "相關概念",
        "applies-to": "延伸應用",
        "contrasts-with": "對比概念",
      },
      entryPointHint: "想更深入了解背後概念？逛逛 Knowledge →",
      relatedKnowledge: "相關知識",
      tableOfContents: "詞條目錄",
      gotoApplication: (group: number) => `切換至第 ${group} 則應用說明`,
      graphViewLabel: "圖譜檢視 →",
      graphViewTitle: "知識圖譜",
      graphViewSubtitle:
        "依先備知識、應用、對比等關係連起來的知識點，點一個節點進到該詞條頁面。",
      graphViewMobileNotice: "手指拖曳可以旋轉視角，雙指縮放。",
      graphFullscreen: "全螢幕",
      graphExitFullscreen: "結束全螢幕",
    },
    creator: {
      inviteCode: "邀請碼",
      inviteCodePlaceholder: "輸入我給的邀請碼",
      nickname: "暱稱",
      nicknamePlaceholder: "會跟作品一起展示的名字",
      codeRequired: "請輸入邀請碼",
      nicknameRequired: "請輸入暱稱",
      checkError: "檢查邀請碼時發生錯誤",
      checking: "檢查邀請碼中…",
      start: "開始作畫",
      invalidCode: "邀請碼無效或已過期",
      pageTitle: "畫一個作品",
      backendNotConfigured:
        "後端尚未設定（缺 Supabase 環境變數），暫時無法提交作品。",
      updatedTitle: "作品已更新！",
      submittedTitle: "作品已送出！",
      thanksEdit: (nickname: string) =>
        `謝謝你，${nickname}，創作牆上的作品已經換成新的這張了。`,
      thanksCreate: (nickname: string) =>
        `謝謝你，${nickname}，你的作品已經掛上創作牆了。`,
      viewWall: "去創作牆看看",
      gateSubtitle:
        "輸入邀請碼和暱稱就能開始創作；已經用過的邀請碼可以重新編輯之前的作品。",
      asIdentity: (nickname: string) => `以「${nickname}」的名義創作。`,
      editIdentity: "修改邀請碼／暱稱",
      editModeNotice:
        "這個邀請碼已經用過，現在是編輯模式：送出後會覆蓋你原本的作品。",
      chooseKind: "選擇創作類型（開始之後就不能換囉）",
      kind2d: "2D 像素風",
      kind3d: "3D 怪獸塗色",
      chooseGridSize: "選一個畫布尺寸（開始作畫後就不能改囉）",
      color: "顏色",
      brush: "畫筆",
      fill: "油漆桶",
      erase: "橡皮擦",
      undo: "上一步",
      redo: "下一步",
      clear: "清空",
      thumbnailPreview: "縮圖預覽",
      introLabel2d:
        "作品、個人敘述 or 其他（選填，別人點開你的作品時會顯示，嚴禁不當內容）",
      introPlaceholder2d: "想對看到這張圖的人說的話",
      introPlaceholder3d: "想對看到這隻怪獸的人說的話",
      submitFailed: "送出失敗：",
      submitting: "送出中…",
      update: "更新作品",
      submit: "送出作品",
      paint: "上色",
      dragToRotateHint: "左鍵拖曳塗色，右鍵拖曳轉視角，滾輪縮放。",
    },
    componentsPreview: {
      tocTitle: "元件目錄",
      loading: "載入中…",
      openModal: "開啟 Modal",
      modalAriaLabel: "範例彈窗",
      modalTitle: "範例彈窗標題",
      modalDesc: "點背景或按 Esc 關閉。",
      close: "關閉",
      keywordRequired: "請輸入關鍵字",
      shakeButton: "搜尋（沒輸入會晃）",
      toastInfo: "這是一則提示訊息",
      toastSuccess: "已開始下載履歷",
      toastError: "下載失敗，請稍後再試",
      cardPlain: "一般卡片內容",
      cardHoverable: "滑過會浮起的卡片",
      imagePlaceholder: "圖片預覽",
      sampleProjectName: "範例專案名稱",
      clampNote: "說明文字最多顯示兩行，超過的部分以刪節號截斷。",
      artworkTitle: "Perlin 山水",
      artworkMeta: "2026 · p5.js · 互動生成",
      artworkDesc: "以流場噪聲繪製的動態山水，每次載入都是獨一無二的構圖。滑鼠移動可以擾動流場的方向，按住拖曳能在畫面上留下墨色的軌跡；山勢的起伏由多層 Perlin noise 疊加而成，前景與遠景以不同的頻率呼吸。",
      expandNote: "點擊卡片會在遮罩上展開完整內容。",
      articleThumb: "文",
      sampleArticleTitle: "範例文章標題",
      chipDesc: "內容標籤；表示狀態用 Badge。",
      chipSelectedStatic: "selected（靜態）",
      noMatch: "找不到符合的標題",
      floatingLabel: "浮動標籤",
      shakeDesc: "輸入錯誤時搖晃欄位，提醒使用者。",
      alertInfo: "這是一則提示訊息",
      alertSuccess: "操作成功",
      alertError: "載入失敗，請稍後再試",
      toastDesc: "短暫出現、幾秒後自動消失的通知。",
      bookUnit: "本",
      segmented: "分段色塊",
      footprint: "腳印",
      textLink: "文字連結",
      tooltipDesc: "Hover／focus 顯示提示，依空間自動開在上方或下方，沒有點擊互動。",
      tooltipSentenceBefore: "CodePulse 把使用者程式碼跟標準演算法比對",
      tooltipSentenceAfter: "，相似度高於門檻才觸發對應的動畫效果。",
      categoryTooltipDesc: "分類縮寫：hover 顯示全名，不畫底線。",
      emptyTitle: "尚無內容",
      emptyDesc: "這個區塊還沒有任何資料",
    },
  },
  en: {
    nav: {
      skipToContent: "Skip to main content",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      articles: "Articles",
      gallery: "Gallery",
      dreams: "Dreams",
      friends: "Friends' Creations",
      devComponents: "Components Preview",
      devCreature: "Creature Preview",
      devCreatureBuilder: "Creature Builder",
      playground: "Playground",
      cv: "Resume",
    },
    playground: {
      title: "Playground",
      subtitle:
        "More personal, still-in-progress things: generative art, a dream list, and dev tools.",
      galleryDesc: "Interactive p5.js generative art",
      dreamsDesc: "Things I want to do",
      friendsDesc:
        "2D pixel art and 3D creatures made by friends using invite codes",
      devComponentsDesc: "UI component library preview (dev tool)",
      devCreatureDesc: "3D creature walk-animation testbed (dev tool)",
      devCreatureBuilderDesc:
        "Block-by-block 3D creature shape sculptor (dev tool)",
      miniWorksLabel: "Mini Works",
      miniWorksDesc:
        "Small interactive pieces from coursework and Codepen experiments",
      miniWorks: {
        title: "Mini Works",
        subtitle:
          "Small interactive pieces from coursework and Codepen experiments.",
        backToPlayground: "← Back to Playground",
        nameCardLabel: "Name Card",
        nameCardDesc: "Web animation coursework: interactive name card",
        brandGuideLabel: "Brand Style Guide",
        brandGuideDesc: "Web animation coursework: brand style guideline page",
        weatherBoxLabel: "Dynamic Interactive Weather Box",
        weatherBoxDesc:
          "Web animation coursework: CSS-only day/night interactive weather box",
        weatherBoxCaption: "Click the weather box to toggle day/night mode",
        notFoundTitle: "Mini work not found",
        notFoundDesc: "It may have been removed, or the link is incorrect.",
        backToList: "← Back to Mini Works",
      },
    },
    languageToggle: {
      switchToEnglish: "Switch to English",
      switchToChinese: "Switch to Chinese",
      hintToEnglish: "Click to switch to English",
      hintToChinese: "Click to switch to Chinese",
    },
    common: {
      filterSort: "Filter / Sort",
      searchTitle: "Search title",
      keywordPlaceholder: "Enter a keyword",
      startMonth: "From month",
      endMonth: "To month",
      startDate: "From date",
      endDate: "To date",
      sort: "Sort",
      newest: "Newest",
      oldest: "Oldest",
      viewGithub: "View on GitHub →",
      noPreviewImage: "No preview yet",
      filterAll: "All",
      filterFeatured: "Featured",
      filterNotFeatured: "Not featured",
      featuredFilterLabel: "Featured status",
      backToHome: "← Back to Home",
      pageNotFoundTitle: "Page not found",
      pageNotFoundDesc:
        "The link may be incorrect, or this page doesn't exist.",
      loading: "Loading…",
    },
    home: {
      titleZh: "Cheng An Hsi",
      titleEn: "鄭安琋",
      bio: "Researching Human-Computer Interaction, Learning Technology, and Information Visualization, combining interactive systems implementation with user research to explore how interactive interfaces help people understand information and actually learn.",
      tagline:
        "Researching Human-Computer Interaction, Learning Technology, and Information Visualization",
      bioRotating: {
        before:
          "Combining interactive systems implementation with user research to explore how interactive interfaces help people ",
        words: ["understand information", "learn better", "make sense of data"],
        after: ".",
      },
      aboutMe: "About Me",
      viewProjects: "View Projects",
      featuredProjects: "Featured Projects",
      featuredProjectsGoto: (group: number) => `Go to featured group ${group}`,
      featuredArticles: "Featured Articles",
      featuredArticlesGoto: (group: number) =>
        `Go to featured article group ${group}`,
      explore: "Explore",
      advisor: "Advisor: ",
      quickLinkExperience: "Experience",
      quickLinkExperienceDesc: "Competitions, internships, and teaching",
      quickLinkArticles: "Articles",
      quickLinkArticlesDesc:
        "Academic notes, technical writeups, and reading reflections",
      quickLinkGallery: "Gallery",
      quickLinkGalleryDesc: "Interactive p5.js creations",
      quickLinkProjects: "All Projects",
      quickLinkProjectsDesc: "Full project list",
      quickLinkMiniWorks: "Mini Works",
      quickLinkMiniWorksDesc:
        "Name card, Codepen experiments, and other small pieces",
      email: "zhenganxi8@gmail.com",
    },
    about: {
      skills: "Skills",
      education: "Education",
      researchInterests: "Research Interests",
      researchStatement: "Research Statement",
      researchOutcomes: "Research & Project Outcomes",
      experience: "Experience",
      viewFullExperience: "View full experience →",
      interests: "Interests",
      downloadResume: "Download Resume",
      resumeDownloadStarted: "Resume download started",
      professionalDirection: "Focus Areas",
    },
    experience: {
      title: "Experience",
      subtitle: "Competitions, exchange programs, and work experience.",
      otherAwards: "Other Awards",
      viewPhotos: "View photos",
      viewPhotoGoto: (index: number) => `Go to photo ${index}`,
      previousPhoto: "Previous photo",
      nextPhoto: "Next photo",
    },
    projects: {
      title: "Projects",
      subtitle: "Things I have built and am building.",
      subtitleRotating: {
        before: "Things I have built and am building, in ",
        words: ["web", "games", "AI", "visualization", "education"],
        after: ".",
      },
      status: {
        todo: "todo",
        "in-progress": "doing",
        done: "done",
      },
      noMatch: "No projects match these filters",
      tryAdjustFilter: "Try adjusting the filters.",
      notFoundTitle: "Project not found",
      notFoundDesc: "It may have been removed, or the link is incorrect.",
      backToList: "← Back to projects",
      period: "Period: ",
      teamSize: (count) => (count === 1 ? "Solo project" : `Team of ${count}`),
      advisor: "Advisor: ",
      featuredSectionTitle: "Featured",
      allSectionTitle: "All",
      tableOfContents: "Table of Contents",
    },
    articles: {
      title: "Articles",
      subtitle:
        "Academic notes show how I read and evaluate research, technical writeups show engineering depth, and reading reflections add the humanities side a CS curriculum leaves out.",
      sectionAll: "All",
      sectionAcademic: "Academic",
      sectionTechnical: "Technical",
      sectionReading: "Reading Reflections",
      sectionNotes: "Notes",
      searchLabel: "Search title or tag",
      minRating: "Min. rating",
      unlimited: "Any",
      andAbove: "+ and above",
      noMatch: "No articles match these filters",
      tryAdjustFilter: "Try adjusting the filters.",
      notFoundTitle: "Article not found",
      notFoundDesc: "It may have been removed, or the link is incorrect.",
      backToList: "← Back to articles",
      featuredSectionTitle: "Featured",
      allSectionTitle: "All",
      ratingLabel: (rating: number) => `Rating ${rating} / 5`,
      draftBadge: "Draft",
      writtenLabel: "Written",
      readingTime: (minutes: number) => `${minutes} min read`,
      tableOfContents: "Table of Contents",
      previousArticle: "Previous Article",
      nextArticle: "Next Article",
    },
    gallery: {
      title: "Gallery",
      tagline: {
        before: "Some ",
        words: ["generative", "interactive", "evolving"],
        after: " experiments in p5.js.",
      },
      subtitle:
        "The wall auto-scrolls; click a thumbnail to open its interactive version, or its name for details.",
      noMatch: "No pieces match these filters",
      tryAdjustFilter: "Try adjusting the filters.",
      back: "← Back to gallery",
      notFound: "This piece could not be found.",
      viewOnOpenProcessing: "View original on OpenProcessing ↗",
      saveHint: (key: string) => `Press ${key} to save the current frame`,
      tags: {
        "click-regenerate": "Click to regenerate",
        drag: "Drag",
        "mouse-move": "Mouse move",
        "keyboard-game": "Keyboard game",
        "button-game": "Button game",
        static: "Static",
        living: "Ever-changing",
      },
      hints: {
        "click-regenerate": "Click the canvas to regenerate the composition",
        "drag-draw": "Hold and drag the mouse to leave strokes on the canvas",
        "keyboard-game":
          "Move with arrow keys / WASD, click on-screen buttons and options to start",
        "button-game":
          "Click START to begin; click START again after each round",
        "drag-physics": "Hold the mouse to grab and drag objects on screen",
        "mouse-move":
          "No clicking needed, just move the cursor to change the canvas",
      },
      livingHint: "The piece keeps changing on its own, just watch",
      lineage: {
        title: (name: string) => `The lineage of “${name}”`,
        open: "View its lineage →",
        backToWall: "← Back to the wall",
        intro:
          "Solid lines are direct forks of the code, dashed lines are conceptual extensions; click a work to open its interactive version.",
        fork: "Fork (derived code)",
        concept: "Concept",
        forkedFrom: "Forked from",
        forks: "Forks",
        concepts: "Related concepts",
      },
    },
    dreams: {
      title: "Dreams",
      subtitle: "Things I want to do, and why.",
      emptyTitle: "No dreams listed yet",
      emptyDesc: "More will be added over time.",
      status: {
        achieved: "Achieved",
        "in-progress": "In progress",
        "not-started": "Not started",
      },
      filterAll: "All",
      showAll: (count) => `Show all (${count})`,
      showLess: "Show less",
    },
    friends: {
      title: "Friends' Creations",
      subtitle:
        "2D pixel art and 3D creatures made by friends using invite codes.",
      iHaveCode: "I have an invite code",
      backendNotConfigured:
        "Backend isn't configured yet (missing Supabase environment variables), so friends' work can't load right now.",
      loading: "Loading friends' creations…",
      loadFailed: "Failed to load: ",
      emptyTitle: "No creations yet",
      emptyDesc: "More will appear as invite codes are redeemed.",
      prev: "Previous piece",
      next: "Next piece",
      goto: (index: number, nickname: string) =>
        `Go to piece ${index}: ${nickname}`,
      gotoPlain: (nickname: string) => `Go to ${nickname}'s piece`,
      openDetail: (nickname: string) => `${nickname}'s piece, click to enlarge`,
      dragToRotate: "Drag to rotate, scroll to zoom",
      threeDCreature: "3D Creature",
    },
    term: {
      inThisProject: "In this project: ",
      inThisArticle: "In this article: ",
      viewNode: "Learn more →",
    },
    knowledge: {
      title: "Knowledge",
      subtitle:
        "Concepts I've learned and applied, connecting the ideas behind projects and articles.",
      searchPlaceholder: "Search knowledge",
      allCategories: "All categories",
      categoryNames: {
        ALGO: "Algorithms",
        DA: "Data Analysis",
        DB: "Databases",
        EVAL: "Evaluation",
        FLT: "Formal Language Theory",
        BIZ: "Management & Marketing",
        HCI: "Human-Computer Interaction",
        NLP: "Natural Language Processing",
        PSY: "Psychology",
        RES: "Research Methods",
        WEB: "Web Development",
      },
      subcategoryNames: {
        management: "Management",
        risk: "Risk & Governance",
        marketing: "Marketing",
        economy: "Economy",
        http: "Networking & HTTP",
        backend: "Backend",
        frontend: "Frontend",
        rxjs: "RxJS",
      },
      allSubcategories: "All subfields",
      noMatch: "No knowledge nodes match these filters",
      tryAdjustFilter: "Try adjusting the search or category filter.",
      notFoundTitle: "Knowledge node not found",
      notFoundDesc: "It may have been removed, or the link is incorrect.",
      backToList: "← Back to knowledge",
      backToGraph: "← Back to knowledge graph",
      relatedProjects: "Related Projects",
      relatedArticles: "Related Articles",
      relatedNodes: "Related Nodes",
      timeline: "Timeline",
      relationType: {
        prerequisite: "Prerequisite",
        related: "Related",
        "applies-to": "Applies to",
        "contrasts-with": "Contrasts with",
      },
      entryPointHint:
        "Want to dig into the concepts behind this? Browse Knowledge →",
      relatedKnowledge: "Related Knowledge",
      tableOfContents: "Table of Contents",
      gotoApplication: (group: number) => `Show example ${group}`,
      graphViewLabel: "Graph view →",
      graphViewTitle: "Knowledge Graph",
      graphViewSubtitle:
        "Knowledge nodes connected by prerequisite, application, and contrast relationships. Click a node to open its page.",
      graphViewMobileNotice:
        "Drag with a finger to rotate the view, pinch to zoom.",
      graphFullscreen: "Full screen",
      graphExitFullscreen: "Exit full screen",
    },
    creator: {
      inviteCode: "Invite Code",
      inviteCodePlaceholder: "Enter the code I gave you",
      nickname: "Nickname",
      nicknamePlaceholder: "The name shown alongside your creation",
      codeRequired: "Please enter an invite code",
      nicknameRequired: "Please enter a nickname",
      checkError: "Something went wrong while checking the invite code",
      checking: "Checking invite code…",
      start: "Start Creating",
      invalidCode: "This invite code is invalid or has expired",
      pageTitle: "Create a Piece",
      backendNotConfigured:
        "Backend isn't configured yet (missing Supabase environment variables), so submissions aren't available right now.",
      updatedTitle: "Piece updated!",
      submittedTitle: "Piece submitted!",
      thanksEdit: (nickname: string) =>
        `Thanks, ${nickname}. The piece on the wall has been replaced with this new one.`,
      thanksCreate: (nickname: string) =>
        `Thanks, ${nickname}. Your piece is now up on the wall.`,
      viewWall: "See the wall",
      gateSubtitle:
        "Enter an invite code and a nickname to start creating; an already-used code lets you re-edit your previous piece.",
      asIdentity: (nickname: string) => `Creating as "${nickname}".`,
      editIdentity: "Edit invite code / nickname",
      editModeNotice:
        "This invite code has already been used: you're in edit mode now, and submitting will overwrite your original piece.",
      chooseKind: "Choose a creation type (can't be changed once you start)",
      kind2d: "2D Pixel Art",
      kind3d: "3D Creature Painting",
      chooseGridSize:
        "Choose a canvas size (can't be changed once you start drawing)",
      color: "Color",
      brush: "Brush",
      fill: "Fill",
      erase: "Erase",
      undo: "Undo",
      redo: "Redo",
      clear: "Clear",
      thumbnailPreview: "Thumbnail preview",
      introLabel2d:
        "A description or note about your piece (optional, shown when others open it; no inappropriate content)",
      introPlaceholder2d: "Something you'd like to say to whoever sees this",
      introPlaceholder3d:
        "Something you'd like to say to whoever sees this creature",
      submitFailed: "Submission failed: ",
      submitting: "Submitting…",
      update: "Update Piece",
      submit: "Submit Piece",
      paint: "Paint",
      dragToRotateHint:
        "Left-click drag to paint, right-click drag to rotate, scroll to zoom.",
    },
    componentsPreview: {
      tocTitle: "Components",
      loading: "Loading…",
      openModal: "Open modal",
      modalAriaLabel: "Sample dialog",
      modalTitle: "Sample dialog title",
      modalDesc: "Click the backdrop or press Esc to close.",
      close: "Close",
      keywordRequired: "Please enter a keyword",
      shakeButton: "Search (shakes when empty)",
      toastInfo: "This is an info message",
      toastSuccess: "Resume download started",
      toastError: "Download failed, please try again later",
      cardPlain: "Plain card content",
      cardHoverable: "A card that lifts on hover",
      imagePlaceholder: "Image preview",
      sampleProjectName: "Sample project name",
      clampNote: "Descriptions show at most two lines; anything longer is cut off with an ellipsis.",
      artworkTitle: "Perlin Landscape",
      artworkMeta: "2026 · p5.js · Interactive generative",
      artworkDesc: "A moving landscape drawn from flow-field noise, with a unique composition on every load. Moving the mouse disturbs the flow field, and dragging leaves ink trails on the canvas; the mountains rise from layered Perlin noise, with foreground and background breathing at different rates.",
      expandNote: "Click the card to open its full content over a backdrop.",
      articleThumb: "A",
      sampleArticleTitle: "Sample article title",
      chipDesc: "Content tags; use Badge for status.",
      chipSelectedStatic: "selected (static)",
      noMatch: "No matching titles",
      floatingLabel: "Floating label",
      shakeDesc: "Shakes the field on invalid input to alert the user.",
      alertInfo: "This is an info message",
      alertSuccess: "Done",
      alertError: "Failed to load, please try again later",
      toastDesc: "A brief notification that disappears after a few seconds.",
      bookUnit: "books",
      segmented: "Segmented",
      footprint: "Footprints",
      textLink: "Text link",
      tooltipDesc: "Shows on hover or focus, opening above or below depending on available space; no click interaction.",
      tooltipSentenceBefore: "CodePulse compares the user's code against reference algorithms using",
      tooltipSentenceAfter: "; an animation triggers only when similarity passes a threshold.",
      categoryTooltipDesc: "Category abbreviations: hover to see the full name, no underline.",
      emptyTitle: "Nothing here yet",
      emptyDesc: "This section has no data yet",
    },
  },
};
