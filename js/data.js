/* ==========================================================================
   사이트 데이터 (Single Source of Truth)
   --------------------------------------------------------------------------
   이 파일만 수정하면 Home / Publications / Personal-CV / News 페이지가
   모두 자동으로 갱신됩니다. (논문 개수·통계·캐러셀도 자동 계산)

   - HTML을 직접 고칠 필요 없이 아래 배열/객체에 항목을 추가·삭제하세요.
   - 텍스트 안에서는 <a>, <strong>, <span class="hl"> 같은 간단한 HTML을 쓸 수 있습니다.
   - 저자 표기 규칙 (authors 문자열):
       **이름**  → 본인 (굵게 강조)
       이름†     → 공동 1저자 († 기호를 그대로 입력)
       이름*     → 교신저자 (* 기호를 그대로 입력)
   ========================================================================== */

const SITE = {
  name: 'Doohyun Jason Lee',
  nameParts: { first: 'Doohyun', middle: 'Jason', last: 'Lee' },
  email: 'd.jason@gatech.edu',

  // 프로필 사진 경로. 비워두면 플레이스홀더가 표시됩니다. 예: 'assets/img/profile.jpg'
  photo: 'assets/img/profile.jpg',

  // CV PDF 경로. 비워두면 "Download Full CV" 버튼이 준비중 안내를 띄웁니다. 예: 'assets/Jason_Lee_CV.pdf'
  cvUrl: 'assets/Jason_Lee_CV.pdf',

  links: {
    scholar: 'https://scholar.google.com/citations?user=cY0rYp0AAAAJ&hl=en',
    linkedin: 'https://www.linkedin.com/in/jason-lee-010356240',
  },

  // 검색엔진 / SNS 공유용 한 줄 소개
  description:
    'Doohyun Jason Lee — PhD student at Georgia Tech (I3DS, Prof. Muhannad S. Bakir) working on advanced packaging, 2.5D/3D heterogeneous integration, and co-packaged optics.',

  // 논문 수·1저자 수·학회 발표 수는 PUBLICATIONS / CONFERENCES 배열에서 자동 집계됩니다.
};

/* 홈 화면 자기소개 문단 (HTML 허용) */
const HERO_PARAGRAPHS = [
  `I am a PhD student in the
   <a href="https://bakirlab.gatech.edu/" target="_blank" rel="noopener">Integrated 3D Systems Group (I3DS)
   @ Georgia Institute of Technology</a>, advised by Professor
   <a href="https://ece.gatech.edu/directory/muhannad-s-bakir" target="_blank" rel="noopener">Muhannad S. Bakir</a>.
   My research centers on advanced packaging and 2.5D/3D heterogeneous integration for semiconductors,
   spanning packaging technologies all the way from materials and devices to the system level,
   along with system-technology co-optimization for next-generation electronic systems.`,

  `I received my B.S. from the School of Electrical and Electronic Engineering at
   <strong class="yonsei">Yonsei University</strong> in 2026.
   During my undergraduate studies, I worked as a research assistant at the
   <a class="yonsei" href="https://bioelectronics.yonsei.ac.kr/" target="_blank" rel="noopener">Functional Bio-Integrated Electronics and Energy Management Lab</a>
   with Professor
   <a class="yonsei" href="https://scholar.google.com/citations?user=HfU4zn8AAAAJ&hl=en" target="_blank" rel="noopener">Ki Jun Yu</a>
   on electronic materials and thin-film devices for flexible electronics.`,
];

/* 소속 기관 — 논문 카드의 배지 색상과 hover 그라데이션 */
const AFFILIATIONS = {
  gatech: {
    label: 'Georgia Tech',
    logo: 'assets/img/gatech-logo.webp',
    color: '#003057',
    gradient: { start: '#B3A369', mid: '#C9BA82', end: '#B3A369', shadow: 'rgba(179, 163, 105, 0.25)' },
  },
  yonsei: {
    label: 'Yonsei Univ.',
    logo: 'assets/img/yonsei-logo.webp',
    color: '#1766FF',
    gradient: { start: '#1766FF', mid: '#5B9DFF', end: '#A8CFFF', shadow: 'rgba(23, 102, 255, 0.2)' },
  },
};

