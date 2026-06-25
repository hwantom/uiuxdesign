export interface Shop {
  id: string;
  name: string;
  category: '간식' | '식당' | '생활' | '잡화';
  subCategory: string;
  priceInfo: string;
  menus: { name: string; price: number; coins?: number }[];
  isOpen: boolean;
  paymentMethods: ('엽전' | '카드')[];
  coinPrice?: number; // 대표 엽전 수량 (도시락 담기용)
  x: number; // 지도 상의 X 백분율 (0-100)
  y: number; // 지도 상의 Y 백분율 (0-100)
  image: string; // 이미지 키워드 또는 Placeholder용
  description: string;
  workingHours: { weekdays: string; weekends: string };
}

export interface Course {
  id: string;
  name: string;
  duration: string;
  spotsCount: number;
  hasCoin: boolean;
  description: string;
  shopIds: string[];
}

export const shopsData: Shop[] = [
  {
    id: 'jamidang',
    name: '자미당',
    category: '간식',
    subCategory: '꽈배기/찹쌀도너츠',
    priceInfo: '꽈배기 3개 2,500원',
    menus: [
      { name: '찹쌀꽈배기 (3개)', price: 2500, coins: 5 },
      { name: '찹쌀도너츠 (3개)', price: 3000, coins: 6 },
      { name: '팥도너츠 (1개)', price: 1500, coins: 3 },
      { name: '치즈핫도그 (1개)', price: 2500, coins: 5 }
    ],
    isOpen: true,
    paymentMethods: ['엽전', '카드'],
    coinPrice: 5,
    x: 45,
    y: 35,
    image: 'doughnut',
    description: '겉바속촉 찹쌀로 반죽하여 고소하고 달콤한 원조 꽈배기 전문점입니다.',
    workingHours: { weekdays: '11:30–19:00', weekends: '11:00–19:00' }
  },
  {
    id: 'oil-tteokbokki',
    name: '원조할머니 기름떡볶이',
    category: '간식',
    subCategory: '기름떡볶이',
    priceInfo: '기름떡볶이 4,000원',
    isOpen: true,
    paymentMethods: ['엽전', '카드'],
    coinPrice: 8,
    menus: [
      { name: '원조 기름떡볶이', price: 4000, coins: 8 },
      { name: '간장 기름떡볶이', price: 4000, coins: 8 },
      { name: '녹두전', price: 5000, coins: 10 }
    ],
    x: 35,
    y: 45,
    image: 'tteokbokki',
    description: '통인시장의 가장 유명한 명물! 기름과 고춧가루 양념으로 볶아내어 중독성 강한 떡볶이입니다.',
    workingHours: { weekdays: '09:00–18:00', weekends: '09:00–19:00' }
  },
  {
    id: 'hyojadong-skewers',
    name: '효자동닭꼬치',
    category: '간식',
    subCategory: '닭꼬치',
    priceInfo: '와인치즈닭꼬치 5,000원',
    isOpen: true,
    paymentMethods: ['엽전', '카드'],
    coinPrice: 10,
    menus: [
      { name: '와인치즈 닭꼬치', price: 5000, coins: 10 },
      { name: '소금구이 닭꼬치', price: 4500, coins: 9 },
      { name: '깻잎쌈 닭꼬치', price: 5000, coins: 10 }
    ],
    x: 55,
    y: 50,
    image: 'skewer',
    description: '어마어마한 크기와 특제 소스로 유명한 닭꼬치 맛집. 치즈 토핑이 가득 올라가 아이들에게도 인기 만점!',
    workingHours: { weekdays: '10:00–18:30', weekends: '10:00–19:00' }
  },
  {
    id: 'samhwa-dining',
    name: '삼화식당',
    category: '식당',
    subCategory: '보리밥/백반',
    priceInfo: '보리밥 뷔페 8,000원',
    isOpen: true,
    paymentMethods: ['카드'],
    menus: [
      { name: '가정식 보리밥 뷔페', price: 8000 },
      { name: '제육볶음 정식', price: 10000 },
      { name: '순두부찌개', price: 7000 }
    ],
    x: 65,
    y: 30,
    image: 'rice',
    description: '신선한 나물과 고소한 참기름을 듬뿍 넣어 비벼 먹는 보리밥 뷔페와 따뜻한 가정식 백반을 제공합니다.',
    workingHours: { weekdays: '11:00–19:00', weekends: '11:00–18:00' }
  },
  {
    id: 'buyeo-ricecake',
    name: '부여떡방앗간',
    category: '간식',
    subCategory: '전통 떡',
    priceInfo: '가래떡 2,000원',
    isOpen: true,
    paymentMethods: ['엽전', '카드'],
    coinPrice: 4,
    menus: [
      { name: '말랑 가래떡 (한 팩)', price: 2000, coins: 4 },
      { name: '손송편 (한 팩)', price: 3000, coins: 6 },
      { name: '꿀떡', price: 3000, coins: 6 }
    ],
    x: 40,
    y: 60,
    image: 'ricecake',
    description: '30년 전통의 방앗간에서 매일 아침 직접 뽑아낸 쫄깃하고 담백한 한국 전통 떡을 맛보세요.',
    workingHours: { weekdays: '08:00–18:00', weekends: '08:00–18:00' }
  },
  {
    id: 'gomson-cafe',
    name: '곰손카페',
    category: '간식',
    subCategory: '카페/디저트',
    priceInfo: '아메리카노 3,000원',
    isOpen: true,
    paymentMethods: ['카드'],
    menus: [
      { name: '아메리카노', price: 3000 },
      { name: '카페라떼', price: 3800 },
      { name: '바삭 크로플', price: 4500 }
    ],
    x: 50,
    y: 25,
    image: 'cafe',
    description: '시장 골목 속 아늑한 쉼터. 귀여운 인테리어와 스페셜티 원두를 사용해 내린 깔끔한 커피를 즐길 수 있습니다.',
    workingHours: { weekdays: '10:00–20:00', weekends: '10:00–20:00' }
  },
  {
    id: 'intako',
    name: '인타코',
    category: '간식',
    subCategory: '타코야끼',
    priceInfo: '타코야끼 6알 4,000원',
    isOpen: true,
    paymentMethods: ['엽전', '카드'],
    coinPrice: 8,
    menus: [
      { name: '오리지널 타코야끼 (6알)', price: 4000, coins: 8 },
      { name: '치즈 갈릭 타코야끼 (6알)', price: 4500, coins: 9 },
      { name: '매콤 불닭 타코야끼 (6알)', price: 4500, coins: 9 }
    ],
    x: 60,
    y: 65,
    image: 'takoyaki',
    description: '문어가 통째로 들어간 큼직한 수제 타코야끼 전문점. 즉석에서 구워내어 따뜻하고 바삭합니다.',
    workingHours: { weekdays: '12:00–19:30', weekends: '11:00–20:00' }
  },
  {
    id: 'cocoro-recipe',
    name: '코코로레시피',
    category: '간식',
    subCategory: '미니전/부침개',
    priceInfo: '미니전 3,000원',
    isOpen: true,
    paymentMethods: ['엽전', '카드'],
    coinPrice: 6,
    menus: [
      { name: '야채 미니전 (2장)', price: 3000, coins: 6 },
      { name: '김치전', price: 4000, coins: 8 },
      { name: '수제 동그랑땡', price: 3500, coins: 7 }
    ],
    x: 30,
    y: 55,
    image: 'jeon',
    description: '고소한 전 굽는 냄새가 발길을 잡는 곳. 한입 크기로 즐길 수 있는 미니전이 엽전도시락의 단골 메뉴입니다.',
    workingHours: { weekdays: '10:00–18:00', weekends: '10:00–19:00' }
  },
  {
    id: 'bulranjib',
    name: '불란집',
    category: '간식',
    subCategory: '분식/떡볶이/튀김',
    priceInfo: '떡볶이 4,000원',
    isOpen: true,
    paymentMethods: ['엽전', '카드'],
    coinPrice: 8,
    menus: [
      { name: '매콤 떡볶이', price: 4000, coins: 8 },
      { name: '모둠 수제 튀김', price: 4500, coins: 9 },
      { name: '찹쌀 순대', price: 4000, coins: 8 }
    ],
    x: 70,
    y: 40,
    image: 'snack_red',
    description: '빨갛고 진한 소스의 매콤한 밀떡볶이와 주문 즉시 한번 더 튀겨 바삭한 튀김이 매력적인 분식집입니다.',
    workingHours: { weekdays: '11:00–19:00', weekends: '11:00–19:00' }
  },
  {
    id: 'seolya-mandu',
    name: '설야만두',
    category: '식당',
    subCategory: '만두/만두국',
    priceInfo: '고기만두 5,000원',
    isOpen: true,
    paymentMethods: ['엽전', '카드'],
    coinPrice: 10,
    menus: [
      { name: '손맛 고기만두 (5개)', price: 5000, coins: 10 },
      { name: '손맛 김치만두 (5개)', price: 5000, coins: 10 },
      { name: '만두국', price: 8000, coins: 16 }
    ],
    x: 25,
    y: 40,
    image: 'mandu',
    description: '만두피부터 소까지 직접 빚는 손만두 명가. 담백한 고기만두와 매콤개운한 김치만두가 일품입니다.',
    workingHours: { weekdays: '09:30–18:00', weekends: '09:30–18:00' }
  },
  {
    id: 'meat-dept',
    name: '고기백화점',
    category: '생활',
    subCategory: '정육/고기류',
    priceInfo: '삼겹살 10,000원',
    isOpen: true,
    paymentMethods: ['카드'],
    menus: [
      { name: '국내산 삼겹살 (600g)', price: 15000 },
      { name: '한우 등심 (200g)', price: 24000 },
      { name: '수제 양념갈비', price: 12000 }
    ],
    x: 75,
    y: 60,
    image: 'meat',
    description: '최고 등급의 육류만을 엄선하여 합리적인 가격에 제공하는 통인시장 정육점입니다.',
    workingHours: { weekdays: '08:30–19:30', weekends: '08:30–19:00' }
  },
  {
    id: 'tongin-fancy',
    name: '통인 잡화점',
    category: '잡화',
    subCategory: '전통소품/잡화',
    priceInfo: '전통 부채 5,000원',
    isOpen: true,
    paymentMethods: ['카드'],
    menus: [
      { name: '전통 매듭 부채', price: 5000 },
      { name: '한글 손수건', price: 3000 },
      { name: '엽전 키링', price: 4000 }
    ],
    x: 80,
    y: 45,
    image: 'goods',
    description: '외국인 관광객과 방문객들을 위한 아기자기한 한옥 마을 감성의 소품 및 기념품을 판매합니다.',
    workingHours: { weekdays: '10:00–18:00', weekends: '10:00–19:00' }
  }
];

