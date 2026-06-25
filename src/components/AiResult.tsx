import React, { useState, useEffect } from 'react';
import { Sparkles, MapPin, Route, RotateCcw, Landmark, Ticket } from 'lucide-react';
import { OnboardingAnswer, Shop, shopsData } from '../data/marketData';

interface AiResultProps {
  answers: OnboardingAnswer;
  onSelectShop: (shopId: string) => void;
  onNavigateToMap: () => void;
  onNavigateToCourse: (courseId: string) => void;
  onReOnboard: () => void;
  language: 'ko' | 'en';
}

export default function AiResult({
  answers,
  onSelectShop,
  onNavigateToMap,
  onNavigateToCourse,
  onReOnboard,
  language,
}: AiResultProps) {
  const [recommendedShops, setRecommendedShops] = useState<Shop[]>([]);

  // Simple Rule-based recommendation engine simulating AI
  const generateRecommendations = () => {
    let pool = [...shopsData];

    // Filter by interest
    if (answers.interest === 'meal') {
      // Prioritize food and meal dining
      pool = pool.sort((a, b) => {
        if (a.category === '식당' && b.category !== '식당') return -1;
        if (b.category === '식당' && a.category !== '식당') return 1;
        return 0;
      });
    } else if (answers.interest === 'snack') {
      // Prioritize snacks
      pool = pool.sort((a, b) => {
        if (a.category === '간식' && b.category !== '간식') return -1;
        if (b.category === '간식' && a.category !== '간식') return 1;
        return 0;
      });
    }

    // Filter by companion (family: convenience, couple: cozy etc)
    if (answers.withWho === 'family') {
      // Include child friendly / famous spots
      pool = pool.sort((a, b) => (a.name === '효자동닭꼬치' || a.name === '자미당' ? -1 : 1));
    }

    // Shuffling slightly so "Re-recommend" works to distribute traffic (Traditional market win-win value)
    const shuffled = pool.slice(0, 7).sort(() => Math.random() - 0.5);
    
    // Pick exactly 4 unique spots
    setRecommendedShops(shuffled.slice(0, 4));
  };

  useEffect(() => {
    generateRecommendations();
  }, [answers]);

  // Decode readable labels
  const getReadableAnswersLabel = () => {
    const withWhoMap: Record<string, string> = {
      alone: '혼자서',
      friend: '친구와',
      couple: '연인과',
      family: '가족과',
    };
    const interestMap: Record<string, string> = {
      meal: '든든한 식사',
      snack: '간식 부시기',
      traditional: '전통 탐방',
      sightseeing: '시장 구경',
    };
    const prefMap: Record<string, string> = {
      hot: '핫플레이스',
      first: '초보 추천',
      hidden: '상인 추천 숨은 맛집',
      fast: '빠르고 효율적인 동선',
    };

    const who = withWhoMap[answers.withWho] || '친구와';
    const interest = interestMap[answers.interest] || '맛있는 간식';
    const pref = prefMap[answers.preference] || '숨은 맛집';

    return `${who} 함께 ${interest} 및 ${pref} 코스로 어울리는 명소 4곳을 매칭해 드려요!`;
  };

  return (
    <div className="flex-1 flex flex-col min-w-0" id="ai-result-container">
      {/* Top Header Bar */}
      <div className="h-14 flex-shrink-0 border-b border-[#D7CEC5] bg-white flex items-center justify-between px-6 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-[#7A746E]">
          <span>{language === 'ko' ? '통인시장' : 'Tongin Market'}</span>
          <span>/</span>
          <span>{language === 'ko' ? 'AI 추천' : 'AI Recommendation'}</span>
          <span>/</span>
          <span className="text-secondary font-black">{language === 'ko' ? '결과' : 'Curated Results'}</span>
        </div>

        <button
          onClick={onReOnboard}
          className="flex items-center gap-1.5 text-xs font-bold text-point hover:text-point-strong transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{language === 'ko' ? '설문 다시하기' : 'Retake Quiz'}</span>
        </button>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6" id="ai-result-content">
        
        {/* Recommendation Engine Match Banner */}
        <div className="bg-secondary/5 border-2 border-dashed border-secondary rounded-2xl p-5 flex items-start gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary flex-shrink-0">
            <Sparkles className="w-5 h-5 text-point animate-pulse" />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] text-point font-black uppercase tracking-widest block">
              {language === 'ko' ? '만장일치 AI 스마트 가이드 매칭 완료' : 'Smart Guide Curated Match'}
            </span>
            <p className="text-xs text-[#2A2826] font-extrabold leading-relaxed">
              {language === 'ko' ? getReadableAnswersLabel() : 'Matched 4 curated spots matching your companion & food preferences.'}
            </p>
          </div>
        </div>

        {/* Action Header controls */}
        <div className="flex justify-between items-center border-b border-[#D7CEC5] pb-3">
          <h3 className="font-extrabold text-sm text-secondary">
            📌 {language === 'ko' ? '추천 점포 코스' : 'Recommended Curated Course'}
          </h3>
          <div className="flex gap-2">
            <button
              onClick={() => onNavigateToCourse('snack-round')}
              className="bg-white border border-[#2A2826] text-[#2A2826] font-bold text-xs py-2 px-3.5 rounded-xl hover:bg-[#E7DFD8] transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Route className="w-4 h-4 text-point" />
              <span>{language === 'ko' ? '코스로 묶어 가기' : 'View Course Route'}</span>
            </button>
            <button
              onClick={onNavigateToMap}
              className="bg-secondary text-white font-bold text-xs py-2 px-4 rounded-xl hover:bg-secondary/95 transition-colors flex items-center gap-1.5 shadow-md shadow-secondary/10"
            >
              <MapPin className="w-4 h-4 text-accent" />
              <span>{language === 'ko' ? '지도에서 동선 확인' : 'View on Map'}</span>
            </button>
            <button
              onClick={generateRecommendations}
              className="bg-white border border-[#D7CEC5] text-[#7A746E] font-bold text-xs p-2.5 rounded-xl hover:text-[#2A2826] hover:border-[#B8AEA5] transition-colors"
              title={language === 'ko' ? '추천 점포 셔플 (상생 가치 분산)' : 'Shuffle Recommendations'}
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Recommended Shops Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="ai-recommended-grid">
          {recommendedShops.map((shop, index) => {
            const isCoin = shop.paymentMethods.includes('엽전');
            return (
              <div
                key={shop.id}
                onClick={() => onSelectShop(shop.id)}
                className="bg-white rounded-xl border border-[#D7CEC5] overflow-hidden hover:shadow-lg hover:border-secondary transition-all cursor-pointer group flex flex-col h-full relative"
              >
                {/* Visual Step order card tag */}
                <div className="absolute top-2.5 left-2.5 bg-secondary text-white w-6 h-6 rounded-full flex items-center justify-center font-black text-xs shadow-md z-10">
                  {index + 1}
                </div>

                {/* Shop mock image */}
                <div className="h-28 bg-[#E7DFD8] relative overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 flex items-center justify-center opacity-10">
                    <div className="absolute w-full h-[1px] bg-black rotate-12"></div>
                    <div className="absolute w-full h-[1px] bg-black -rotate-12"></div>
                  </div>
                  <span className="text-2xl filter saturate-50 group-hover:scale-110 transition-transform">
                    {shop.category === '간식' ? '🍿' : '🍚'}
                  </span>

                  <div className="absolute top-2.5 right-2.5">
                    {isCoin ? (
                      <span className="text-[9.5px] bg-point text-white font-extrabold px-1.5 py-0.5 rounded shadow-sm">
                        🪙 엽전
                      </span>
                    ) : (
                      <span className="text-[9.5px] bg-[#7A746E] text-white font-bold px-1.5 py-0.5 rounded shadow-sm">
                        카드
                      </span>
                    )}
                  </div>
                </div>

                {/* Card text fields */}
                <div className="p-3.5 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <h4 className="font-extrabold text-xs text-secondary group-hover:text-point transition-colors">
                      {shop.name}
                    </h4>
                    <p className="text-[10px] text-[#7A746E] mt-0.5">
                      {shop.category} · {shop.subCategory}
                    </p>
                    <p className="text-[10.5px] text-[#7A746E] leading-normal line-clamp-1 mt-1 font-medium">
                      {shop.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#E7DFD8] flex items-center justify-between gap-1.5">
                    <span className="text-[10.5px] font-black text-secondary">
                      {shop.priceInfo}
                    </span>
                    <span className="text-[8.5px] font-extrabold text-[#7C8A70] bg-[#7C8A70]/10 px-1 rounded uppercase">
                      {language === 'ko' ? '영업중' : 'Active'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Win-win fair exposure explanation */}
        <div className="bg-[#FDFBF9] border border-[#D7CEC5] rounded-2xl p-5 text-xs text-[#7A746E] space-y-2">
          <h4 className="font-extrabold text-secondary">
            💡 {language === 'ko' ? '전통시장 공정 노출 안내' : 'Fair Exposure Algorithm Guide'}
          </h4>
          <p className="leading-relaxed font-medium">
            {language === 'ko'
              ? '만장일치는 특정 인기 점포에만 트래픽이 쏠려 골목 골목의 상인들이 배제되는 현상을 해결하고자 다변화 노출(Diversity Weights) 큐레이션을 사용합니다. 다시 추천받기 단추를 누르거나 조건 변경 시 동일 카테고리 내의 숨은 명가들도 골고루 분산 배치되어 시장 활성화를 돕습니다.'
              : 'Manjangilchi operates a traffic redistribution logic to ensure even smaller/hidden vendors in traditional markets receive digital footprints from visiting tourists.'}
          </p>
        </div>
      </div>
    </div>
  );
}