/* 연구 관심사 — Home 카드는 제목 + short, CV 카드는 제목 + keywords(4개)만 표시
   keywords 안의 배열(예: [A, B])은 줄바꿈 없이 항상 같은 줄에 붙어 표시됩니다 */
const INTERESTS = [
  {
    id: 'packaging',
    title: 'Advanced Packaging & Heterogeneous Integration',
    icon: 'assets/img/packaging-icon.webp',
    background: 'assets/img/packaging.webp',
    short:
      'Chiplets and memory stacks integrated in 2.5D/3D\u00A0packages, with interconnects, signal integrity and power delivery co-\u2060designed at the system level.',
    keywords: [
      '2.5D/3D Heterogeneous Integration',
      'System-Technology Co-\u2060Optimization (STCO)',
      'Interconnect Technology',
      ['Signal Integrity', 'Power Integrity'],
    ],
  },
  {
    id: 'optics',
    title: '3D Interconnects & Thermal\u00A0Management', // \u00A0 = 줄바꿈 없는 공백: "Thermal Management" 가 항상 같은 줄에 붙음
    icon: 'assets/img/optics-icon.webp',
    background: 'assets/img/optics.webp',
    short:
      'Fine-\u2060pitch interconnects using TSVs, bridge chiplets and glass substrates, along with cooling structures for stacked dies and interconnects for cryogenic systems.',
    keywords: [
      'High-Density TSVs',
      'Bridge Chiplets & Glass\u00A0Substrates',
      'Cryogenic Interconnects',
      'Thermal Materials & Cooling\u00A0Structures',
    ],
  },
  {
    id: 'flexible',
    title: 'Flexible Electronics',
    icon: 'assets/img/flexible-icon.webp',
    background: 'assets/img/flexible.webp',
    short:
      'CMOS-\u2060compatible processing of silicon nanomembranes and electronic materials into thin-\u2060film devices that overcome the limits of rigid electronics in biomedical and healthcare applications.',
    keywords: ['Electronic Materials & Thin-\u2060Film\u00A0Devices', 'Bio-Integrated Electronics', 'Silicon Nanomembranes', 'Wearable / Implantable Devices for\u00A0Biomedical\u00A0Applications'],
  },
];

/* ==========================================================================
   논문 목록
   --------------------------------------------------------------------------
   status    : 'published' (기본값, 생략 가능) | 'submitted' | 'in-prep'
               · published  → 연도별 목록, 통계, 홈 캐러셀에 표시 (year 내림차순, 같은 해는 배열 순서)
               · submitted / in-prep → 'Submitted & In Preparation' 묶음에 배열 순서대로 표시,
                 통계·캐러셀에서는 제외
   year      : 출판 연도 (published 만 필요)
   type      : 'research' | 'review'
   role      : 'first' (1저자 / 공동 1저자) | 'co' (공저자)
   affil     : 'gatech' | 'yonsei'  (AFFILIATIONS 키)
   venue     : 저널명 (submitted 는 투고한 저널, in-prep 은 생략)
   venueShort: 홈 캐러셀에 쓰이는 짧은 저널명 (선택)
   link      : 논문 URL (published 만. 없으면 Google Scholar로 연결)
   ========================================================================== */