export const coursesData: Course[] = [
  {
    id: 'snack-round',
    name: '친구랑 간식 한 바퀴',
    duration: '약 40분',
    spotsCount: 4,
    hasCoin: true,
    description: '출출한 오후, 친구와 소소하게 시장 시그니처 디저트들을 부담없이 순서대로 정복해보는 간식 탐방 코스',
    shopIds: ['jamidang', 'gomson-cafe', 'buyeo-ricecake', 'intako']
  },
  {
    id: 'lunchbox-best',
    name: '엽전도시락 시그니처 코스',
    duration: '약 50분',
    spotsCount: 3,
    hasCoin: true,
    description: '통인시장에 왔다면 반드시 먹어봐야 할 대표 엽전 메뉴들만 엄선하여 도시락통을 가득 채우는 코스',
    shopIds: ['oil-tteokbokki', 'cocoro-recipe', 'hyojadong-skewers']
  },
  {
    id: 'full-experience',
    name: '시장 한바퀴 완전 정복',
    duration: '약 60분',
    spotsCount: 5,
    hasCoin: true,
    description: '든든한 만두부터 달콤한 꽈배기, 커피 후식까지 이어지는 만장일치 추천 통인시장 완벽 풀코스',
    shopIds: ['seolya-mandu', 'oil-tteokbokki', 'jamidang', 'gomson-cafe', 'intako']
  }
];

