const projectData = [
  {
    id: 4,
    slug: "hancolog",
    title: "한코로그",
    category: "PERSONAL",

    period: {
      start: "2026-06-26",
      end: "2026-07-19",
    },

    featured: true,

    role: [],

    stack: ["HTML5", "CSS3", "JavaScript", "jQuery", "Photoshop", "Figma",],

    summary: "뜨개 기록&커뮤니티 웹사이트",

    overview:
      "뜨개 활동과 작업 과정을 기록하고 사람들과 소통할 수 있는 커뮤니티 웹사이트입니다. 상품 판매보다는 기록과 정보 공유, 모임을 중심으로 구성했으며, 뜨개를 하면서 실제로 필요하다고 느낀 기능들을 직접 담았습니다.",

    keyPoints: [
      "뜨개 기록: 진행 중인 작업의 상황을 관리하고, 일기와 사진으로 작업 과정을 기록",
      "실용 도구: 필요한 실의 양을 계산하는 실 계산기와, 사고 싶은 재료의 링크를 저장하는 위시리스트 기능 구현",
      "커뮤니티: 정보 공유와 모임을 위한 커뮤니티 페이지 구성",
      "PC와 모바일 환경에 맞춰 콘텐츠 배치와 탐색 방식을 다르게 구성",
      "로컬 스토리지를 활용해 사용자의 기록이 저장·유지되도록 구현",
    ],

    retrospective: "실제로 만들고 운영해보고 싶은 사이트를 직접 제작해본 뜻깊은 프로젝트였습니다. 뜨개를 하면서 불편했던 점과 필요했던 기능을 직접 구현하고, 만든 기능을 스스로 사용해볼 수 있어서 즐거웠습니다. 다만 로컬 스토리지에 의존한 구조라 실제 서비스로 운영하기에는 부족함이 있어, 이후에는 서버와 데이터베이스를 연동하는 방식까지 배워 보완해보고 싶습니다.",

    links: {
      website: "https://genie1006.github.io/hancolog/",
      presentation: "https://www.figma.com/deck/sgeKyR6a5C4fGG1lo1HE7k",
      design: "https://www.figma.com/design/axzEKRS9mfVSKoo034SxEB/%ED%95%9C%EC%BD%94%EB%A1%9C%EA%B7%B8?node-id=520-85&t=33RqjadmdnZR9IZz-1",
      github: "https://github.com/genie1006/hancolog.git",
    },

    image: "/img/hancolog.jpg",
  },
  
  {
    id: 3,
    slug: "chateau-de-monaco",
    title: "chateau de monaco",
    category: "TEAM",
    featured: true,

    period: {
      start: "2026-07-22",
      end: "2026-08-13",
    },

    role: [
      "팀장",
      "전체 페이지 기획",
      "공통 부분 디자인 및 CSS 파일 제작",
      "메인 페이지 - 'delay' 섹션 디자인 및 코딩",
      "서브 페이지 - 부대시설, 예약 페이지 디자인 및 코딩",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "jQuery", "Photoshop", "Figma", "React", "Git", "GitHub", "Vite",],

    summary: "럭셔리 호텔 웹사이트",

    overview:
      "모나코의 고급스러운 호텔과 아트 뮤지엄의 분위기를 담아낸 웹사이트입니다. 영상과 이미지, 다양한 인터랙션을 활용해 공간의 분위기를 전달하는 데 중점을 두었습니다.",

    keyPoints: [
      "메인 페이지: 스크롤에 따라 hero 영상과 콘텐츠가 자연스럽게 이어지도록 구성",
      "부대시설 페이지: 엘리베이터 이미지를 활용해, 호텔의 여러 시설로 직접 이동하는 듯한 경험 제공",
      "예약 페이지: 고객별 맞춤 예약이 가능하도록 화면 구성",
      "모든 영상, 사진 자료 AI를 활용하여 제작",
    ],

    retrospective:
      "두 번째 팀 프로젝트로, 팀장을 맡아 전체 일정 관리와 프로젝트 전반의 진행을 담당했습니다. 지난 팀 프로젝트의 경험을 바탕으로, 이번에는 작업 시작 전에 공통 CSS 파일을 더 세세하게 만들어 공유했습니다. 또 통합 단계만이 아니라 작업 중간에도 각자의 진행 상황을 자주, 세세하게 공유하고 팀원들의 페이지를 함께 점검했습니다. 그 결과 각자 디자인한 페이지였음에도 전체적인 통일감을 유지할 수 있었습니다.",

    links: {
      website: "https://genie1006.github.io/Chateau-de-Monaco/",
      presentation: "/img/presentation/château_de_monaco.pdf",
      design: "https://www.figma.com/design/9AwpU5t6lmJYsOrvWcy8Sa/Ch%C3%A2teau-de-Monaco?node-id=0-1&t=vlHHgXwiWfXBMNVj-1",
      github: "https://github.com/genie1006/Chateau-de-Monaco.git",
    },

    image: "/img/chateau.png",
  },

  {
    id: 2,
    slug: "loop",
    title: "loop",
    category: "TEAM",
    featured: true,

    period: {
      start: "2026-05-26",
      end: "2026-06-23",
    },

    role: [
      "일정관리",
      "전체 페이지 기획",
      "header·footer·indicater 공통 부분 CSS 파일 제작",
      "메인 페이지 - 'chart' 섹션 디자인 및 코딩",
      "서브 페이지 - loop시그널·어워드 페이지 디자인 및 코딩",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "jQuery", "Photoshop",],

    summary: "온라인 음악 사이트",
    overview:
      "음악을 반복해서 듣는 경험에서 착안한 브랜드 웹사이트입니다. LOOP의 무한 반복이라는 의미를 시각적으로 표현하고, 브랜드의 개성을 전달하는 데 중점을 두었습니다.",
    keyPoints: [
      "음악과 영상을 활용해 생동감 있고 인터랙티브한 브랜드 감성 표현",
      "JavaScript와 jQuery를 활용한 다양한 인터랙션 구현 - 슬라이더, 스크롤 효과 등",
      "팀원과 구역을 나누어 디자인·구현을 진행하되, 전체 페이지의 통일감을 유지하도록 조율",
    ],
    retrospective: "첫 팀 프로젝트에서 서브페이지까지 연결한 구조를 직접 만들어본 점이 가장 큰 성과였습니다. 다만 각자 구역을 나눠 작업하다 보니, 합치는 단계에서 폰트 크기와 여백, 버튼 스타일이 페이지마다 달라 수정이 많이 필요했습니다. 이 경험으로 공통 스타일 기준을 먼저 정리해두는 것이 협업의 속도와 완성도를 좌우한다는 것을 알게 되었습니다. 다음 프로젝트에서는 작업 전에 공통 규칙과 CSS를 더 세세하게 지정할 계획입니다.",

    links: {
      website: "https://genie1006.github.io/loop/",
      presentation: "/img/presentation/loop.pdf",
      design: "",
      github: "https://github.com/genie1006/loop.git",
    },

    image: "/img/loop.png",
  },

  {
    id: 1,
    slug: "badasum",
    title: "바다'숨 연구실",
    category: "PERSONAL",
    // 추천순 정렬
    featured: false,

    // 작업 기간
    period: {
      start: "2026-04-10",
      end: "2026-05-19",
    },

    // 담당 역할
    role: [],

    stack: ["HTML5", "CSS3", "JavaScript", "jQuery", "Photoshop",],

    // 프로젝트 한 줄 소개
    summary: "프리다이빙·스쿠버다이빙 교육과 투어를 운영하는 업체의 웹사이트",

    // 프로젝트 설명
    overview:
      "'바다'숨 연구소'라는 가상의 브랜드를 직접 기획하고, 그에 맞는 로고와 페이지 디자인부터 웹 구현까지 진행한 첫 프로젝트입니다.",

    // 주요 구현 내용
    keyPoints: [
      "브랜드 키워드 맞춘 로고 및 페이지 디자인 : 다이나믹 스포츠, 힐링, 신뢰성, 친근감",
      "HTML5, CSS3, JavaScript, jQuery를 이용한 웹페이지 구현",
      "섹션마다 높이를 100vh(1080px 기준)로 설정해 한 화면에 하나의 콘텐츠만 보이도록 구성, 사용자의 집중도 향상",
    ],

    // 프로젝트를 통해 배운 점
    retrospective: "브랜드 컨셉을 정하고 그에 맞춰 로고와 페이지를 디자인하는 과정을 처음 경험했습니다. 직접 디자인한 화면이 그대로 웹에 구현되는 것을 보며 웹 퍼블리싱의 매력을 느꼈습니다. 다만 기존의 유사 업체와 뚜렷한 차별점을 만들지 못한 점이 아쉬웠고, 다음 프로젝트에서는 기획 단계에서 경쟁 업체 분석을 먼저 해보려 합니다.",

    // 관련 링크
    links: {
      website: "https://genie1006.github.io/badasumLab/",
      presentation: "/img/presentation/badasum.pdf",
      design: "/img/design/badasum.png",
      github: "https://github.com/genie1006/badasumLab.git",
    },

    image: "/img/badasum.jpg",
  },
];

export default projectData;