const PUBLICATIONS = [
  /* ---------- Published ---------- */
  {
    year: 2026,
    id: 'device-2026-gauges',
    short: 'Temperature-compensated silicon nanomembrane gauges for battery swelling', // 짧은 이름
    title: 'Temperature-Compensated Silicon Nanomembrane Gauges for Monitoring Lithium-Ion Battery Swelling',
    authors:
      'Taemin Kim†, Kyubeen Kim†, In Sik Min†, Ankan Dutta, Young Soo Kim, Giyoung Kim, Jongchan Han, Jongwoon Shin, Jeong Eun Ju, **Doohyun J. Lee**, Heekyeong Choi, Hokeon Lee, Myeongki Cho, Jaejin Park, Kyowon Kang, Mingyu Sang, Huanyu Cheng, Ju Young Lee*, Ki Jun Yu*',
    venue: 'Device',
    type: 'research',
    role: 'co',
    affil: 'yonsei',
    link: 'https://doi.org/10.1016/j.device.2026.101308',
  },
  {
    year: 2026,
    id: 'bios-2026-sports',
    short: 'Flexible bioelectronics for sports wearable monitoring', // 짧은 이름
    title: 'Flexible and Stretchable Bioelectronics for Sports Wearable Monitoring: Materials, Device Engineering, and Intelligent Wearable Platforms',
    authors: 'Junseok Lee†, Yena Lee†, Jongwoon Shin†, **Doohyun J. Lee†**, Hyosang Yoon, Ju Young Lee*, Ki Jun Yu*, Mingyu Sang*',
    venue: 'Biosensors and Bioelectronics',
    type: 'review',
    role: 'first',
    affil: 'yonsei',
    link: 'https://www.sciencedirect.com/science/article/pii/S0956566326009565?dgcid=coauthor',
  },
  {
    year: 2026,
    id: 'bmel-2026-sinm',
    short: 'Silicon nanomembrane bioelectronics for implantable systems', // 짧은 이름
    title: 'Advanced Silicon Nanomembrane Based Bioelectronics for Flexible and Stretchable Implantable Systems',
    authors: 'Junseok Lee†, Yena Lee†, Hanbi Woo†, Minji Hong, **Doohyun J. Lee**, Mingyu Sang*',
    venue: 'Biomedical Engineering Letters',
    type: 'review',
    role: 'co',
    affil: 'yonsei',
    link: 'https://link.springer.com/article/10.1007/s13534-026-00568-x',
  },
  {
    year: 2025,
    id: 'ijem-2025-roadmap',
    short: 'Roadmap of ultrathin crystalline-silicon bioelectronics', // 짧은 이름
    title: 'Technical Roadmap of Ultra-Thin Crystalline Silicon-Based Bioelectronics',
    authors: 'Mingyu Sang†, Kyubeen Kim†, **Doohyun J. Lee†**, Young Uk Cho*, Jung Woo Lee*, Ki Jun Yu*',
    venue: 'International Journal of Extreme Manufacturing',
    venueShort: 'Int. J. of Extreme Manufacturing',
    type: 'review',
    role: 'first',
    affil: 'yonsei',
    link: 'https://iopscience.iop.org/article/10.1088/2631-7990/add7a4/meta',
  },
  {
    year: 2024,
    id: 'sciadv-2024-eskin',
    short: 'Durable EIT-based ultrathin e-skin for 3D tactile interfaces', // 짧은 이름
    title: 'Extremely Durable Electrical Impedance Tomography-Based Soft and Ultrathin Wearable E-Skin for Three-Dimensional Tactile Interfaces',
    authors:
      'Kyubeen Kim†, Jung-Hoon Hong†, Kyubin Bae†, Kyounghun Lee, **Doohyun J. Lee**, Junsu Park, Haozhe Zhang, Mingyu Sang, Jeong Eun Ju, Young Uk Cho, Kyowon Kang, Wonkeun Park, Suah Jung, Jung Woo Lee, Baoxing Xu, Jongbaeg Kim*, Ki Jun Yu*',
    venue: 'Science Advances',
    type: 'research',
    role: 'co',
    affil: 'yonsei',
    link: 'https://www.science.org/doi/full/10.1126/sciadv.adr1099',
  },
  {
    year: 2024,
    id: 'apr-2024-neuromorphic',
    short: 'Soft neuromorphic tactile sensory systems', // 짧은 이름
    title: 'Biomimic and Bioinspired Soft Neuromorphic Tactile Sensory System',
    authors: 'Kyowon Kang†, Kiho Kim†, Junhyeong Baek, **Doohyun J. Lee**, Ki Jun Yu*',
    venue: 'Applied Physics Reviews',
    type: 'review',
    role: 'co',
    affil: 'yonsei',
    link: 'https://pubs.aip.org/aip/apr/article/11/2/021328/3295971',
  },

  /* ---------- Submitted ---------- */
  {
    status: 'submitted',
    id: 'natelectron-au-doping',
    short: 'Laser-induced gold doping of silicon for core temperature monitoring', // 짧은 이름
    title: 'Laser-Induced Gold Doping of Single-Crystalline Silicon for Wearable Core Temperature Monitoring',
    authors: 'Kyubeen Kim†, **Doohyun J. Lee†**, Sang Hoon Park†, Jongwoon Shin†, ..., Mingyu Sang*, Ju Young Lee*, Ki Jun Yu*',
    venue: 'Nature Electronics',
    type: 'research',
    role: 'first',
    affil: 'yonsei',
  },
  {
    status: 'submitted',
    id: 'advmat-h2-nanogap',
    short: 'Stretchable wireless hydrogen monitoring with palladium nanogap sensors', // 짧은 이름
    title: 'A Stretchable Bio-Integrated System for Wireless Hydrogen Monitoring with Silicon Nanomembrane Transistor-Amplified Palladium Nanogap Sensors',
    authors: 'Jongwoon Shin, ..., **Doohyun J. Lee**, ..., Ki Jun Yu*',
    venue: 'Advanced Materials',
    type: 'research',
    role: 'co',
    affil: 'yonsei',
  },
  {
    status: 'submitted',
    id: 'advmat-ferroelectric',
    short: 'Ferroelectric materials for flexible electronics', // 짧은 이름
    title: 'Functional Properties and Strategies of Ferroelectric Materials for Flexible Electronics',
    authors: 'Junseok Lee†, ..., **Doohyun J. Lee†**, ..., Mingyu Sang*',
    venue: 'Advanced Materials',
    type: 'review',
    role: 'first',
    affil: 'gatech',
  },

  /* ---------- In preparation ---------- */
  {
    status: 'in-prep',
    id: 'prep-aunp-gas',
    short: 'Gas sensor on a gold-nanoparticle-decorated silicon nanomembrane', // 짧은 이름
    title: 'A Micro-Structured Flexible Gas Sensor Based on Gold Nanoparticle-Decorated Silicon Nanomembrane for Hazardous Gas Detection',
    authors: 'Jongwoon Shin†, **Doohyun J. Lee†**, ..., Ki Jun Yu*',
    type: 'research',
    role: 'first',
    affil: 'yonsei',
  },
  {
    status: 'in-prep',
    id: 'prep-led-probe',
    short: 'LED-integrated flexible neural probe', // 짧은 이름
    title: 'LED-Integrated Flexible Neural Probe for Simultaneous Stimulation and Recording of Electrophysiological Signals',
    authors: 'Ju Young Lee†, ..., **Doohyun J. Lee**, ..., Ki Jun Yu*',
    type: 'research',
    role: 'co',
    affil: 'yonsei',
  },
  {
    status: 'in-prep',
    id: 'prep-rgo-gas',
    short: 'rGO-decorated silicon nanomembrane gas sensor', // 짧은 이름
    title: 'rGO-Decorated Silicon Nanomembrane-Based Wearable Sensor for Hazardous Gas Detection',
    authors: 'Minyoung Lee†, ..., **Doohyun J. Lee**, ..., Ki Jun Yu*',
    type: 'research',
    role: 'co',
    affil: 'yonsei',
  },
  {
    status: 'in-prep',
    id: 'prep-ir-photodiode',
    short: 'Implantable infrared photodiode for neural modulation', // 짧은 이름
    title: 'Fully Implantable Photodiode for Optoelectronic Neural Modulation with Infrared Light',
    authors: 'Ju Young Lee†, **Doohyun J. Lee†**, ..., Ki Jun Yu*',
    type: 'research',
    role: 'first',
    affil: 'yonsei',
  },
];