export interface OnboardingAnswer {
  purpose: string;
  withWho: string;
  interest: string;
  preference: string;
}

export const onboardingQuestions = [
  {
    id: 'purpose',
    title: '무엇을 하러 오셨나요?',
    subtitle: '방문 목적을 골라주세요',
    stepLabel: '1 / 4 · 목적',
    options: [
      { id: 'eat', label: '🍢 먹거리', description: '맛있는 음식 채우기' },
      { id: 'look', label: '👀 구경', description: '시장 풍경 둘러보기' },
      { id: 'experience', label: '🎁 체험·선물', description: '기념품 및 전통 체험' },
      { id: 'any', label: '🤖 그냥 추천받기', description: '알아서 잘 딱 어울리게' }
    ]
  },
  {
    id: 'withWho',
    title: '누구와 함께 오셨나요?',
    subtitle: '동행자에 맞는 맞춤 코스를 찾아드려요',
    stepLabel: '2 / 4 · 동행',
    options: [
      { id: 'alone', label: '👤 혼자', description: '여유롭게 나만의 속도로' },
      { id: 'friend', label: '👥 친구', description: '왁자지껄 신나는 푸드 파이터' },
      { id: 'couple', label: '❤️ 연인', description: '낭만적인 경복궁 데이트' },
      { id: 'family', label: '👨‍👩‍👧 가족', description: '남녀노소 모두 편안한 동선' }
    ]
  },
  {
    id: 'interest',
    title: '어떤 것에 가장 관심이 가나요?',
    subtitle: '선호하는 카테고리를 알려주세요',
    stepLabel: '3 / 4 · 관심사',
    options: [
      { id: 'meal', label: '🍚 든든한 식사', description: '한 끼를 먹어도 제대로 백반' },
      { id: 'snack', label: '🍿 간식 부시기', description: '조금씩 자주 여러가지 먹기' },
      { id: 'traditional', label: '🏺 한국 전통 문화', description: '전통 떡과 정취 가득한 곳' },
      { id: 'sightseeing', label: '📸 활기찬 풍경', description: '사람 냄새 나는 시장 탐방' }
    ]
  },
  {
    id: 'preference',
    title: '마지막으로 어떤 동선을 원하시나요?',
    subtitle: '길치도 걱정 없는 길찾기 설정',
    stepLabel: '4 / 4 · 선호도',
    options: [
      { id: 'hot', label: '🔥 핫플레이스 위주', description: 'SNS 인증샷 필수 명소들' },
      { id: 'first', label: '🔰 처음 방문', description: '가장 무난한 필수 입문 골목' },
      { id: 'hidden', label: '💎 숨은 맛집 발굴', description: '로컬 상인들이 인정하는 숨겨진 명가' },
      { id: 'fast', label: '⚡ 최단거리/빠른동선', description: '쓸데없는 걸음은 최소화로' }
    ]
  }
];
