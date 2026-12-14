// ASTREE 2026/27 Naver Smart Store 100% Native Edition Data
window.ASTREE_DATA = {
  categories: [
    { id: "all", name: "전체상품", short: "전체상품", count: 26 },
    { id: "top", name: "탁구 상의", short: "탁구 상의", count: 5 },
    { id: "shorts", name: "반바지", short: "반바지", count: 2 },
    { id: "skort", name: "탁구 치마", short: "탁구 치마", count: 2 },
    { id: "tracksuit", name: "트레이닝복", short: "트레이닝복", count: 1 },
    { id: "outer", name: "자켓·후리스", short: "자켓·후리스", count: 2 },
    { id: "shoes", name: "탁구화", short: "탁구화", count: 2 },
    { id: "backpack", name: "백팩", short: "백팩", count: 2 },
    { id: "crossbag", name: "크로스백", short: "크로스백", count: 2 },
    { id: "hardcase", name: "4각 하드케이스", short: "하드케이스", count: 4 },
    { id: "softcase", name: "조롱박 천케이스", short: "천케이스", count: 4 }
  ],

  heroSlides: [
    {
      eyebrow: "2026 / 27 MASTER COLLECTION",
      title: "코트를 밝히는 랠리의 파동,<br /><span class='accent'>애즈트리 공식 스토어</span>",
      desc: "화이트·베이지 0% 브라이트 코트 컬러 시스템. 시그니처 5-BAR 프로 저지부터 탁구화·라커 백팩·하드케이스까지 26종 전제품을 한눈에 만나보세요.",
      ctaText: "시그니처 5-BAR 저지 보기",
      ctaType: "product",
      ctaTarget: "AST-TOP-01",
      secondaryText: "전체 26종 둘러보기",
      secondaryType: "category",
      secondaryTarget: "all",
      img: "assets/img/hero-cover.webp",
      caption: "화보 착용: AST-TOP-01 시그니처 5-BAR 프로 저지 (아쿠아 시안 / 코랄 핑크)"
    },
    {
      eyebrow: "AST-TEAM STUDIO · 클럽 공식 혜택",
      title: "8벌 이상 클럽 단체복<br /><span class='accent'>등판 2단 마킹 0원</span>",
      desc: "클럽 마킹 데이터를 영구 보관하여 신입 회원이 1벌만 추가 주문해도 최초 단체 할인가를 상시 보장합니다. 시안 확정 후 영업일 4~5일 출고.",
      ctaText: "클럽 단체 세트 보러가기",
      ctaType: "product",
      ctaTarget: "AST-CLUB-SET2",
      secondaryText: "단체복 추천 상의 보기",
      secondaryType: "category",
      secondaryTarget: "top",
      img: "assets/img/ast-top-04-lineup.webp",
      caption: "단체복 1위: AST-TOP-04 클럽 시그니처 아치-V (로얄블루 / 아쿠아민트 / 코랄 / 퍼플)",
      contain: true
    },
    {
      eyebrow: "PRO TOUR FOOTWEAR",
      title: "1mm 다이얼 & 228g 초경량<br /><span class='accent'>프로 투어 탁구화</span>",
      desc: "급정지·사이드 스텝에서 밀리지 않는 천연 생고무 HEXA-GRIP 아웃솔과 3K 카본 토션 생크로 코트 풋워크를 완성하세요.",
      ctaText: "스피드윙 다이얼 프로 보기",
      ctaType: "product",
      ctaTarget: "AST-SHO-01",
      secondaryText: "탁구화 전체 비교",
      secondaryType: "category",
      secondaryTarget: "shoes",
      img: "assets/img/ast-sho-01.webp",
      caption: "AST-SHO-01 스피드윙 다이얼 프로 (카본블랙 · 화이트볼트 · 화이트코랄)",
      contain: true
    }
  ],

  quickTiles: [
    { label: "탁구 상의", sub: "5종 · 20컬러", filter: "top", thumb: "assets/img/ast-top-01-c1.webp" },
    { label: "반바지", sub: "2종 · 6컬러", filter: "shorts", thumb: "assets/img/ast-sht-01-c1.webp" },
    { label: "탁구 치마", sub: "이너내장 2종", filter: "skort", thumb: "assets/img/ast-skt-01.webp" },
    { label: "트레이닝·아우터", sub: "트랙수트/자켓", filter: "outerwear_group", thumb: "assets/img/ast-trk-01.webp" },
    { label: "탁구화", sub: "다이얼 · 레이스", filter: "shoes", thumb: "assets/img/ast-sho-01.webp" },
    { label: "백팩·크로스백", sub: "35L~8.5L 4종", filter: "bags_group", thumb: "assets/img/ast-bag-01.webp" },
    { label: "하드·천케이스", sub: "라켓케이스 8종", filter: "cases_group", thumb: "assets/img/ast-hdc-01.webp" },
    { label: "클럽 단체복", sub: "8벌↑ 무료마킹", action: "scroll-club", thumb: "assets/img/ast-top-04-c1.webp" }
  ],

  products: [
    // 1. 탁구 상의 (5종 x 4색)
    {
      sku: "AST-TOP-01",
      name: "시그니처 5-BAR 엠블럼 프로 저지",
      enName: "Signature 5-BAR Emblem Pro Jersey",
      category: "top",
      categoryLabel: "탁구 상의",
      grade: "PRO TOUR",
      price: 79000,
      sizes: ["85(XS)", "90(S)", "95(M)", "100(L)", "105(XL)", "110(2XL)", "115(3XL)"],
      sizeType: "unisex_top",
      sizeSummary: "Unisex 85~115",
      specShort: "135gsm AST-DRY Aero-Pulse · 노카라 스포츠-V",
      fabric: "135gsm AST-DRY Aero-Pulse 초경량 메쉬 (폴리 100%, 흡한속건·4-Way 스트레치)",
      features: [
        "애즈트리 시그니처 5-BAR 랠리 사운드웨이브 체스트 그래픽",
        "목 쓸림 없는 노카라 스포츠-V 넥라인 및 어깨 무봉제 액션 거셋",
        "화이트·베이지 0% 브라이트 코트 4컬러 시스템 적용",
        "등판 클럽명/지역명 2단 마킹 전용 클린 존 설계"
      ],
      badge: "BEST",
      popularity: 100,
      colors: [
        { name: "아쿠아 시안", hex: "#00B4E6", img: "assets/img/ast-top-01-c1.webp" },
        { name: "코랄 핑크", hex: "#E11D5F", img: "assets/img/ast-top-01-c2.webp" },
        { name: "에메랄드 민트", hex: "#00C368", img: "assets/img/ast-top-01-c3.webp" },
        { name: "인디고 바이올렛", hex: "#3828E8", img: "assets/img/ast-top-01-c4.webp" }
      ],
      gallery: [
        { label: "앞·뒤 상세", img: "assets/img/ast-top-01-fb.webp" },
        { label: "4컬러 전체 라인업", img: "assets/img/ast-top-01-lineup.webp" }
      ],
      related: ["AST-SHT-01", "AST-SKT-01", "AST-SHO-01", "AST-HDC-01"]
    },
    {
      sku: "AST-TOP-02",
      name: "소닉 프리즘 크로스오버-V 경기복",
      enName: "Sonic Prism Crossover-V Match Jersey",
      category: "top",
      categoryLabel: "탁구 상의",
      grade: "PRO TOUR",
      price: 74000,
      sizes: ["85(XS)", "90(S)", "95(M)", "100(L)", "105(XL)", "110(2XL)", "115(3XL)"],
      sizeType: "unisex_top",
      sizeSummary: "Unisex 85~115",
      specShort: "130gsm 초경량 에어메쉬 · 크로스오버-V넥",
      fabric: "130gsm 초경량 마이크로 에어메쉬 (즉각 열방출·초속건)",
      features: [
        "스매시 궤적을 형상화한 다이내믹 프리즘 사선 그래픽",
        "격렬한 포핸드 드라이브에도 목라인이 틀어지지 않는 크로스오버-V",
        "130gsm 초경량 원단으로 땀이 차도 피부 들러붙음 최소화",
        "대회 시인성이 뛰어난 4가지 고채도 토너먼트 컬러"
      ],
      badge: "NEW",
      popularity: 95,
      colors: [
        { name: "스카이 블루", hex: "#0EA5E9", img: "assets/img/ast-top-02-c1.webp" },
        { name: "라즈베리 핑크", hex: "#EC4899", img: "assets/img/ast-top-02-c2.webp" },
        { name: "볼트 라임", hex: "#84CC16", img: "assets/img/ast-top-02-c3.webp" },
        { name: "선셋 오렌지", hex: "#F97316", img: "assets/img/ast-top-02-c4.webp" }
      ],
      gallery: [
        { label: "앞·뒤 상세", img: "assets/img/ast-top-02-fb.webp" },
        { label: "4컬러 전체 라인업", img: "assets/img/ast-top-02-lineup.webp" }
      ],
      related: ["AST-SHT-01", "AST-SHO-02", "AST-BAG-01", "AST-HDC-02"]
    },
    {
      sku: "AST-TOP-03",
      name: "오로라 웨이브 키홀 V-노치 저지",
      enName: "Aurora Wave Keyhole V-Notch Jersey",
      category: "top",
      categoryLabel: "탁구 상의",
      grade: "PRO TOUR",
      price: 69000,
      sizes: ["85(XS)", "90(S)", "95(M)", "100(L)", "105(XL)", "110(2XL)", "115(3XL)"],
      sizeType: "unisex_top",
      sizeSummary: "Unisex 85~115",
      specShort: "138gsm 쿨터치 냉감 원사 · 키홀 V-노치",
      fabric: "138gsm AST-COOL 쿨터치 냉감 원사 (접촉냉감·고통기성)",
      features: [
        "입는 순간 시원한 138gsm 냉감 원사 적용 — 하절기 체육관 최적화",
        "시원한 쇄골 라인과 통기성을 높인 키홀 V-노치 넥 디자인",
        "부드러운 오로라 그라데이션 파동 패턴으로 고급스러운 팀 통일감",
        "등판 하단부 심플 컬러로 팀 로고·이름 마킹 가독성 우수"
      ],
      popularity: 88,
      colors: [
        { name: "민트 터콰이즈", hex: "#14B8A6", img: "assets/img/ast-top-03-c1.webp" },
        { name: "피치 오키드", hex: "#F472B6", img: "assets/img/ast-top-03-c2.webp" },
        { name: "라임 에메랄드", hex: "#4ADE80", img: "assets/img/ast-top-03-c3.webp" },
        { name: "스카이 코발트", hex: "#60A5FA", img: "assets/img/ast-top-03-c4.webp" }
      ],
      gallery: [
        { label: "앞·뒤 상세", img: "assets/img/ast-top-03-fb.webp" },
        { label: "4컬러 전체 라인업", img: "assets/img/ast-top-03-lineup.webp" }
      ],
      related: ["AST-SHT-02", "AST-SKT-01", "AST-SFC-01", "AST-SHO-01"]
    },
    {
      sku: "AST-TOP-04",
      name: "클럽 시그니처 아치-V 팀 유니폼",
      enName: "Club Signature Arch-V Team Uniform",
      category: "top",
      categoryLabel: "탁구 상의",
      grade: "CLUB CORE",
      price: 62000,
      sizes: ["85(XS)", "90(S)", "95(M)", "100(L)", "105(XL)", "110(2XL)", "115(3XL)"],
      sizeType: "unisex_top",
      sizeSummary: "Unisex 85~115",
      specShort: "148gsm 단체마킹 최적화 · 전연령대 베스트",
      fabric: "148gsm 내구성 더블피케 흡한속건 원단 (세탁 뒤틀림·보풀 최소화)",
      features: [
        "동호회·클럽 단체복 1순위 — 전 연령대 체형을 커버하는 밸런스 핏",
        "어깨 아치 배색과 네온 파이핑으로 단정하면서도 스포티한 실루엣",
        "8벌 이상 단체 주문 시 등판 2단 마킹 무상 & 신입회원 1벌 상시 리오더",
        "잦은 세탁에도 형태 변형이 적은 148gsm 탄탄한 조직감"
      ],
      badge: "단체복 1위",
      popularity: 97,
      colors: [
        { name: "로얄 블루", hex: "#2563EB", img: "assets/img/ast-top-04-c1.webp" },
        { name: "아쿠아 민트", hex: "#0D9488", img: "assets/img/ast-top-04-c2.webp" },
        { name: "코랄 크림슨", hex: "#F43F5E", img: "assets/img/ast-top-04-c3.webp" },
        { name: "아메시스트 퍼플", hex: "#7C3AED", img: "assets/img/ast-top-04-c4.webp" }
      ],
      gallery: [
        { label: "앞·뒤 상세", img: "assets/img/ast-top-04-fb.webp" },
        { label: "4컬러 전체 라인업", img: "assets/img/ast-top-04-lineup.webp" }
      ],
      related: ["AST-SHT-02", "AST-SKT-02", "AST-BAG-02", "AST-HDC-03"]
    },
    {
      sku: "AST-TOP-05",
      name: "크리스탈 지오 레이어드-V 경기복",
      enName: "Crystal Geo Layered-V Match Jersey",
      category: "top",
      categoryLabel: "탁구 상의",
      grade: "COURT LIFE",
      price: 59000,
      sizes: ["85(XS)", "90(S)", "95(M)", "100(L)", "105(XL)", "110(2XL)", "115(3XL)"],
      sizeType: "unisex_top",
      sizeSummary: "Unisex 85~115",
      specShort: "132gsm 지오메트릭 프린트 · 입문~클럽 데일리",
      fabric: "132gsm 소프트터치 인터록 폴리 (부드러운 착용감·고선명 승화전사)",
      features: [
        "입체 크리스탈 지오메트릭 패턴과 네이비 사이드 패널의 슬림 착시 효과",
        "59,000원 합리적 가격대로 입문·레슨·혼합복식 커플복 강력 추천",
        "탁구 치마(AST-SKT-01/02) 및 블랙 쇼츠와 완벽 매칭되는 4컬러",
        "가볍고 부드러운 132gsm 원단으로 장시간 레슨에도 쾌적함 유지"
      ],
      popularity: 84,
      colors: [
        { name: "코랄 블라썸 핑크", hex: "#FB7185", img: "assets/img/ast-top-05-c1.webp" },
        { name: "스카이 아쿠아", hex: "#38BDF8", img: "assets/img/ast-top-05-c2.webp" },
        { name: "라일락 퍼플", hex: "#A855F7", img: "assets/img/ast-top-05-c3.webp" },
        { name: "애플 민트", hex: "#34D399", img: "assets/img/ast-top-05-c4.webp" }
      ],
      gallery: [
        { label: "앞·뒤 상세", img: "assets/img/ast-top-05-fb.webp" },
        { label: "4컬러 전체 라인업", img: "assets/img/ast-top-05-lineup.webp" }
      ],
      related: ["AST-SKT-02", "AST-SHT-02", "AST-SFC-04", "AST-CRB-02"]
    },

    // 2. 반바지 (2종 x 3색)
    {
      sku: "AST-SHT-01",
      name: "네온 스플릿 런지 프로 경기 쇼츠",
      enName: "Neon Split Lunge Pro Match Shorts",
      category: "shorts",
      categoryLabel: "반바지",
      grade: "PRO TOUR",
      price: 56000,
      sizes: ["S(85)", "M(90)", "L(95)", "XL(100)", "2XL(105)", "3XL(110)"],
      sizeType: "unisex_bottom",
      sizeSummary: "Unisex S~3XL (인심 5.5\")",
      specShort: "인심 5.5\" 사이드 스플릿 · 4-Way 스트레치",
      fabric: "4-Way 하이스트레치 우븐 (폴리 88% · 스판덱스 12%, 발수·속건)",
      features: [
        "깊은 런지·사이드 스텝에도 허벅지 걸림이 없는 5.5인치 프로 경기 핏",
        "사이드 V-스플릿 + 형광 포인트 트림으로 모든 ASTREE 상의와 100% 매칭",
        "흔들림 없는 내장 드로우코드 & 메쉬 통기 포켓",
        "탁구공 2~3구를 안정적으로 보관하는 딥 사이드 포켓"
      ],
      badge: "BEST",
      popularity: 94,
      colors: [
        { name: "블랙 × 볼트 라임", hex: "#A3E635", img: "assets/img/ast-sht-01-c1.webp" },
        { name: "블랙 × 아스트로 시안", hex: "#00B4E6", img: "assets/img/ast-sht-01-c2.webp" },
        { name: "블랙 × 핫 핑크", hex: "#EC4899", img: "assets/img/ast-sht-01-c3.webp" }
      ],
      gallery: [
        { label: "3컬러 전체 라인업", img: "assets/img/ast-sht-01-lineup.webp" }
      ],
      related: ["AST-TOP-01", "AST-TOP-02", "AST-SHO-01", "AST-BAG-01"]
    },
    {
      sku: "AST-SHT-02",
      name: "네온 엣지 클럽 딥포켓 쇼츠",
      enName: "Neon Edge Club Deep-Pocket Shorts",
      category: "shorts",
      categoryLabel: "반바지",
      grade: "CLUB CORE",
      price: 48000,
      sizes: ["S(85)", "M(90)", "L(95)", "XL(100)", "2XL(105)", "3XL(110)"],
      sizeType: "unisex_bottom",
      sizeSummary: "Unisex S~3XL (인심 6.5\")",
      specShort: "인심 6.5\" · 19cm 딥포켓 · 클럽 데일리",
      fabric: "경량 마이크로 트윌 스트레치 (구김 방지·쾌적한 통기성)",
      features: [
        "부담 없는 6.5인치 스탠다드 기장으로 클럽 동호인 전 연령대 선호",
        "스마트폰과 탁구공이 빠지지 않는 19cm 깊이의 딥포켓 설계",
        "차콜블랙 베이스에 절제된 사이드 네온 파이핑 포인트",
        "48,000원 가성비로 상의와 단체 세트 구성에 최적"
      ],
      popularity: 86,
      colors: [
        { name: "차콜블랙 × 네온 그린", hex: "#22C55E", img: "assets/img/ast-sht-02-c1.webp" },
        { name: "차콜블랙 × 네온 오렌지", hex: "#F97316", img: "assets/img/ast-sht-02-c2.webp" },
        { name: "차콜블랙 × 아쿠아", hex: "#06B6D4", img: "assets/img/ast-sht-02-c3.webp" }
      ],
      gallery: [
        { label: "3컬러 전체 라인업", img: "assets/img/ast-sht-02-lineup.webp" }
      ],
      related: ["AST-TOP-04", "AST-TOP-03", "AST-BAG-02", "AST-CRB-01"]
    },

    // 3. 탁구 치마 / 이너내장 스코트 (2종)
    {
      sku: "AST-SKT-01",
      name: "스핀 플리츠 이너쇼츠 스코트",
      enName: "Spin Pleats Inner-Shorts Skort",
      category: "skort",
      categoryLabel: "탁구 치마",
      grade: "PRO TOUR",
      price: 68000,
      sizes: ["WS(55)", "WM(66)", "WL(77)", "WXL(88)", "W2XL(99)"],
      sizeType: "women_skort",
      sizeSummary: "Women WS~W2XL",
      specShort: "컴프레션 이너쇼츠 + 탁구공 사이드 볼포켓",
      fabric: "고탄력 플리츠 우븐 + 쿨링 컴프레션 이너쇼츠 (폴리 86% · 스판 14%)",
      features: [
        "격렬한 풋워크에도 말려 올라가지 않는 논슬립 이너쇼츠 일체형",
        "이너쇼츠 측면 전용 메쉬 볼포켓 탑재 — 서브용 탁구공 즉시 수납",
        "티타늄 네이비 + 아스트로 시안 배색 플리츠로 움직임 시 입체 실루엣",
        "복부를 편안하게 잡아주는 하이웨이스트 와이드 밴드"
      ],
      badge: "BEST",
      popularity: 92,
      colors: [
        { name: "티타늄 네이비 × 아스트로 시안", hex: "#1E3A5F", img: "assets/img/ast-skt-01.webp" }
      ],
      gallery: [],
      related: ["AST-TOP-01", "AST-TOP-03", "AST-SHO-01", "AST-SFC-02"]
    },
    {
      sku: "AST-SKT-02",
      name: "페더 A라인 랩 이너쇼츠 스코트",
      enName: "Feather A-Line Wrap Inner-Shorts Skort",
      category: "skort",
      categoryLabel: "탁구 치마",
      grade: "COURT LIFE",
      price: 64000,
      sizes: ["WS(55)", "WM(66)", "WL(77)", "WXL(88)", "W2XL(99)"],
      sizeType: "women_skort",
      sizeSummary: "Women WS~W2XL",
      specShort: "초경량 A라인 랩 스타일 · 이너 볼포켓 내장",
      fabric: "페더라이트 스트레치 우븐 + 소프트 이너 레깅스 쇼츠",
      features: [
        "체형을 자연스럽게 보정하는 깔끔한 A라인 랩(Wrap) 스커트 패턴",
        "옵시디언 블랙 × 크림슨 코랄 파이핑으로 모든 핑크·코랄 상의와 베스트 매치",
        "이너쇼츠 좌우 볼포켓 내장으로 편리한 경기 운영",
        "구김이 적고 빠르게 건조되어 원정 대회 휴대성 우수"
      ],
      popularity: 83,
      colors: [
        { name: "옵시디언 블랙 × 크림슨 코랄", hex: "#E11D48", img: "assets/img/ast-skt-02.webp" }
      ],
      gallery: [],
      related: ["AST-TOP-05", "AST-TOP-04", "AST-SHO-02", "AST-SFC-04"]
    },

    // 4. 트레이닝복 (1종)
    {
      sku: "AST-TRK-01",
      name: "아레나 프로 웜업 트랙수트 세트",
      enName: "Arena Pro Warm-Up Tracksuit Set",
      category: "tracksuit",
      categoryLabel: "트레이닝복",
      grade: "PRO TOUR",
      price: 169000,
      sizes: ["85(XS)", "90(S)", "95(M)", "100(L)", "105(XL)", "110(2XL)", "115(3XL)"],
      sizeType: "unisex_top",
      sizeSummary: "Unisex 85~115 (상하 교차가능)",
      specShort: "상·하의 교차사이즈 선택 · 28cm 발목지퍼",
      fabric: "4-Way 220gsm 스트레치 더블니트 (보온·통기·신축성 밸런스)",
      features: [
        "탁구화를 신은 채로 경기 직전 빠르게 탈의 가능한 28cm 발목 지퍼",
        "개인 체형에 맞춘 상·하의 교차 사이즈 주문 지원 (배송메모 기재 가능)",
        "가슴 애즈트리 5-BAR 리플렉티브 엠블럼 & 지퍼 사이드 포켓",
        "동호회·실업팀·시도 대표팀 단체 웜업복으로 최상급 퀄리티"
      ],
      badge: "PRO",
      popularity: 90,
      colors: [
        { name: "옵시디언 블랙 × 아스트로 시안", hex: "#0F172A", img: "assets/img/ast-trk-01.webp" }
      ],
      gallery: [],
      related: ["AST-TOP-01", "AST-OUT-01", "AST-BAG-01", "AST-SHO-01"]
    },

    // 5. 자켓 / 후리스 (2종)
    {
      sku: "AST-OUT-01",
      name: "윈드실드 코트 우븐 후드 자켓",
      enName: "Windshield Court Woven Hood Jacket",
      category: "outer",
      categoryLabel: "자켓·후리스",
      grade: "PRO TOUR",
      price: 119000,
      sizes: ["85(XS)", "90(S)", "95(M)", "100(L)", "105(XL)", "110(2XL)", "115(3XL)"],
      sizeType: "unisex_top",
      sizeSummary: "Unisex 85~115",
      specShort: "118gsm 초경량 방풍·발수 · 등판 벤틸레이션",
      fabric: "118gsm 고밀도 나일론 립스톱 (방풍 + DWR 생활발수 코팅)",
      features: [
        "경기 전후 체온 저하를 막아주는 초경량 118gsm 방풍 우븐 자켓",
        "등판 V-쉐입 통풍(벤틸레이션) 구조로 땀 배출과 보온을 동시 해결",
        "코발트 블루 × 딥블랙 투톤 컬러블록 + 시안 파이핑 포인트",
        "접어서 백팩에 쏙 들어가는 휴대성 — 봄·가을·실내 체육관 필수템"
      ],
      popularity: 85,
      colors: [
        { name: "코발트 블루 × 옵시디언 블랙", hex: "#1D4ED8", img: "assets/img/ast-out-01.webp" }
      ],
      gallery: [],
      related: ["AST-TRK-01", "AST-TOP-02", "AST-BAG-02", "AST-SHT-01"]
    },
    {
      sku: "AST-OUT-02",
      name: "써멀 코트 보아 하이브리드 후리스",
      enName: "Thermal Court Boa Hybrid Fleece",
      category: "outer",
      categoryLabel: "자켓·후리스",
      grade: "COURT LIFE",
      price: 129000,
      sizes: ["85(XS)", "90(S)", "95(M)", "100(L)", "105(XL)", "110(2XL)", "115(3XL)"],
      sizeType: "unisex_top",
      sizeSummary: "Unisex 85~115",
      specShort: "340gsm 고밀도 보아 + 방풍 안감 하이브리드",
      fabric: "340gsm 써멀 보아 플리스 + 우븐 가슴포켓 + 방풍 멤브레인 안감",
      features: [
        "동절기 차가운 체육관 대기 시간에도 완벽 보온 — 방풍 안감 내장",
        "가슴 우븐 지퍼 포켓으로 소지품 수납 및 고급 하이브리드 룩 완성",
        "어깨·팔꿈치 움직임이 편안한 레귤러 애슬레틱 패턴",
        "탁구장 출퇴근부터 일상 데일리 아우터까지 활용도 높은 차콜 네이비"
      ],
      popularity: 81,
      colors: [
        { name: "차콜 네이비 × 아스트로 시안", hex: "#334155", img: "assets/img/ast-out-02.webp" }
      ],
      gallery: [],
      related: ["AST-TRK-01", "AST-OUT-01", "AST-BAG-02", "AST-CRB-02"]
    },

    // 6. 탁구화 (2종)
    {
      sku: "AST-SHO-01",
      name: "스피드윙 다이얼 프로 탁구화",
      enName: "Speedwing Dial Pro Table Tennis Shoes",
      category: "shoes",
      categoryLabel: "탁구화",
      grade: "PRO TOUR",
      price: 165000,
      sizes: ["230", "235", "240", "245", "250", "255", "260", "265", "270", "275", "280", "285", "290"],
      sizeType: "shoes",
      sizeSummary: "230~290mm (265g)",
      specShort: "1mm 와이어 다이얼 · 천연 생고무 HEXA-GRIP",
      fabric: "엔지니어드 통기 메쉬 + TPU 측면 서포트 + 천연 생고무 HEXA-GRIP 아웃솔",
      features: [
        "1mm 단위 미세 장력 조절이 가능한 프로 와이어 다이얼 피팅 시스템",
        "급정지·사이드 스텝에서 미끄럼을 제로화하는 천연 생고무 HEXA-GRIP 아웃솔",
        "265g(260mm 기준) 경량 설계와 발등 안정성을 높이는 TPU 래터럴 가드",
        "26/27 신규 카본블랙 외 시그니처 화이트×볼트·화이트×코랄 컬러 선택 가능"
      ],
      badge: "BEST",
      popularity: 99,
      colors: [
        { name: "카본 블랙 × 시안·볼트 (26/27 NEW)", hex: "#0F172A", img: "assets/img/ast-sho-01.webp" },
        { name: "화이트 × 볼트 라임 (시그니처)", hex: "#A3E635", img: "assets/img/ast-sho-01-volt.webp" },
        { name: "화이트 × 코랄 핑크 (시그니처)", hex: "#FB7185", img: "assets/img/ast-sho-01-coral.webp" }
      ],
      gallery: [],
      related: ["AST-SHO-02", "AST-BAG-01", "AST-TOP-01", "AST-SHT-01"]
    },
    {
      sku: "AST-SHO-02",
      name: "에어로블레이드 투어 레이스 탁구화",
      enName: "Aeroblade Tour Lace Table Tennis Shoes",
      category: "shoes",
      categoryLabel: "탁구화",
      grade: "PRO TOUR",
      price: 142000,
      sizes: ["225", "230", "235", "240", "245", "250", "255", "260", "265", "270", "275", "280", "285", "290"],
      sizeType: "shoes",
      sizeSummary: "225~290mm (초경량 228g)",
      specShort: "228g 초경량 · 3K 카본 토션 생크 · 로우프로파일",
      fabric: "초경량 모노메쉬 어퍼 + 3K 카본 토션 생크 + 고반발 EVA 미드솔",
      features: [
        "228g 초경량 무게로 빠른 전후좌우 풋워크와 폭발적인 첫 스텝 구현",
        "중족부 비틀림을 완벽 차단하는 리얼 3K 카본 토션 생크 내장",
        "발볼이 넓은 한국인 발형에도 편안한 정교한 레이스(끈) 피팅",
        "미드나잇 네이비 × 크림슨 레드 아웃솔 포인트의 프로 투어 디자인"
      ],
      badge: "초경량 228g",
      popularity: 91,
      colors: [
        { name: "미드나잇 네이비 × 크림슨 레드", hex: "#1E3A8A", img: "assets/img/ast-sho-02.webp" }
      ],
      gallery: [],
      related: ["AST-SHO-01", "AST-BAG-01", "AST-TOP-02", "AST-HDC-01"]
    },

    // 7. 백팩 (2종)
    {
      sku: "AST-BAG-01",
      name: "프로 투어 35L 스퀘어 라커 백팩",
      enName: "Pro Tour 35L Square Locker Backpack",
      category: "backpack",
      categoryLabel: "백팩",
      grade: "PRO TOUR",
      price: 135000,
      sizes: ["FREE (35L · 33×52×22cm)"],
      sizeType: "free",
      sizeSummary: "35L (하단 슈 개러지)",
      specShort: "독립 신발 수납함 + 라켓 2자루 패딩 슬리브",
      fabric: "900D 발수 코팅 발리스틱 폴리 + 3D 에어메쉬 등판",
      features: [
        "하단 독립 통풍 슈 개러지(신발 수납칸)로 탁구화와 의류를 완벽 분리",
        "충격 보호 폼이 내장된 라켓 2자루 전용 패딩 수납공간",
        "1박 2일 전국 오픈대회 원정 짐까지 한 번에 들어가는 35L 대용량 스퀘어 쉐입",
        "바닥 방수 원단 및 캐리어 결합 스트랩 기본 적용"
      ],
      badge: "BEST",
      popularity: 93,
      colors: [
        { name: "제트 블랙 × 아스트로 시안", hex: "#0F172A", img: "assets/img/ast-bag-01.webp" }
      ],
      gallery: [],
      related: ["AST-SHO-01", "AST-HDC-01", "AST-TRK-01", "AST-BAG-02"]
    },
    {
      sku: "AST-BAG-02",
      name: "클럽 데일리 26L 스트림라인 백팩",
      enName: "Club Daily 26L Streamline Backpack",
      category: "backpack",
      categoryLabel: "백팩",
      grade: "CLUB CORE",
      price: 95000,
      sizes: ["FREE (26L · 760g)"],
      sizeType: "free",
      sizeSummary: "26L 초경량 760g",
      specShort: "760g 초경량 · 라켓+16\" 노트북 듀얼 수납",
      fabric: "600D 경량 멜란지 방수 원단",
      features: [
        "출근·등교 후 바로 탁구장으로 이동하는 직장인·학생을 위한 듀얼 설계",
        "라켓 케이스 수납부와 16인치 노트북 보호 슬리브 분리 구성",
        "760g 초경량 무게로 어깨 피로도 최소화 + 양측 텀블러 포켓",
        "단정한 딥네이비 톤에 세련된 시안 5-BAR 로고 자수"
      ],
      popularity: 87,
      colors: [
        { name: "딥 네이비 × 아스트로 시안", hex: "#1E293B", img: "assets/img/ast-bag-02.webp" }
      ],
      gallery: [],
      related: ["AST-BAG-01", "AST-SFC-02", "AST-CRB-01", "AST-TOP-04"]
    },

    // 8. 크로스백 (2종)
    {
      sku: "AST-CRB-01",
      name: "코트 컴팩트 메신저 크로스백",
      enName: "Court Compact Messenger Crossbag",
      category: "crossbag",
      categoryLabel: "크로스백",
      grade: "CLUB CORE",
      price: 76000,
      sizes: ["FREE (15L · 540g)"],
      sizeType: "free",
      sizeSummary: "15L / 540g",
      specShort: "15L 토트+크로스 2-Way · 대회 시상품 인기",
      fabric: "600D 고밀도 발수 폴리 + 탈부착 패딩 숄더스트랩",
      features: [
        "라켓·유니폼·수건·물병이 딱 알맞게 들어가는 15L 황금 사이즈",
        "넓은 U자형 오프닝 지퍼로 체육관 벤치에서 장비 꺼내기 편리",
        "내부 메쉬 오거나이저 포켓으로 탁구공·클리너·스펀지 깔끔 정리",
        "오픈대회·협회장기 시상품(30/50/100개) 주문 1순위 모델"
      ],
      popularity: 86,
      colors: [
        { name: "옵시디언 블랙 × 볼트 라임", hex: "#111827", img: "assets/img/ast-crb-01.webp" }
      ],
      gallery: [],
      related: ["AST-CRB-02", "AST-HDC-01", "AST-BAG-02", "AST-CLUB-PRIZE"]
    },
    {
      sku: "AST-CRB-02",
      name: "펄스 액티브 슬링 크로스백",
      enName: "Pulse Active Sling Crossbag",
      category: "crossbag",
      categoryLabel: "크로스백",
      grade: "COURT LIFE",
      price: 58000,
      sizes: ["FREE (8.5L · 360g)"],
      sizeType: "free",
      sizeSummary: "8.5L / 360g",
      specShort: "360g 초경량 슬링 · 라켓 1자루+공 전용 포켓",
      fabric: "경량 방수 옥스포드 + 통기성 3D 메쉬 슬링 패드",
      features: [
        "가볍게 레슨·동네 탁구장 갈 때 최적화된 8.5L 컴팩트 슬링백",
        "전면 탁구공 전용 퀵포켓 및 내부 라켓 고정 밴드 내장",
        "좌/우 어깨 방향 전환 가능한 D링 클립 설계",
        "360g 가벼운 무게와 합리적인 58,000원 가격"
      ],
      popularity: 82,
      colors: [
        { name: "미드나잇 네이비 × 아스트로 시안", hex: "#1E3A5F", img: "assets/img/ast-crb-02.webp" }
      ],
      gallery: [],
      related: ["AST-CRB-01", "AST-SFC-02", "AST-TOP-05", "AST-SHT-02"]
    },

    // 9. 플라스틱 4각 하드케이스 (4종)
    {
      sku: "AST-HDC-01",
      name: "펄스 웨이브 4각 하드케이스 — 카본 블랙",
      enName: "Pulse Wave Hard Case — Carbon Black",
      category: "hardcase",
      categoryLabel: "4각 하드케이스",
      grade: "PRO TOUR",
      price: 39000,
      sizes: ["FREE (라켓 1자루 + 공 3구)"],
      sizeType: "free",
      sizeSummary: "라켓 1자루 + 공 3구",
      specShort: "ABS/PC 하드쉘 · 고밀도 EVA 맞춤 트레이",
      fabric: "카본 텍스처 ABS/PC 복합 하드쉘 + 충격흡수 EVA 인서트",
      features: [
        "외부 압력·낙하 충격으로부터 고가 블레이드와 러버를 완벽 보호",
        "라켓 1자루 + 탁구공 3구 + 소품 수납 전용 EVA 정밀 몰드",
        "전면 5-BAR 펄스 엠보싱 & 볼트 라임 포인트",
        "프로 3종 단체세트 선택 시 UV 이니셜 각인 지원"
      ],
      badge: "BEST",
      popularity: 94,
      colors: [
        { name: "카본 블랙 × 볼트", hex: "#18181B", img: "assets/img/ast-hdc-01.webp" }
      ],
      gallery: [],
      related: ["AST-HDC-02", "AST-HDC-03", "AST-BAG-01", "AST-CLUB-SET3"]
    },
    {
      sku: "AST-HDC-02",
      name: "펄스 웨이브 4각 하드케이스 — 사파이어 바이올렛",
      enName: "Pulse Wave Hard Case — Sapphire Violet",
      category: "hardcase",
      categoryLabel: "4각 하드케이스",
      grade: "PRO TOUR",
      price: 39000,
      sizes: ["FREE (라켓 1자루 + 공 3구)"],
      sizeType: "free",
      sizeSummary: "라켓 1자루 + 공 3구",
      specShort: "메탈릭 사파이어 그라데이션 · 360° 지퍼",
      fabric: "메탈릭 코팅 ABS/PC 하드쉘 + 스크래치 방지 내부 벨벳 EVA",
      features: [
        "빛 각도에 따라 영롱하게 빛나는 사파이어-바이올렛 투톤 펄 마감",
        "안정적인 손잡이 그립과 부드러운 더블 슬라이더 지퍼",
        "러버 변형을 막는 수평 고정 벨크로 스트랩 탑재",
        "시상품 및 선물용으로 선호도가 매우 높은 프리미엄 컬러"
      ],
      popularity: 89,
      colors: [
        { name: "사파이어 바이올렛", hex: "#4F46E5", img: "assets/img/ast-hdc-02.webp" }
      ],
      gallery: [],
      related: ["AST-HDC-01", "AST-HDC-03", "AST-HDC-04", "AST-BAG-01"]
    },
    {
      sku: "AST-HDC-03",
      name: "사이버 그리드 4각 하드케이스 — 에메랄드 틸",
      enName: "Cyber Grid Hard Case — Emerald Teal",
      category: "hardcase",
      categoryLabel: "4각 하드케이스",
      grade: "CLUB CORE",
      price: 36000,
      sizes: ["FREE (라켓 1자루 + 공 3구)"],
      sizeType: "free",
      sizeSummary: "라켓 1자루 + 공 3구",
      specShort: "36,000원 가성비 하드쉘 · 에메랄드 틸",
      fabric: "고강도 ABS 하드쉘 + 내부 EVA 보호 파티션",
      features: [
        "사이버 그리드 기하학 패턴과 에메랄드 틸 메탈릭 컬러 조합",
        "36,000원 실속 가격에 4각 하드케이스의 완벽한 내충격성 확보",
        "내부 라켓 고정 밴드 및 탁구공 3구 홀더 일체형",
        "클럽 단체 시상품 30~100개 대량 주문 인기 모델"
      ],
      popularity: 84,
      colors: [
        { name: "에메랄드 틸", hex: "#0D9488", img: "assets/img/ast-hdc-03.webp" }
      ],
      gallery: [],
      related: ["AST-HDC-01", "AST-HDC-04", "AST-CLUB-PRIZE", "AST-BAG-02"]
    },
    {
      sku: "AST-HDC-04",
      name: "스핀 컨투어 4각 하드케이스 — 크림슨 마그마",
      enName: "Spin Contour Hard Case — Crimson Magma",
      category: "hardcase",
      categoryLabel: "4각 하드케이스",
      grade: "COURT LIFE",
      price: 36000,
      sizes: ["FREE (라켓 1자루 + 공 3구)"],
      sizeType: "free",
      sizeSummary: "라켓 1자루 + 공 3구",
      specShort: "스핀 파동 컨투어 패턴 · 블랙×크림슨",
      fabric: "매트 블랙 ABS/PC 쉘 + 크림슨 컨투어 프린트",
      features: [
        "탁구공의 회전 파동을 형상화한 크림슨 마그마 동심원 그래픽",
        "스크래치에 강한 매트 피니시 쉘 표면 처리",
        "내부 4각 스퀘어 공간으로 라켓+공 3구+클리너 깔끔 수납",
        "코랄·핑크·블랙 계열 유니폼과 탁월한 스타일 매칭"
      ],
      popularity: 80,
      colors: [
        { name: "크림슨 마그마", hex: "#DC2626", img: "assets/img/ast-hdc-04.webp" }
      ],
      gallery: [],
      related: ["AST-HDC-01", "AST-HDC-03", "AST-TOP-05", "AST-SKT-02"]
    },

    // 10. 라켓용 조롱박 천케이스 (4종)
    {
      sku: "AST-SFC-01",
      name: "이클립스 사선포켓 천케이스 — 에메랄드 & 탠저린",
      enName: "Eclipse Diagonal-Pocket Soft Case — Emerald & Tangerine",
      category: "softcase",
      categoryLabel: "조롱박 천케이스",
      grade: "PRO TOUR",
      price: 32000,
      sizes: ["FREE (조롱박형 · 라켓 1자루 + 공 3구)"],
      sizeType: "free",
      sizeSummary: "라켓 1자루 + 사선 볼포켓",
      specShort: "사선 지퍼 3구 포켓 · 쿠션 패딩 천케이스",
      fabric: "고밀도 발수 폴리 + 8mm 충격흡수 폼 패딩",
      features: [
        "측면 사선 지퍼 포켓으로 탁구공 3구와 스펀지를 분리 수납",
        "에메랄드 딥그린 × 탠저린 오렌지 파이핑의 감각적인 배색",
        "내부 8mm 폼 패딩과 부드러운 라이닝으로 러버 스크래치 방지",
        "휴대가 간편한 핸드 스트랩 기본 부착"
      ],
      popularity: 85,
      colors: [
        { name: "에메랄드 & 탠저린", hex: "#0F766E", img: "assets/img/ast-sfc-01.webp" }
      ],
      gallery: [],
      related: ["AST-SFC-02", "AST-SFC-03", "AST-CRB-01", "AST-TOP-03"]
    },
    {
      sku: "AST-SFC-02",
      name: "어쿠스틱 퀼트 사선포켓 천케이스 — 인디고 & 시안",
      enName: "Acoustic Quilt Soft Case — Indigo & Cyan",
      category: "softcase",
      categoryLabel: "조롱박 천케이스",
      grade: "COURT LIFE",
      price: 32000,
      sizes: ["FREE (조롱박형 · 라켓 1자루 + 공 3구)"],
      sizeType: "free",
      sizeSummary: "라켓 1자루 + 사선 볼포켓",
      specShort: "세로 퀼팅 쿠션 보호력 · 인디고×시안",
      fabric: "입체 퀼팅 패딩 패브릭 + 내부 소프트 트리코트",
      features: [
        "5-BAR 사운드웨이브에서 영감받은 입체 세로 퀼팅 스티치로 쿠션감 극대화",
        "사선 지퍼 볼포켓 탑재로 실용성과 디자인을 모두 충족",
        "인디고 블루 × 아스트로 시안 투톤으로 산뜻한 코트 포인트",
        "백팩 내부에 쏙 들어가는 슬림 조롱박 실루엣"
      ],
      popularity: 82,
      colors: [
        { name: "인디고 & 시안", hex: "#1D4ED8", img: "assets/img/ast-sfc-02.webp" }
      ],
      gallery: [],
      related: ["AST-SFC-01", "AST-SFC-04", "AST-BAG-02", "AST-SKT-01"]
    },
    {
      sku: "AST-SFC-03",
      name: "네온 프리즘 스트랩 천케이스 — 옵시디언 & 바이올렛",
      enName: "Neon Prism Strap Soft Case — Obsidian & Violet",
      category: "softcase",
      categoryLabel: "조롱박 천케이스",
      grade: "PRO TOUR",
      price: 26000,
      sizes: ["FREE (조롱박형 · 라켓 1자루)"],
      sizeType: "free",
      sizeSummary: "초슬림 라켓 1자루용",
      specShort: "26,000원 슬림핏 · 프리즘 센터 스트랩",
      fabric: "경량 발수 600D 폴리 + 고선명 프리즘 센터 패널",
      features: [
        "가방 속 부피를 최소화하는 초슬림 라켓 전용 조롱박 케이스",
        "옵시디언 블랙 위에 바이올렛·시안 프리즘 그래픽 포인트",
        "26,000원 합리적 가격으로 입문자·동호회 증정품으로 인기",
        "넓게 열리는 사이드 지퍼로 라켓 출입이 부드러움"
      ],
      popularity: 79,
      colors: [
        { name: "옵시디언 & 바이올렛", hex: "#6D28D9", img: "assets/img/ast-sfc-03.webp" }
      ],
      gallery: [],
      related: ["AST-SFC-04", "AST-SFC-01", "AST-TOP-02", "AST-CLUB-PRIZE"]
    },
    {
      sku: "AST-SFC-04",
      name: "트리플 아크 컬러블록 천케이스 — 네이비·버건디·코랄",
      enName: "Triple Arc Colorblock Soft Case — Navy·Burgundy·Coral",
      category: "softcase",
      categoryLabel: "조롱박 천케이스",
      grade: "CLUB CORE",
      price: 26000,
      sizes: ["FREE (조롱박형 · 라켓 1자루)"],
      sizeType: "free",
      sizeSummary: "초슬림 라켓 1자루용",
      specShort: "26,000원 3단 컬러블록 · 클럽 시상품 추천",
      fabric: "경량 발수 600D 폴리 + 쿠션 폼 라이닝",
      features: [
        "네이비·버건디·코랄 3단 아크 컬러블록의 클래식 스포츠 디자인",
        "부담 없는 26,000원 소비자가 + 30개 이상 시상품 특가 적용 대상",
        "내부 보호 폼이 기본 내장되어 가벼우면서도 안전한 수납",
        "남녀노소 호불호 없는 고급 톤다운 컬러 조합"
      ],
      popularity: 77,
      colors: [
        { name: "네이비·버건디·코랄", hex: "#9F1239", img: "assets/img/ast-sfc-04.webp" }
      ],
      gallery: [],
      related: ["AST-SFC-03", "AST-SFC-02", "AST-TOP-05", "AST-CLUB-PRIZE"]
    }
  ],

  // Smart Store Native Special Package Products (Replaces non-native JS quote slider!)
  clubPackages: [
    {
      sku: "AST-CLUB-SET2",
      name: "[8벌↑ 단체전용] CLUB 스타터 2종 세트 (상의 + 하의/스코트)",
      enName: "AST-TEAM STUDIO Club Starter 2-Piece Team Package",
      category: "club",
      categoryLabel: "클럽 단체복",
      grade: "CLUB CORE",
      price: 93500,
      originalPrice: 110000,
      discountLabel: "15% 할인 + 무료마킹",
      sizes: ["단체 8~14벌 (톡톡 시안접수)", "단체 15~29벌", "단체 30벌 이상"],
      sizeType: "unisex_top",
      sizeSummary: "8벌↑ · 남녀 혼성·사이즈 자유",
      specShort: "상의 5종 택1 + 쇼츠/스코트 택1 · 등판 2단 마킹 무상",
      fabric: "AST-TOP-01~05 + AST-SHT-01/02 또는 AST-SKT-01/02 자유 조합 (정상가 110,000원 기준 15% 할인)",
      features: [
        "8벌 이상 주문 시 등판 2단 마킹(지역명+클럽명) 완전 무상 지원",
        "클럽 로고·마킹 데이터 영구 보관 — 추후 신입회원 1벌 추가 시에도 동일 단체 할인가 보장",
        "남성 쇼츠 + 여성 이너쇼츠 스코트 혼성 조합 및 85~115 전 사이즈 자유 구성",
        "시안 확정 후 영업일 4~5일 빠른 출고 (네이버 톡톡으로 명단 접수)"
      ],
      badge: "15%↓ 단체인기",
      colors: [
        { name: "AST-TOP-04 클럽 아치-V + 쇼츠 세트", hex: "#2563EB", img: "assets/img/ast-top-04-lineup.webp" },
        { name: "AST-TOP-01 시그니처 5-BAR + 쇼츠 세트", hex: "#00B4E6", img: "assets/img/ast-top-01-lineup.webp" },
        { name: "AST-TOP-02 소닉 프리즘 + 쇼츠 세트", hex: "#0EA5E9", img: "assets/img/ast-top-02-lineup.webp" }
      ],
      gallery: [
        { label: "반바지 3컬러", img: "assets/img/ast-sht-01-lineup.webp" },
        { label: "여성 스코트", img: "assets/img/ast-skt-01.webp" }
      ],
      related: ["AST-TOP-04", "AST-TOP-01", "AST-SHT-02", "AST-SKT-01"]
    },
    {
      sku: "AST-CLUB-SET3",
      name: "[8벌↑ 토너먼트] PRO TOUR 3종 풀세트 (상의 + 하의 + 4각 하드케이스)",
      enName: "AST-TEAM STUDIO Pro Tour 3-Piece Tournament Package",
      category: "club",
      categoryLabel: "클럽 단체복",
      grade: "PRO TOUR",
      price: 142680,
      originalPrice: 174000,
      discountLabel: "18% 할인 + UV각인",
      sizes: ["단체 8~14세트", "단체 15~29세트", "단체 30세트 이상"],
      sizeType: "unisex_top",
      sizeSummary: "8세트↑ · UV 이니셜 각인 포함",
      specShort: "프로 상의 + 경기 하의/스코트 + 4각 하드케이스 풀패키지",
      fabric: "AST-TOP-01/02/03 + AST-SHT-01/SKT-01 + AST-HDC-01~04 (정상가 174,000원 기준 18% 할인)",
      features: [
        "전국 오픈대회·시도 대표팀 출전에 최적화된 3종 풀장비 통일 패키지",
        "등판 2단 마킹 무상 + 4각 하드케이스 전용 UV 이니셜 각인 서비스 포함",
        "신입회원 1세트 리오더 상시 18% 최초 할인가 적용",
        "네이버 톡톡 문의 시 24시간 내 시안 이미지 무료 제공"
      ],
      badge: "18%↓ + UV각인",
      colors: [
        { name: "시그니처 5-BAR + 프로쇼츠 + 카본블랙 하드케이스", hex: "#00B4E6", img: "assets/img/ast-top-01-fb.webp" },
        { name: "4각 하드케이스 카본 블랙", hex: "#18181B", img: "assets/img/ast-hdc-01.webp" }
      ],
      gallery: [
        { label: "상의 4컬러", img: "assets/img/ast-top-01-lineup.webp" },
        { label: "하드케이스", img: "assets/img/ast-hdc-02.webp" }
      ],
      related: ["AST-TOP-01", "AST-SHT-01", "AST-HDC-01", "AST-BAG-01"]
    },
    {
      sku: "AST-CLUB-PRIZE",
      name: "[대회 시상품 특가] 오픈대회·협회장기 케이스/크로스백 대량 패키지",
      enName: "Tournament Prize Bulk Package (30 / 50 / 100 pcs)",
      category: "club",
      categoryLabel: "클럽 단체복",
      grade: "CLUB CORE",
      price: 27000,
      originalPrice: 36000,
      discountLabel: "25~35% 대량특가",
      sizes: ["30개 패키지 (25%↓)", "50개 패키지 (30%↓)", "100개 이상 (35%↓)"],
      sizeType: "free",
      sizeSummary: "30 / 50 / 100개 구간별 특가",
      specShort: "하드케이스·천케이스·크로스백 시상품 전용 특가 (개당 단가)",
      fabric: "AST-HDC-01~04 / AST-SFC-01~04 / AST-CRB-01~02 혼합 구성 가능 (표기가는 36,000원 하드케이스 25% 할인가 기준)",
      features: [
        "30개 25% · 50개 30% · 100개 35% 투명한 구간별 협회장기·오픈대회 특별 할인",
        "우승/준우승/3위/장려상 등급별(크로스백·하드케이스·천케이스) 혼합 구성 가능",
        "세금계산서·현금영수증·단체 거래명세서 즉시 발행",
        "시안/수량 확정 후 영업일 4~5일 안전 택배 출고"
      ],
      badge: "최대 35%↓",
      colors: [
        { name: "4각 하드케이스 4종 혼합", hex: "#0D9488", img: "assets/img/ast-hdc-03.webp" },
        { name: "코트 컴팩트 크로스백 (우승 시상품)", hex: "#111827", img: "assets/img/ast-crb-01.webp" },
        { name: "조롱박 천케이스 4종 혼합", hex: "#0F766E", img: "assets/img/ast-sfc-01.webp" }
      ],
      gallery: [
        { label: "카본 하드케이스", img: "assets/img/ast-hdc-01.webp" },
        { label: "사파이어 하드케이스", img: "assets/img/ast-hdc-02.webp" }
      ],
      related: ["AST-HDC-03", "AST-HDC-01", "AST-SFC-04", "AST-CRB-01"]
    }
  ],

  // Real ASTREE Blade Product (Navigates to real detail page too!)
  bladeProduct: {
    sku: "AST-BLD-MARU",
    name: "애즈트리 마루 Sensitive 5겹 순목 블레이드",
    enName: "ASTREE Maru Sensitive 5-Ply Wood Blade",
    category: "racket",
    categoryLabel: "라켓·용품",
    grade: "CLUB CORE",
    price: 89000,
    sizes: ["FL (쉐이크 플레어)", "ST (쉐이크 스트레이트)"],
    sizeType: "free",
    sizeSummary: "5겹 순목 · FL / ST 그립",
    specShort: "부드러운 타구감 · 정확한 컨트롤 · 입문~중급 베스트",
    fabric: "엄선된 천연 5겹 순목 합판 · 애즈트리 5-BAR 로고 각인",
    features: [
      "공을 부드럽게 감싸 안아주는 감각적인 타구감(Sensitive Touch)으로 드라이브·쇼트 안정성 극대화",
      "입문 레슨생부터 5~3부 동호인까지 정확한 스윙 궤적을 익히기 좋은 밸런스 설계",
      "한국인 손에 편안하게 밀착되는 블루·그레이 레이어드 FL/ST 그립",
      "러버 부착(양면 세팅) 요청 시 네이버 톡톡으로 무료 부착 상담 가능"
    ],
    badge: "ASTREE BLADE",
    colors: [
      { name: "블루 그레이 레이어드 그립 (단품)", hex: "#2563EB", img: "assets/img/blade-maru-single.webp" },
      { name: "FL / ST 그립 비교 컷", hex: "#1E3A8A", img: "assets/img/blade-maru-pair.webp" }
    ],
    gallery: [],
    related: ["AST-HDC-01", "AST-SFC-01", "AST-SHO-01", "AST-TOP-04"]
  },

  racketCuration: [
    {
      level: "LV.1 입문 · 레슨 추천",
      tag: "컨트롤 · 5겹 순목",
      title: "애즈트리 마루 Sensitive 블레이드",
      desc: "부드러운 타구감과 높은 안정감으로 정확한 폼 교정과 컨트롤을 만들어주는 애즈트리 시그니처 블레이드.",
      img: "assets/img/blade-maru-single.webp",
      spec: "5-Ply 순목 · FL/ST 그립 · 입문~중급",
      badge: "ASTREE OFFICIAL",
      targetSku: "AST-BLD-MARU"
    },
    {
      level: "LV.2 중급 · 동호회 실전",
      tag: "풋워크 · 논슬립 그립",
      title: "스피드윙 다이얼 프로 탁구화",
      desc: "1mm 미세 조절 다이얼과 천연 생고무 HEXA-GRIP 아웃솔로 랠리 안정성과 빠른 전환을 지원합니다.",
      img: "assets/img/ast-sho-01.webp",
      spec: "230~290mm · 265g · 3컬러 선택",
      badge: "BEST FOOTWEAR",
      targetSku: "AST-SHO-01"
    },
    {
      level: "LV.3 상급 · 토너먼트 원정",
      tag: "라켓 보호 · 35L 수납",
      title: "펄스 웨이브 하드케이스 + 35L 라커 백팩",
      desc: "고가 카본 블레이드와 러버를 충격에서 지키는 ABS/PC 하드쉘 케이스와 하단 신발 수납 라커 백팩.",
      img: "assets/img/ast-bag-01.webp",
      spec: "35L 슈 개러지 · 라켓 2자루 패딩",
      badge: "PRO TOUR GEAR",
      targetSku: "AST-BAG-01"
    }
  ],

  sizeCharts: {
    unisex_top: {
      title: "Unisex 탁구 상의 · 트레이닝 · 자켓 공식 실측표 (cm)",
      headers: ["사이즈", "85(XS)", "90(S)", "95(M)", "100(L)", "105(XL)", "110(2XL)", "115(3XL)"],
      rows: [
        ["가슴둘레", "94", "99", "104", "109", "115", "121", "127"],
        ["총장", "63", "66", "69", "71", "73", "75", "77"],
        ["어깨너비", "42", "44", "46", "48", "50", "52", "54"],
        ["권장 신장", "155~163", "162~170", "168~176", "174~182", "178~186", "182~190", "185~194"]
      ]
    },
    unisex_bottom: {
      title: "Unisex 경기 쇼츠 / 반바지 공식 실측표 (cm)",
      headers: ["사이즈", "S(85)", "M(90)", "L(95)", "XL(100)", "2XL(105)", "3XL(110)"],
      rows: [
        ["허리(인치)", "27~28", "29~30", "31~32", "33~34", "35~36", "37~39"],
        ["허리단면(이완)", "34", "36.5", "39", "41.5", "44", "47"],
        ["총장 (5.5\" 프로)", "41", "42.5", "44", "45.5", "47", "48.5"],
        ["총장 (6.5\" 클럽)", "44", "45.5", "47", "48.5", "50", "51.5"]
      ]
    },
    women_skort: {
      title: "Women 이너내장 탁구 치마 / 스코트 공식 실측표 (cm)",
      headers: ["사이즈", "WS(55)", "WM(66)", "WL(77)", "WXL(88)", "W2XL(99)"],
      rows: [
        ["허리단면", "31", "33.5", "36", "38.5", "41"],
        ["엉덩이둘레", "88", "93", "98", "103", "108"],
        ["스커트 총장", "34", "35.5", "37", "38.5", "40"],
        ["권장 체형", "44~55", "55반~66", "66반~77", "77반~88", "88반~99"]
      ]
    },
    shoes: {
      title: "탁구화 공식 사이즈 가이드 (mm)",
      headers: ["표기(mm)", "225", "230", "240", "250", "260", "270", "280", "290"],
      rows: [
        ["AST-SHO-01 (다이얼)", "-", "O", "O", "O", "O (265g)", "O", "O", "O"],
        ["AST-SHO-02 (레이스)", "O", "O", "O", "O", "O (228g)", "O", "O", "O"],
        ["발볼 핏 안내", "표준~와이드 2.5E (발볼이 넓으시면 +5mm 권장)", "", "", "", "", "", "", ""]
      ]
    }
  }
};