/* ==========================================================================
   게재 저널 지표 (Publications 페이지 하단 'Publication Venues' 카드)
   --------------------------------------------------------------------------
   jcrRelease : 출처 표기에 쓰는 JCR 발행 연도 ("Source: Clarivate JCR 2026")
   years      : 추이 그래프의 가로축 (고정 5칸)
   journals[] : name     — 저널명
                quartile — 'Q1' | 'Q2' | 'Q3' | 'Q4' (최고 분위)
                category — 해당 분위의 JCR 카테고리
                jif      — years 와 같은 순서의 JIF. 원래 값을 그대로 적고(소수 자릿수 무관),
                           화면에는 소수점 둘째 자리에서 반올림해 x.x 로 표시. 없는 해는 null
   카드는 가장 최근 해 JIF 가 큰 순서로 자동 정렬됩니다 (배열 순서 무관).
   ========================================================================== */
const JOURNAL_METRICS = {
  jcrRelease: 2026,
  years: [2021, 2022, 2023, 2024, 2025],
  journals: [
    {
      name: 'International Journal of Extreme Manufacturing',
      quartile: 'Q1',
      category: 'Engineering, Manufacturing',
      jif: ['10.036', '14.7', '16.1', '21.3', '25.1'],
    },
    {
      name: 'Science Advances',
      quartile: 'Q1',
      category: 'Multidisciplinary Sciences',
      jif: ['14.98', '13.6', '11.7', '12.5', '13.9'],
    },
    {
      name: 'Biosensors and Bioelectronics',
      quartile: 'Q1',
      category: 'Biophysics',
      jif: ['12.545', '12.6', '10.7', '10.5', '11.8'],
    },
    {
      name: 'Applied Physics Reviews',
      quartile: 'Q1',
      category: 'Physics, Applied',
      jif: ['19.527', '15.0', '11.9', '11.6', '10.8'],
    },
    {
      name: 'Device',
      quartile: 'Q1',
      category: 'Materials Science, Multidisciplinary',
      jif: [null, null, null, '8.0', '9.0'],
    },
    {
      name: 'Biomedical Engineering Letters',
      quartile: 'Q2',
      category: 'Engineering, Biomedical',
      jif: ['3.9', '4.6', '3.2', '2.8', '3.4'],
    },
  ],
};

