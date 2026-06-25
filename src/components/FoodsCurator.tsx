import React, { useState } from 'react';
import { ChefHat, ShoppingBag, Eye, Heart, ArrowRight } from 'lucide-react';

interface FoodsCuratorProps {
  onSelectShop: (shopId: string) => void;
  language: 'ko' | 'en';
}

export default function FoodsCurator({ onSelectShop, language }: FoodsCuratorProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'coin' | 'spicy'>('all');

  const foodList = [
    {
      id: 'oil-tteok',
      nameKo: '원조 기름떡볶이',
      nameEn: 'Original Oil Tteokbokki',
      price: '4,000원',
      coins: 8,
      descKo: '가장 명물! 국물 없이 양념과 기름에 고소하게 볶아내 중독적인 맛.',
      descEn: 'Traditional pan-fried spicy rice cake, incredibly savory without broth.',
      spicyKo: '🌶️🌶️ 보통 맵기',
      spicyEn: '🌶️🌶️ Moderate',
      tagsKo: ['#원조', '#필수시식', '#매콤달콤'],
      tagsEn: ['#Signature', '#MustTry', '#Spicy'],
      shopId: 'oil-tteokbokki',
      shopNameKo: '원조할머니 기름떡볶이',
      shopNameEn: 'Grandma Oil Tteokbokki',
      imageEmoji: '🍢',
    },
    {
      id: 'kkwabaegi',
      nameKo: '찹쌀꽈배기 (3개)',
      nameEn: 'Twisted Doughnuts (3pcs)',
      price: '2,500원',
      coins: 5,
      descKo: '당일 반죽하여 갓 튀겨낸 쫄깃하고 폭신한 전통 설탕 꽈배기.',
      descEn: 'Freshly fried sweet chewy rice twisted doughnuts sprinkled with sugar.',
      spicyKo: '🥜 견과류 가능성',
      spicyEn: '🥜 Contains traces of nuts',
      tagsKo: ['#달콤고소', '#아이간식', '#인기디저트'],
      tagsEn: ['#Sweet', '#Popular', '#Chewy'],
      shopId: 'jamidang',
      shopNameKo: '자미당',
      shopNameEn: 'Jamidang',
      imageEmoji: '🥨',
    },
    {
      id: 'cheese-skewer',
      nameKo: '와인치즈 닭꼬치',
      nameEn: 'Wine Cheese Chicken Skewer',
      price: '5,000원',
      coins: 10,
      descKo: '압도적인 크기의 닭꼬치 위에 부드러운 와인 치즈 소스가 듬뿍!',
      descEn: 'Huge premium chicken skewer drizzled with rich savory wine-cheese sauce.',
      spicyKo: '🍗 든든함',
      spicyEn: '🍗 Heavy Snack',
      tagsKo: ['#치즈폭탄', '#맥주안주', '#외국인원픽'],
      tagsEn: ['#CheeseBomb', '#Savory', '#ForeignFavorite'],
      shopId: 'hyojadong-skewers',
      shopNameKo: '효자동닭꼬치',
      shopNameEn: 'Hyojadong Skewers',
      imageEmoji: '🍗',
    },
    {
      id: 'mini-jeon',
      nameKo: '야채 미니전 (2장)',
      nameEn: 'Mini Vegetable Jeon (2pcs)',
      price: '3,000원',
      coins: 6,
      descKo: '지글지글 즉석에서 바삭하게 부쳐내 한입 크기로 즐기는 야채 전.',
      descEn: 'Crispy pan-fried mini vegetable pancakes, perfectly sized for a lunchbox.',
      spicyKo: '🥦 채소 풍성',
      spicyEn: '🥦 Veggie Rich',
      tagsKo: ['#고소바삭', '#부침개', '#도시락반찬'],
      tagsEn: ['#Crispy', '#Pancake', '#LunchboxClassic'],
      shopId: 'cocoro-recipe',
      shopNameKo: '코코로레시피',
      shopNameEn: 'Cocoro Recipe',
      imageEmoji: '🥞',
    },
    {
      id: 'handmade-mandu',
      nameKo: '손맛 고기만두 (5개)',
      nameEn: 'Handmade Pork Dumplings (5pcs)',
      price: '5,000원',
      coins: 10,
      descKo: '얇은 만두피 속 담백하고 고소한 육즙 가득한 수제 찜만두.',
      descEn: 'Fresh handmade steamed dumplings filled with juicy pork and chives.',
      spicyKo: '🥟 육즙 가득',
      spicyEn: '🥟 Juicy',
      tagsKo: ['#장인정성', '#식사대용', '#남녀노소'],
      tagsEn: ['#Authentic', '#Filling', '#Steamed'],
      shopId: 'seolya-mandu',
      shopNameKo: '설야만두',
      shopNameEn: 'Seolya Mandu',
      imageEmoji: '🥟',
    },
    {
      id: 'takoyaki-best',
      nameKo: '오리지널 타코야끼 (6알)',
      nameEn: 'Original Takoyaki (6pcs)',
      price: '4,000원',
      coins: 8,
      descKo: '큼직한 수제 문어가 씹히는 겉바속촉 고소한 일본식 별미.',
      descEn: 'Japanese-style crispy octopus balls with thick bonito flakes and rich mayo sauce.',
      spicyKo: '🐙 쫄깃쫄깃',
      spicyEn: '🐙 Chewy Octopus',
      tagsKo: ['#간식부시기', '#가성비', '#주문즉시'],
      tagsEn: ['#Tasty', '#GreatValue', '#FreshlyBaked'],
      shopId: 'intako',
      shopNameKo: '인타코',
      shopNameEn: 'Intako',
      imageEmoji: '🐙',
    }
  ];

  const filteredFoods = foodList.filter((food) => {
    if (selectedFilter === 'coin') return food.coins !== undefined;
    if (selectedFilter === 'spicy') return food.spicyKo.includes('🌶️');
    return true;
  });

  return (
    <div className="flex-1 flex flex-col min-w-0" id="foods-curator-container">
      {/* Top Header Bar */}
      <div className="h-14 flex-shrink-0 border-b border-[#D7CEC5] bg-white flex items-center justify-between px-6 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-[#7A746E]">
          <span>{language === 'ko' ? '통인시장' : 'Tongin Market'}</span>
          <span>/</span>
          <span className="text-secondary font-black">{language === 'ko' ? '대표 먹거리' : 'Signature Food'}</span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6" id="foods-curator-content">
        
        {/* Intro */}
        <section className="bg-white rounded-2xl border border-[#D7CEC5] p-6 shadow-sm space-y-2">
          <span className="text-[10px] text-point font-black uppercase tracking-widest block">
            {language === 'ko' ? '만장일치 초이스' : 'MANJANGILCHI CHOICE'}
          </span>
          <h3 className="text-lg font-black text-secondary tracking-tight">
            {language === 'ko' ? '점포가 아닌 인기 대표 메뉴 중심의 큐레이션' : 'Curated by signature menu items, not just shops'}
          </h3>
          <p className="text-xs text-[#7A746E] leading-relaxed font-medium">
            {language === 'ko'
              ? '시장 초보자분들이 가장 헤매기 쉬운 "어떤 것을 먹어야 하지?" 라는 고민을 단번에 덜어드립니다. 맵기 조절, 알레르기 유발 물질 및 엽전 개수를 한눈에 확인해보세요.'
              : 'Solves the classic "what should I eat?" question. Verify prices, coin values, spice levels, and food sensitivity flags easily.'}
          </p>
        </section>

        {/* Filters */}
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`text-xs font-extrabold px-4 py-2 rounded-full border transition-all ${
              selectedFilter === 'all'
                ? 'bg-secondary text-white border-secondary shadow-md'
                : 'bg-white text-[#7A746E] border-[#D7CEC5]'
            }`}
          >
            {language === 'ko' ? '✨ 전체 보기' : '✨ View All'}
          </button>
          <button
            onClick={() => setSelectedFilter('coin')}
            className={`text-xs font-extrabold px-4 py-2 rounded-full border transition-all ${
              selectedFilter === 'coin'
                ? 'bg-point text-white border-point shadow-md'
                : 'bg-white text-[#7A746E] border-[#D7CEC5]'
            }`}
          >
            🪙 {language === 'ko' ? '엽전 도시락 메뉴' : 'Coin Lunchbox Menus'}
          </button>
          <button
            onClick={() => setSelectedFilter('spicy')}
            className={`text-xs font-extrabold px-4 py-2 rounded-full border transition-all ${
              selectedFilter === 'spicy'
                ? 'bg-point-strong text-white border-point-strong shadow-md'
                : 'bg-white text-[#7A746E] border-[#D7CEC5]'
            }`}
          >
            🌶️ {language === 'ko' ? '매콤 칼칼' : 'Spicy Foods'}
          </button>
        </div>

        {/* Food Grid */}
        <section className="grid md:grid-cols-3 gap-6" id="foods-grid">
          {filteredFoods.map((food) => (
            <div
              key={food.id}
              className="bg-white border border-[#D7CEC5] rounded-2xl overflow-hidden hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                {/* Visual Icon Header with Wireframe Accent */}
                <div className="h-32 bg-[#F4F1ED] border-b border-[#D7CEC5] relative flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center justify-center opacity-10">
                    <div className="absolute w-full h-[1px] bg-secondary rotate-12"></div>
                    <div className="absolute w-full h-[1px] bg-secondary -rotate-12"></div>
                  </div>
                  <span className="text-5xl">{food.imageEmoji}</span>
                  
                  {/* Coins Badge */}
                  <div className="absolute bottom-3 right-3 bg-accent text-secondary font-black text-[11px] px-2.5 py-1 rounded-xl shadow-md border border-white/20">
                    🪙 {food.coins} {language === 'ko' ? '엽전' : 'Coins'}
                  </div>
                </div>

                {/* Info details */}
                <div className="p-5 space-y-3">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h4 className="font-extrabold text-sm text-secondary">
                        {language === 'ko' ? food.nameKo : food.nameEn}
                      </h4>
                      <span className="text-xs text-[#7A746E] font-bold">
                        {language === 'ko' ? food.shopNameKo : food.shopNameEn}
                      </span>
                    </div>
                    <span className="text-xs font-black text-point-strong bg-point/10 px-2.5 py-1 rounded-lg">
                      {food.price}
                    </span>
                  </div>

                  <p className="text-[11px] text-[#7A746E] leading-relaxed font-medium">
                    {language === 'ko' ? food.descKo : food.descEn}
                  </p>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-[10px] bg-[#F4F1ED] border border-[#D7CEC5] text-secondary font-extrabold px-2 py-0.5 rounded-md">
                      {language === 'ko' ? food.spicyKo : food.spicyEn}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action: Visit Shop */}
              <div className="px-5 pb-5 pt-2 border-t border-[#F4F1ED]">
                <button
                  onClick={() => onSelectShop(food.shopId)}
                  className="w-full bg-[#F4F1ED] hover:bg-secondary hover:text-white border border-secondary/20 text-secondary font-black text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all group"
                >
                  <span>{language === 'ko' ? '점포 상세 안내' : 'View Shop Details'}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
