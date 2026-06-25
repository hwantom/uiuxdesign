import React, { useState, useEffect } from 'react';
import { MapPin, Star, Palette, ArrowRight, Compass, ShieldAlert } from 'lucide-react';

interface LandingHomeProps {
  onSelectMarket: (marketId: string) => void;
  language: 'ko' | 'en' | 'zh';
  onChangeLanguage?: (lang: 'ko' | 'en' | 'zh') => void;
}

export default function LandingHome({ onSelectMarket, language, onChangeLanguage }: LandingHomeProps) {
  const [selectedTheme, setSelectedTheme] = useState<string>('전체');
  const [slideIndex, setSlideIndex] = useState(0);
  const slideImages = [
    '/assets/images/tongin-market.jpg',
    '/assets/images/광장시장.jpg',
    '/assets/images/망원시장.jpg',
    '/assets/images/남대문시장.jpg',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slideImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const themes = [
    { id: '전체', label: language === 'ko' ? '전체' : 'All' },
    { id: '먹거리', label: language === 'ko' ? '먹거리' : 'Food' },
    { id: '데이트', label: language === 'ko' ? '데이트' : 'Date' },
    { id: '장보기', label: language === 'ko' ? '장보기' : 'Shopping' },
    { id: '관광', label: language === 'ko' ? '관광' : 'Sightseeing' },
  ];

  return (
    <div className="flex-1 bg-[#F4F1ED] overflow-y-auto" id="landing-container">
      {/* Top Header/Nav */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-white/50 py-4 px-8 sticky top-0 z-10 shadow-[0_4px_24px_rgba(0,0,0,0.02)]" id="landing-header">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src="/assets/logo/로고.png" alt="만장일치 로고" className="h-8 object-contain" />
            <span className="bg-point/10 text-point text-sm font-normal px-3 py-1 rounded-full uppercase tracking-wider font-heading mt-1">
              {language === 'ko' ? '만장일치' : language === 'zh' ? '满场一致' : 'Manjangilchi'}
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm font-bold text-[#7A746E]">
            <a href="#market-list" className="hover:text-secondary transition-colors">
              {language === 'ko' ? '시장 찾기' : 'Find Market'}
            </a>
            <a href="#themes" className="hover:text-secondary transition-colors">
              {language === 'ko' ? '테마별' : 'Themes'}
            </a>
            <a href="#about" className="hover:text-secondary transition-colors">
              {language === 'ko' ? '소개' : 'About'}
            </a>
            <select
              value={language}
              onChange={(e) => onChangeLanguage?.(e.target.value as 'ko' | 'en' | 'zh')}
              className="appearance-none text-xs bg-[#E7DFD8] text-[#2A2826] px-3 py-1.5 rounded-full font-bold cursor-pointer outline-none focus:ring-1 focus:ring-secondary text-center pr-6 relative"
              style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.5rem center', backgroundSize: '0.8em' }}
            >
              <option value="ko">한국어</option>
              <option value="en">English</option>
              <option value="zh">中文</option>
            </select>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto px-6 py-10 space-y-12">
        
        {/* Hero Section */}
        <section className="rounded-3xl overflow-hidden shadow-2xl relative min-h-[480px] flex items-center" id="hero-section">
          {/* Hero Image Slideshow Background */}
          <div className="absolute inset-0">
            {slideImages.map((src, i) => (
              <img
                key={src}
                src={src}
                alt={`시장 ${i + 1}`}
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
                style={{ opacity: slideIndex === i ? 1 : 0 }}
              />
            ))}
            {/* Left-to-right dark gradient for text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent z-10"></div>
          </div>

          <div className="relative z-20 w-full p-8 md:p-12">
            <div className="max-w-xl space-y-5">
              <span className="inline-block bg-point/20 text-point-light border border-point/30 font-extrabold text-xs px-3 py-1 rounded-full uppercase tracking-widest text-white shadow-sm">
                {language === 'ko' ? '시장과 사람을 잇다' : language === 'zh' ? '连接市场与人' : 'Connecting Markets & People'}
              </span>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight drop-shadow-md">
                {language === 'ko' ? (
                  <>
                    <span className="block text-xl mb-1.5 text-gray-300 font-heading font-normal">전통시장 스마트 가이드</span>
                    <span className="text-point font-heading font-normal">만장일치</span>로 즐겁게!
                  </>
                ) : language === 'zh' ? (
                  <>
                    传统市场智能指南<br />
                    与 <span className="text-point font-heading font-normal">满场一致</span> 共享乐趣
                  </>
                ) : (
                  <>
                    Traditional Market Tour<br />
                    Made Easy with <span className="text-point font-heading font-normal">Manjangilchi</span>
                  </>
                )}
              </h1>
              <p className="text-sm text-gray-300 leading-relaxed max-w-lg drop-shadow-sm">
                {language === 'ko' ? (
                  '통인시장의 시그니처 엽전도시락부터 나만을 위한 AI 맞춤 코스 추천, 인터랙티브 동선 내비게이션까지 스마트해진 전통시장을 지금 만나보세요.'
                ) : language === 'zh' ? (
                  '从通仁市场的招牌铜钱便当到为您量身定制的AI推荐路线及互动导航，现在就来体验更加智能的传统市场吧。'
                ) : (
                  'Experience a smarter traditional market visit—from Tongin Market’s signature coin lunchbox maker to AI-curated routes and interactive shop navigation.'
                )}
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                <a
                  href="#market-list"
                  className="bg-gradient-to-r from-[#B57E42] to-[#A67C52] text-white font-extrabold text-sm px-7 py-4 rounded-2xl shadow-xl shadow-[#B57E42]/25 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#B57E42]/30 transition-all duration-300 flex items-center gap-2 group border border-white/10"
                >
                  <span>{language === 'ko' ? '시장 탐색하기' : language === 'zh' ? '探索市场' : 'Explore Markets'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </a>
                <a
                  href="#themes"
                  className="bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-sm px-5 py-3.5 rounded-xl hover:bg-white/20 transition-all shadow-lg"
                >
                  {language === 'ko' ? '테마별 코스 보기' : language === 'zh' ? '查看主题路线' : 'View Theme Courses'}
                </a>
              </div>
            </div>
          </div>

          {/* Slide dots at the bottom */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {slideImages.map((_, i) => (
              <button
                key={i}
                onClick={() => setSlideIndex(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  slideIndex === i ? 'bg-point w-8' : 'bg-white/50 w-2.5 hover:bg-white/80'
                }`}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </section>

        {/* Quick Nav Category cards */}
        <section id="quick-cards" className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#FDFBF9] border border-[#D7CEC5] rounded-2xl p-6 hover:shadow-md transition-all group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-point/10 flex items-center justify-center mb-4 text-point">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-base text-secondary mb-1">
              📍 {language === 'ko' ? '근처 시장 찾기' : 'Nearby Markets'}
            </h3>
            <p className="text-xs text-[#7A746E] leading-relaxed mb-4">
              {language === 'ko' ? '내 위치 정보를 기반으로 가장 가까운 먹거리 천국 전통시장을 연결합니다.' : 'Locate the nearest traditional market based on your location.'}
            </p>
            <span className="text-xs font-bold text-point flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              {language === 'ko' ? '탐색 시작' : 'Start Searching'} →
            </span>
          </div>

          <div className="bg-[#FDFBF9] border border-[#D7CEC5] rounded-2xl p-6 hover:shadow-md transition-all group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center mb-4 text-secondary">
              <Star className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-base text-secondary mb-1">
              🔥 {language === 'ko' ? '이번주 추천 시장' : 'Weekly Curated'}
            </h3>
            <p className="text-xs text-[#7A746E] leading-relaxed mb-4">
              {language === 'ko' ? '인기 순위가 아닌, 다양성 가중 큐레이션으로 숨은 시장의 고유 가치를 전합니다.' : 'Fairly curated highlights of hidden markets to promote balanced growth.'}
            </p>
            <span className="text-xs font-bold text-secondary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              {language === 'ko' ? '추천 목록 보기' : 'Curated List'} →
            </span>
          </div>

          <div className="bg-[#FDFBF9] border border-[#D7CEC5] rounded-2xl p-6 hover:shadow-md transition-all group cursor-pointer" id="themes">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center mb-4 text-point">
              <Palette className="w-5 h-5" />
            </div>
            <h3 className="font-extrabold text-base text-secondary mb-1">
              🎨 {language === 'ko' ? '테마별 탐방' : 'Theme Explorations'}
            </h3>
            <p className="text-xs text-[#7A746E] leading-relaxed mb-4">
              {language === 'ko' ? '엽전 탐방, 연인 데이트, 역사 속 장보기 등 취향에 꼭 맞춘 맞춤 가이드라인.' : 'Special themes like coin lunchbox hunting, sweet dates, and historic shop guides.'}
            </p>
            <span className="text-xs font-bold text-[#2A2826] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              {language === 'ko' ? '테마 둘러보기' : 'Browse Themes'} →
            </span>
          </div>
        </section>

        {/* Registered Markets List */}
        <section id="market-list" className="space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#D7CEC5] pb-4">
            <div>
              <h2 className="text-xl font-extrabold text-secondary">
                {language === 'ko' ? '등록 전통시장' : 'Registered Markets'}
              </h2>
              <p className="text-xs text-[#7A746E] mt-1">
                {language === 'ko' ? '만장일치가 인증하는 전국 스마트 가이드 시장 리스트' : 'Explore list of certified traditional markets equipped with smart guides.'}
              </p>
            </div>
            
            {/* Filter Chips */}
            <div className="flex flex-wrap gap-1.5 bg-[#E7DFD8] p-1 rounded-xl">
              {themes.map((theme) => (
                <button
                  key={theme.id}
                  onClick={() => setSelectedTheme(theme.id)}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-lg transition-all ${
                    selectedTheme === theme.id
                      ? 'bg-secondary text-white shadow-sm'
                      : 'text-[#7A746E] hover:text-[#2A2826]'
                  }`}
                >
                  {theme.label}
                </button>
              ))}
            </div>
          </div>

          {/* Markets Grid */}
          <div className="grid md:grid-cols-4 gap-6">
            {/* Tongin Market (Active) */}
            {(selectedTheme === '전체' || selectedTheme === '먹거리' || selectedTheme === '데이트' || selectedTheme === '관광') && (
              <div
                onClick={() => onSelectMarket('tongin')}
                className="bg-white rounded-xl border-2 border-secondary/30 overflow-hidden shadow-sm hover:shadow-xl hover:border-secondary transition-all cursor-pointer group transform hover:-translate-y-1"
                id="market-card-tongin"
              >
                <div className="h-44 relative overflow-hidden">
                  <img src="/assets/images/tongin-market.jpg" alt="통인시장" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
                  <div className="absolute bottom-3 left-3 text-white z-20">
                    <span className="text-[10px] bg-point text-white font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
                      {language === 'ko' ? 'MVP 개방' : 'MVP OPEN'}
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex justify-between items-center">
                    <h4 className="font-extrabold text-base text-secondary group-hover:text-point transition-colors">
                      {language === 'ko' ? '통인시장' : 'Tongin Market'}
                    </h4>
                    <span className="text-[11px] text-[#7C8A70] font-extrabold bg-[#7C8A70]/10 px-2 py-0.5 rounded">
                      {language === 'ko' ? '영업중' : 'Active'}
                    </span>
                  </div>
                  <p className="text-xs text-[#7A746E]">
                    {language === 'ko' ? '서울 종로구 · 서촌 경복궁 인근 명소' : 'Seoul, Jongno-gu · Seochon Gyeongbokgung area'}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[9.5px] border border-[#2A2826] text-[#2A2826] font-bold px-2 py-0.5 rounded-full">
                      #🪙 {language === 'ko' ? '엽전도시락' : 'Coin Box'}
                    </span>
                    <span className="text-[9.5px] border border-[#D7CEC5] text-[#7A746E] px-2 py-0.5 rounded-full">
                      #🍢 {language === 'ko' ? '기름떡볶이' : 'Fried Ricecake'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Inactive Market Placeholders to match wireframe and display v2 plans */}
            {(selectedTheme === '전체' || selectedTheme === '장보기' || selectedTheme === '관광') && (
              <div className="bg-white rounded-xl border border-[#D7CEC5] overflow-hidden opacity-60 shadow-sm relative group">
                <div className="h-44 relative overflow-hidden">
                  <img src="/assets/images/망원시장.jpg" alt="망원시장" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <span className="bg-white text-secondary text-[11px] border border-[#D7CEC5] font-bold px-3 py-1 rounded-full shadow-sm">
                      🔒 v2 {language === 'ko' ? '준비 중' : 'Coming Soon'}
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <h4 className="font-extrabold text-base text-[#7A746E]">
                    {language === 'ko' ? '망원시장' : 'Mangwon Market'}
                  </h4>
                  <p className="text-xs text-[#7A746E]">
                    {language === 'ko' ? '서울 마포구 · 힙스터와 망리단길의 정취' : 'Seoul, Mapo-gu · hipster hotspot'}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[9.5px] border border-[#D7CEC5] text-[#7A746E] px-2 py-0.5 rounded-full">
                      #🍉 {language === 'ko' ? '장보기' : 'Groceries'}
                    </span>
                    <span className="text-[9.5px] border border-[#D7CEC5] text-[#7A746E] px-2 py-0.5 rounded-full">
                      #🥤 {language === 'ko' ? '디저트' : 'Dessert'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {(selectedTheme === '전체' || selectedTheme === '먹거리' || selectedTheme === '데이트') && (
              <div className="bg-white rounded-xl border border-[#D7CEC5] overflow-hidden opacity-60 shadow-sm relative group">
                <div className="h-44 relative overflow-hidden">
                  <img src="/assets/images/광장시장.jpg" alt="광장시장" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <span className="bg-white text-secondary text-[11px] border border-[#D7CEC5] font-bold px-3 py-1 rounded-full shadow-sm">
                      🔒 v2 {language === 'ko' ? '준비 중' : 'Coming Soon'}
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <h4 className="font-extrabold text-base text-[#7A746E]">
                    {language === 'ko' ? '광장시장' : 'Gwangjang Market'}
                  </h4>
                  <p className="text-xs text-[#7A746E]">
                    {language === 'ko' ? '서울 종로구 · 한국 최초의 상설 전통시장' : 'Seoul, Jongno-gu · first permanent market'}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[9.5px] border border-[#D7CEC5] text-[#7A746E] px-2 py-0.5 rounded-full">
                      #🥩 {language === 'ko' ? '육회' : 'Beef Tartare'}
                    </span>
                    <span className="text-[9.5px] border border-[#D7CEC5] text-[#7A746E] px-2 py-0.5 rounded-full">
                      #🥞 {language === 'ko' ? '빈대떡' : 'Bindaetteok'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {(selectedTheme === '전체' || selectedTheme === '장보기' || selectedTheme === '관광') && (
              <div className="bg-white rounded-xl border border-[#D7CEC5] overflow-hidden opacity-60 shadow-sm relative group">
                <div className="h-44 relative overflow-hidden">
                  <img src="/assets/images/남대문시장.jpg" alt="남대문시장" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <span className="bg-white text-secondary text-[11px] border border-[#D7CEC5] font-bold px-3 py-1 rounded-full shadow-sm">
                      🔒 v2 {language === 'ko' ? '준비 중' : 'Coming Soon'}
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <h4 className="font-extrabold text-base text-[#7A746E]">
                    {language === 'ko' ? '남대문시장' : 'Namdaemun Market'}
                  </h4>
                  <p className="text-xs text-[#7A746E]">
                    {language === 'ko' ? '서울 중구 · 남대문 인근 만물상 잡화 전통시장' : 'Seoul, Jung-gu · traditional wholesale'}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="text-[9.5px] border border-[#D7CEC5] text-[#7A746E] px-2 py-0.5 rounded-full">
                      #🎒 {language === 'ko' ? '잡화' : 'Fancy Goods'}
                    </span>
                    <span className="text-[9.5px] border border-[#D7CEC5] text-[#7A746E] px-2 py-0.5 rounded-full">
                      #🍜 {language === 'ko' ? '칼국수골목' : 'Noodle Alley'}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Informational Section */}
        <section id="about" className="bg-[#FDFBF9] border border-[#D7CEC5] rounded-2xl p-8" >
          <div className="flex items-start gap-4">
            <ShieldAlert className="w-6 h-6 text-point flex-shrink-0 mt-0.5" />
            <div className="space-y-2">
              <h4 className="font-extrabold text-base text-secondary">
                {language === 'ko' ? '통인시장 MVP 파일럿 안내' : 'Tongin Market MVP Pilot Info'}
              </h4>
              <p className="text-xs text-[#7A746E] leading-relaxed">
                {language === 'ko' ? (
                  '만장일치 파일럿은 통인시장 단독 MVP로 기획 및 구축되었습니다. 경복궁 등 서촌 방문객이 QR 코드를 스캔하여 전통시장에 쉽게 정착하고, 엽전도시락의 한정된 예산 안에서 재미있는 식도락 경험을 설계할 수 있도록 지원합니다. AI 기반 매칭 큐레이션은 시장 상권 상인들의 상생 노출 가중치를 바탕으로 추천 품질과 균형을 이룹니다.'
                ) : (
                  'The Manjangilchi Pilot is fully configured for Tongin Market. Visitors entering via QR code scan can smoothly build custom lunchboxes, control budgets, discover hidden spots, and track walking steps directly within this unified dashboard.'
                )}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