/* ==========================================================================
   학회 발표 — 배열 순서대로 표시 (Publications 페이지 하단, 발표 수는 자동 집계)
   --------------------------------------------------------------------------
   format : 'poster' | 'oral'
   award  : 수상 내역 (선택) — 배지로 표시
   ========================================================================== */
const CONFERENCES = [
  {
    year: 2025,
    id: 'kosombe-2025-brain-temp',
    venueShort: 'KOSOMBE 2025',
    short: 'Gold-doped silicon nanomembrane sensor for brain-surface temperature', // 짧은 이름
    title: 'Ultrathin Gold-Doped Silicon Nanomembrane Sensor for Real-Time Brain Surface Temperature Monitoring',
    authors: '**Doohyun J. Lee**, Kyubeen Kim, Ju Young Lee, Mingyu Sang*, Ki Jun Yu*',
    venue: 'Fall Conference of the Korean Society of Medical & Biological Engineering (KOSOMBE)',
    format: 'poster',
    award: 'Best Poster Award',
    affil: 'yonsei',
  },
  {
    year: 2025,
    id: 'mrsk-2025-gas',
    venueShort: 'MRS-K 2025',
    short: 'Gas sensor on a gold-nanoparticle-decorated silicon nanomembrane', // 짧은 이름
    title: 'A Micro-Structured Flexible Gas Sensor Based on Gold Nanoparticle-Decorated Silicon Nanomembrane for Hazardous Gas Detection',
    authors: '**Doohyun J. Lee**, Jongwoon Shin, Yelynn Ryu, Wooyoung Lee*, Ki Jun Yu*',
    venue: 'Fall Conference of Materials Research Society of Korea (MRS-K)',
    format: 'oral',
    affil: 'yonsei',
  },
  {
    year: 2025,
    id: 'kss-2025-brain-temp',
    venueShort: 'KSS 2025',
    short: 'Gold-doped silicon nanomembrane sensor for brain-surface temperature', // 짧은 이름
    title: 'Ultrathin Gold-Doped Silicon Nanomembrane Sensor for Real-Time Brain Surface Temperature Monitoring',
    authors: '**Doohyun J. Lee**, Kyubeen Kim, Ju Young Lee, Mingyu Sang*, Ki Jun Yu*',
    venue: 'Fall Conference of Korean Sensors Society (KSS)',
    format: 'poster',
    affil: 'yonsei',
  },
  {
    year: 2025,
    id: 'kss-2025-sweat-thermal',
    venueShort: 'KSS 2025',
    short: 'Wearable sweat sensor with a porous active thermal layer', // 짧은 이름
    title: 'Wearable Sweat Sensor with a Porous Active Thermal Layer for Enhanced Signal Repolarization and Amplification',
    authors: 'Junseok Lee, **Doohyun J. Lee**, Ki Jun Yu*, Mingyu Sang*',
    venue: 'Fall Conference of Korean Sensors Society (KSS)',
    format: 'poster',
    affil: 'yonsei',
  },
  {
    year: 2025,
    id: 'kosombe-2025-nacl',
    venueShort: 'KOSOMBE 2025',
    short: 'Temperature effects on PEDOT:PSS and graphene-oxide electrodes for NaCl sensing', // 짧은 이름
    title: 'Effect of Temperature on the Performance of PEDOT:PSS and Graphene Oxide Electrodes for a Potentiometric NaCl Concentration Sensor',
    authors: 'Junseok Lee, **Doohyun J. Lee**, Hyosang Yoon, Ki Jun Yu*, Mingyu Sang*',
    venue: 'Fall Conference of the Korean Society of Medical & Biological Engineering (KOSOMBE)',
    format: 'poster',
    affil: 'yonsei',
  },
];

