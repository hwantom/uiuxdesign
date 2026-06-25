import React, { useState } from 'react';
import { Landmark, Map, Sparkles, Search, Ticket, Check } from 'lucide-react';
import { Shop, shopsData } from '../data/marketData';

interface MarketHomeProps {
  onNavigate: (view: string) => void;
  onSelectShop: (shopId: string) => void;
  onStartOnboarding: () => void;
  language: 'ko' | 'en';
}

export default function MarketHome({
  onNavigate,
  onSelectShop,
  onStartOnboarding,
  language,
}: MarketHomeProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('전체');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: '전체', labelKo: '전체', labelEn: 'All' },
    { id: '간식', labelKo: '간식 🍿', labelEn: 'Snacks' },
    { id: '식당', labelKo: '식당 🍚', labelEn: 'Dining' },
    { id: '생활', labelKo: '생활 🛒', labelEn: 'Living' },
    { id: '잡화', labelKo: '잡화 🎁', labelEn: 'Goods' },
  ];

  const filteredShops = shopsData.filter((shop) => {
    const matchesCategory = selectedCategory === '전체' || shop.category === selectedCategory;
    const matchesSearch =
      shop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shop.subCategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shop.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex-1 min-h-0 flex flex-col min-w-0" id="market-home-container">
      {/* Top Header Bar */}
      <div className="h-14 flex-shrink-0 border-b border-[#D7CEC5] bg-white flex items-center justify-between px-6 shadow-sm" id="topbar">
        <div className="flex items-center gap-2 text-xs font-bold text-[#7A746E]">
          <span>{language === 'ko' ? '통인시장' : language === 'zh' ? '通仁市场' : 'Tongin Market'}</span>
          <span>/</span>
          <span className="text-secondary font-black">{language === 'ko' ? '홈' : language === 'zh' ? '首页' : 'Home'}</span>
          <span className="ml-3 bg-secondary/10 text-secondary text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
            {language === 'ko' ? '● 영업 중 ~18:00' : language === 'zh' ? '● 营业中 ~18:00' : '● Open ~18:00'}
          </span>
        </div>

        {/* Search Bar */}
        <div className="relative w-64" id="search-bar-container">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7A746E]" />
          <input
            type="text"
            placeholder={language === 'ko' ? '점포 이름, 메뉴 검색...' : language === 'zh' ? '搜索店铺名称，菜单...' : 'Search shops, menus...'}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 bg-[#E7DFD8] border border-transparent rounded-xl text-xs font-medium placeholder-[#7A746E] focus:outline-none focus:bg-white focus:border-[#B8AEA5] transition-all"
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-h-0 overflow-y-auto p-6 space-y-6" id="market-home-content">
        
        {/* Market Banner Card */}
        <section className="bg-gradient-to-br from-[#423E3B] via-[#3A3633] to-[#2A2826] text-white rounded-2xl p-8 md:p-10 relative overflow-hidden shadow-lg" id="market-banner">
          {/* Background Image */}
          <div className="absolute inset-0">
            <img src="/assets/images/tongin-market.jpg" alt="통인시장" className="w-full h-full object-cover" style={{ opacity: 0.3 }} />
            <div className="absolute inset-0 bg-gradient-to-r from-[#2A2826]/80 via-[#2A2826]/50 to-transparent"></div>
          </div>
          
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-1.5 text-xs text-accent font-extrabold tracking-widest uppercase">
              <Landmark className="w-3.5 h-3.5" />
              <span>{language === 'ko' ? '서울 3대 전통시장' : 'Top 3 Traditional Market in Seoul'}</span>
            </div>
            <h2 className="text-3xl font-black tracking-tight" style={{ color: '#FFFFFF' }}>
              {language === 'ko' ? '엽전도시락과 정이 넘치는 통인시장' : 'Tongin Market: Home of Coin Lunchboxes'}
            </h2>
            <p className="text-sm leading-relaxed font-medium max-w-2xl" style={{ color: 'rgba(255,255,255,0.75)' }}>
              {language === 'ko'
                ? '경복궁 서쪽 서촌 골목길에서 80년 넘는 역사를 지켜온 전통 가득 명소. 엽전을 사서 직접 시장을 누비며 취향대로 채우는 엽전도시락 카페가 가장 사랑받는 대표 콘텐츠입니다.'
                : 'Over 80 years of history in Seochon. Purchase Brass Coins (Yeopjeon) to buy local delicacies in custom portions from designated shops.'}
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => onNavigate('map')}
                className="bg-white/15 backdrop-blur-sm border border-white/30 text-white font-bold text-xs py-2.5 px-5 rounded-xl hover:bg-white/25 transition-all flex items-center gap-1.5"
              >
                <Map className="w-4 h-4" />
                <span>{language === 'ko' ? '지도 보기' : language === 'zh' ? '查看地图' : 'View Map'}</span>
              </button>
              <button
                onClick={onStartOnboarding}
                className="bg-gradient-to-r from-[#B57E42] to-[#A67C52] text-white font-bold text-xs py-2.5 px-5 rounded-xl hover:from-[#A67C52] hover:to-[#B57E42] transition-all flex items-center gap-1.5 shadow-lg shadow-[#B57E42]/30"
              >
                <Sparkles className="w-4 h-4" />
                <span>{language === 'ko' ? 'AI 추천받기' : language === 'zh' ? '获取AI推荐' : 'AI Recommend'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Lunchbox Event Banner */}
        <section className="bg-gradient-to-br from-white/90 to-white/50 backdrop-blur-xl border border-white/60 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)]" id="lunchbox-banner">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-point-strong text-white flex items-center justify-center text-xl shadow-md flex-shrink-0 animate-bounce">
              🪙
            </div>
            <div>
              <h3 className="font-extrabold text-base text-point-strong tracking-tight">
                {language === 'ko' ? '나만의 엽전도시락 만들기' : 'Make My Own Brass Coin Lunchbox'}
              </h3>
              <p className="text-xs text-[#7A746E] leading-relaxed mt-0.5 font-medium">
                {language === 'ko'
                  ? '내 예산을 설정하고, 엽전 쓸 수 있는 지정 점포들을 둘러보며 도시락통에 차곡차곡 담아 동선 코스까지 한방에 완성하세요!'
                  : 'Set your coin budget, buy signature street foods and check curated walking paths.'}
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('lunchbox')}
            className="flex-shrink-0 bg-gradient-to-r from-[#B57E42] to-[#A67C52] text-white hover:from-[#A67C52] hover:to-[#B57E42] text-xs font-black py-3 px-6 rounded-2xl flex items-center justify-center gap-1.5 shadow-xl shadow-[#B57E42]/20 hover:-translate-y-0.5 transition-all duration-300 transform active:scale-95"
            style={{ whiteSpace: 'nowrap', minWidth: 'fit-content' }}
          >
            <Ticket className="w-4 h-4 text-accent" />
            <span>{language === 'ko' ? '도시락 시작하기' : language === 'zh' ? '开始制作便当' : 'Start Lunchbox'}</span>
          </button>
        </section>

        {/* Category List Filters */}
        <section className="space-y-4" id="shops-list-section">
          <div className="flex justify-between items-center border-b border-[#D7CEC5] pb-3">
            <div className="flex gap-2.5 overflow-x-auto pb-1 max-w-full">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`text-xs font-extrabold px-4 py-2 rounded-full border transition-all flex-shrink-0 ${
                    selectedCategory === cat.id
                      ? 'bg-[#423E3B] text-white border-[#423E3B] shadow-md'
                      : 'bg-white text-[#7A746E] border-[#D7CEC5] hover:text-[#2A2826] hover:border-[#2A2826]'
                  }`}
                >
                  {language === 'ko' ? cat.labelKo : cat.labelEn}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-bold text-[#7A746E] flex-shrink-0 ml-4 hidden sm:inline">
              {language === 'ko' ? `점포 ${filteredShops.length}곳 검색됨` : `${filteredShops.length} shops found`}
            </span>
          </div>

          {/* Shops Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="shops-grid">
            {filteredShops.length > 0 ? (
              filteredShops.map((shop) => (
                <div
                  key={shop.id}
                  onClick={() => onSelectShop(shop.id)}
                  className="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/60 overflow-hidden shadow-sm hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#B57E42]/10 hover:border-white/80 transition-all duration-300 cursor-pointer group flex flex-col h-full"
                  id={`shop-card-${shop.id}`}
                >
                  {/* Shop Image Placeholder */}
                  <div className="h-28 bg-[#E7DFD8] relative overflow-hidden flex items-center justify-center group-hover:bg-[#DDD5CC] transition-colors">
                    {/* Wireframe crosses inside */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-15">
                      <div className="absolute w-full h-[1px] bg-black rotate-12"></div>
                      <div className="absolute w-full h-[1px] bg-black -rotate-12"></div>
                    </div>
                    {/* Icons representing food type */}
                    <div className="flex flex-col items-center justify-center p-3 text-center text-secondary/40">
                      <span className="text-2xl filter saturate-50 group-hover:scale-110 transition-transform">
                        {shop.category === '간식' ? '🍿' : shop.category === '식당' ? '🍚' : shop.category === '생활' ? '🛒' : '🎁'}
                      </span>
                    </div>
                    {/* Floating top tags */}
                    <div className="absolute top-2.5 right-2.5 flex flex-wrap gap-1">
                      {shop.paymentMethods.includes('엽전') && (
                        <span className="text-[9px] bg-point text-white font-extrabold px-1.5 py-0.5 rounded-md shadow-sm uppercase tracking-wide">
                          🪙 {language === 'ko' ? '엽전' : 'Coin'}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Shop Details */}
                  <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <h4 className="font-extrabold text-sm text-secondary group-hover:text-point transition-colors">
                        {shop.name}
                      </h4>
                      <p className="text-[11px] text-[#7A746E] mt-0.5">
                        {shop.category} · {shop.subCategory}
                      </p>
                      <p className="text-[10.5px] text-[#7A746E] line-clamp-1 mt-1">
                        {shop.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#E7DFD8] flex items-center justify-between gap-1">
                      <span className="text-[11px] text-[#2A2826] font-bold">
                        {shop.priceInfo}
                      </span>
                      {shop.isOpen ? (
                        <span className="text-[9px] font-black text-secondary bg-secondary/10 px-1.5 py-0.5 rounded uppercase tracking-wide flex-shrink-0">
                          {language === 'ko' ? '영업중' : 'Open'}
                        </span>
                      ) : (
                        <span className="text-[9px] font-black text-[#7A746E] bg-[#E7DFD8] px-1.5 py-0.5 rounded uppercase tracking-wide flex-shrink-0">
                          {language === 'ko' ? '닫힘' : 'Closed'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-12 text-center text-[#7A746E] border-2 border-dashed border-[#D7CEC5] rounded-2xl">
                <Search className="w-8 h-8 mx-auto mb-2 text-[#D7CEC5]" />
                <p className="text-xs font-bold">
                  {language === 'ko' ? '검색 필터에 일치하는 상점이 없습니다.' : 'No shops match your criteria.'}
                </p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