/* ==========================================================================
   뉴스 — 입력 순서와 무관하게 연도·월 기준 최신순으로 자동 정렬 (같은 달은 입력 순서 유지)
   --------------------------------------------------------------------------
   tag   : 'award' | 'position' | 'publication'
   affil : 'gatech' | 'yonsei'  (AFFILIATIONS 키) — hover 시 카드 우측 상단에 학교 로고·색상 표시
   title / body : HTML 허용. 강조는 <span class="hl">…</span>
   ========================================================================== */
const NEWS = [
  {
    year: 2026, month: 'Sep', tag: 'award', icon: '🏆', affil: 'gatech',
    title: 'Selected as a <span class="hl">DoD SCALE Fellow</span>!',
    body: 'Accepted into the <a href="https://engineering.purdue.edu/SCALE" target="_blank" rel="noopener">Scalable Asymmetric Lifecycle Engagement (SCALE)</a> program, a U.S. Department of Defense (DoD) microelectronics workforce development initiative, in the Heterogeneous Integration / Advanced Packaging (HI/AP) technical area.',
  },
  {
    year: 2026, month: 'Aug', tag: 'award', icon: '🏆', affil: 'gatech',
    title: 'Recipient of the <span class="hl">Georgia Tech ECE ON Semiconductor Fellowship</span>!',
    body: 'Awarded the ON Semiconductor Fellowship from the School of Electrical and Computer Engineering at Georgia Institute of Technology.',
  },
  {
    year: 2026, month: 'Aug', tag: 'position', icon: '🎉', affil: 'gatech',
    title: 'Joined <span class="hl">Georgia Institute of Technology</span> as a PhD Student!',
    body: 'Affiliated with the <a href="https://bakirlab.gatech.edu/" target="_blank" rel="noopener">Integrated 3D Systems Group (I3DS)</a> at Georgia Tech, led by Prof. <a href="https://ece.gatech.edu/directory/muhannad-s-bakir" target="_blank" rel="noopener">Muhannad S. Bakir</a>.',
  },
  {
    year: 2026, month: 'Aug', tag: 'position', icon: '🎓', affil: 'yonsei',
    title: 'Graduated from <span class="hl">Yonsei University</span> with a Bachelor\'s Degree',
    body: 'Majored in Electrical and Electronic Engineering at Yonsei University, South Korea.<br>Worked as an Undergraduate RA at <a href="https://bioelectronics.yonsei.ac.kr/" target="_blank" rel="noopener">FBEE</a> for 4 years (Advisor: <a href="https://scholar.google.com/citations?user=HfU4zn8AAAAJ&hl=en" target="_blank" rel="noopener">Ki Jun Yu</a>).',
  },
  {
    year: 2025, month: 'Nov', tag: 'award', icon: '🏆', affil: 'yonsei',
    title: '<span class="hl">Best Poster Award</span> at the 2025 Fall Conference of KOSOMBE',
    body: 'Received the Best Poster Award at the 2025 Fall Conference of Korean Society of Medical & Biological Engineering (KOSOMBE)!',
  },
  {
    year: 2025, month: 'Nov', tag: 'publication', icon: '📢', affil: 'yonsei',
    title: 'Gave an <span class="hl">Oral Presentation</span> at MRS-K Fall Conference 2025',
    body: 'Delivered my first-ever oral presentation at the Materials Research Society of Korea (MRS-K)!',
  },
  {
    year: 2025, month: 'Oct', tag: 'publication', icon: '🎉', affil: 'yonsei',
    title: 'Published a 1st Authored <span class="hl">Review Article</span> as an Undergraduate Research Assistant!',
    body: 'Our work on materials and fabrication strategies of silicon-based flexible electronics for biomedical applications was published in the International Journal of Extreme Manufacturing.',
  },
  {
    year: 2025, month: 'Sep', tag: 'award', icon: '🏆', affil: 'yonsei',
    title: 'Received the <span class="hl">Next-Generation Engineer Scholar Award</span> by IPESK',
    body: 'Honored as one of 51 outstanding engineering students across South Korea for academic and research excellence from the Institute for Promotion of Engineering and Science of Korea (IPESK).',
  },
  {
    year: 2024, month: 'Jun', tag: 'publication', icon: '🎉', affil: 'yonsei',
    title: 'Published My First-Ever <span class="hl">Review Article</span> as an Undergraduate Research Assistant',
    body: 'Our work on neuromorphic tactile sensory systems was published in Applied Physics Reviews.',
  },
  {
    year: 2024, month: 'Jun', tag: 'publication', icon: '🎉', affil: 'yonsei',
    title: 'Published My First-Ever <span class="hl">Research Article</span> as an Undergraduate Research Assistant',
    body: 'Our work on an ultra-thin wearable e-skin for tactile sensing was published in Science Advances.',
  },
  {
    year: 2022, month: 'Jun', tag: 'position', icon: '🎉', affil: 'yonsei',
    title: 'Started My Research Career at <span class="hl">Yonsei University</span> as an Undergraduate Research Assistant',
    body: 'Joined the <a href="https://bioelectronics.yonsei.ac.kr/" target="_blank" rel="noopener">Functional Bio-Integrated Electronics and Energy Management Lab (FBEE)</a> at Yonsei University, led by Prof. <a href="https://scholar.google.com/citations?user=HfU4zn8AAAAJ&hl=en" target="_blank" rel="noopener">Ki Jun Yu</a>.',
  },
  {
    year: 2021, month: 'Mar', tag: 'position', icon: '📘', affil: 'yonsei',
    title: 'Started a Double Major in <span class="hl">Electrical and Electronic Engineering</span>',
    body: 'Added Electrical and Electronic Engineering as a double major at Yonsei University.',
  },
  {
    year: 2020, month: 'Mar', tag: 'position', icon: '🎉', affil: 'yonsei',
    title: 'Started My Undergraduate Studies at <span class="hl">Yonsei University</span>',
    body: 'Enrolled at Yonsei University, South Korea, as a Physics major.',
  },
];

const NEWS_TAGS = {
  award: 'Honors / Awards',
  position: 'Position / Education',
  publication: 'Publication / Conference',
};

/* ==========================================================================
   CV — 학력 / 연구 경력 (current: true 이면 펄스 점으로 강조)
   EDUCATION.advisor : 지도교수 (선택) — 학위 아랫줄에 표시
   EXPERIENCE.lab    : 소속 연구실 이름 (선택) — 학교 아랫줄에 표시
   ========================================================================== */
const EDUCATION = [
  {
    institution: 'Georgia Institute of Technology, USA',
    degree: 'Ph.D. Student in Electrical and Computer Engineering',
    advisor: 'Muhannad S. Bakir',
    period: 'Aug. 2026 – Present',
    logo: 'assets/img/gatech-logo.webp',
    affil: 'gatech',
    current: true,
  },
  {
    institution: 'Yonsei University, South Korea',
    degree: 'B.S. in Electrical and Electronic Engineering',
    advisor: 'Ki Jun Yu',
    period: 'Mar. 2020 – Aug. 2026',
    logo: 'assets/img/yonsei-logo.webp',
    affil: 'yonsei',
  },
];

const EXPERIENCE = [
  {
    position: 'Graduate Research Assistant',
    place: 'Georgia Institute of Technology',
    lab: 'Integrated 3D Systems Group (I3DS)',
    period: 'Sep. 2026 – Present',
    logo: 'assets/img/gatech-logo.webp',
    affil: 'gatech',
    current: true,
  },
  {
    position: 'Undergraduate Research Assistant',
    place: 'Yonsei University',
    lab: 'Functional Bio-Integrated Electronics and Energy Management Lab (FBEE)',
    period: 'Jun. 2022 – Aug. 2026',
    logo: 'assets/img/yonsei-logo.webp',
    affil: 'yonsei',
  },
];

/* ==========================================================================
   Relevant Coursework — Personal / CV 탭의 과목 카드 (과목 하나 = 카드 하나, 배열 순서대로 표시)
   title    : 과목명
   grade    : 최종 학점 (선택) — 과목명 아래에 작은 라벨로 표시
   overview : 과목에서 다룬 내용 한 문장
   items    : 세부 항목 — label(굵은 머리말) + text
   overview 와 text 안에서 **키워드** 처럼 별표 두 개로 감싸면 굵게 표시됩니다.
   ========================================================================== */
const COURSEWORK = [
  {
    title: 'Microelectronic Systems Packaging',
    grade: 'A',
    overview:
      'Die interconnect technologies, various package substrates, 2.5D/3D heterogeneous integration, electrical and thermal modeling of advanced packages.',
    items: [
      { label: 'Electrical', text: 'Impedance-matched high-speed interconnect design with S-parameter and RLGC extraction in **Ansys HFSS**.' },
      { label: 'Thermal', text: '**Thermal modeling** of an HBM stack using a thermal resistance network, with junction-temperature analysis under air and microfluidic cooling.' },
    ],
  },
  {
    title: 'Advanced Glass-Core Packaging',
    grade: 'A',
    overview:
      'Glass interposers and package substrates for 2.5D/3D heterogeneous integration, integrated passives, build-up dielectrics and metallization, thermo-mechanical reliability.',
    items: [
      { label: 'Lab', text: 'Double-sided glass panel processing for high-density **glass-core substrates**, with lab modules from semi-additive RDL to TGV drilling and die embedding.' },
      { label: 'Modeling', text: 'Signal integrity simulation in **Keysight ADS** and **Ansys HFSS** with mixed-mode S-parameter extraction, and thermal stress analysis around a glass-embedded die.' },
    ],
  },
  {
    title: 'Photonics for AI',
    grade: 'A',
    overview:
      'AI data-center network architectures, optical interconnects and DSP, photonic devices on silicon and emerging platforms, PDK-based photonic IC design.',
    items: [
      { label: 'Modeling', text: 'Waveguide mode and bend-loss analysis with FDTD and FDE solvers, and IM/DD and coherent link simulation in **Ansys Lumerical**.' },
      { label: 'Design', text: 'Development of an 8×8 thermo-optic MZI switch chip with edge-coupled fiber I/O, from **GDSFactory layout** to **KLayout DRC**.' },
    ],
  },
];
