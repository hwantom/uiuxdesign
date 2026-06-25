import React from 'react';
import { HelpCircle, Landmark, MapPin, Wallet, ArrowRight, ShieldCheck, CornerDownRight } from 'lucide-react';

interface LunchboxGuideProps {
  onNavigateToLunchbox: () => void;
  onNavigateToMap: () => void;
  language: 'ko' | 'en';
}

export default function LunchboxGuide({
  onNavigateToLunchbox,
  onNavigateToMap,
  language,
}: LunchboxGuideProps) {
  const guideSteps = [
    {
      step: '01',
      titleKo: '엽전 구매 및 도시락통 대여',
      titleEn: 'Buy Coins & Borrow Lunchbox Tray',
      descKo: '고객만족센터 1층 매표소에서 엽전을 구입하세요. 현금/카드 결제 모두 가능하며, 5,000원에 엽전 10개와 함께 무상으로 전용 빈 도시락통 트레이를 지급해 드립니다.',
      descEn: 'Visit the Gogaek Center 1F ticket booth. 10 coins cost 5,000 KRW (Cash/Card accepted), which includes a free reusable empty lunchbox tray.',
      icon: '🪙',
    },
    {
      step: '02',
      titleKo: '엽전 가맹 상점 탐색하기',
      titleEn: 'Find Participating Brass Coin Shops',
      descKo: '시장 골목을 거닐며 "도시락카페 가맹점" 푯말이나 만장일치 앱의 "🪙 엽전" 필터 배지가 표시된 가게를 찾으세요. 약 29여개의 다양한 명물 가게들이 참여하고 있습니다.',
      descEn: 'Look for the orange "Coin Cafe" banner hanging outside or filter on our interactive map. Around 29 famous market vendors participate!',
      icon: '🗺️',
    },
    {
      step: '03',
      titleKo: '엽전으로 먹고 싶은 메뉴 구매',
      titleEn: 'Purchase Portions with Your Brass Coins',
      descKo: '각 상점의 메뉴판에 적힌 엽전 가격(보통 메뉴당 엽전 2개~10개 정도)을 확인하고 상인분께 엽전을 건넨 뒤, 도시락통에 맛있는 음식들을 조금씩 가득 골고루 채워보세요.',
      descEn: 'Hand over brass coins corresponding to each item’s coin price (usually 2 to 10 coins per portion) and have them place food on your tray.',
      icon: '🍱',
    },
    {
      step: '04',
      titleKo: '도시락 카페 휴게 공간 이용',
      titleEn: 'Dine in the Cozy Customer Center Lounge',
      descKo: '도시락통을 맛있게 가득 채우셨나요? 고객만족센터 2층과 3층의 실내 도시락카페 휴게 공간에서 따뜻하게 식사하실 수 있습니다. 밥과 국도 아주 저렴하게 추가 구매하실 수 있습니다.',
      descEn: 'Take your filled tray to the Gogaek Center 2nd or 3rd floor cafeteria. Table seating, utensils, water, and extra rice/soup are available for cheap.',
      icon: '🍽️',
    },
  ];

  return (
    <div className="flex-1 flex flex-col min-w-0" id="lunchbox-guide-container">
      {/* Top Header Bar */}
      <div className="h-14 flex-shrink-0 border-b border-[#D7CEC5] bg-white flex items-center justify-between px-6 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-[#7A746E]">
          <span>{language === 'ko' ? '통인시장' : 'Tongin Market'}</span>
          <span>/</span>
          <span className="text-secondary font-black">
            {language === 'ko' ? '엽전도시락 이용법' : 'Lunchbox Guide'}
          </span>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6" id="lunchbox-guide-content">
        
        {/* Intro */}
        <section className="bg-white rounded-2xl border border-[#D7CEC5] p-6 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-point" />
            <span className="text-[10px] text-point font-black uppercase tracking-widest block">
              {language === 'ko' ? '초보 방문객 3분 완벽 가이드' : '3-Minute Welcome Guide'}
            </span>
          </div>
          <h3 className="text-lg font-black text-secondary tracking-tight">
            {language === 'ko' ? '처음이신가요? 엽전도시락 300% 즐기기' : 'First Time? Master the Traditional Lunchbox Tour'}
          </h3>
          <p className="text-xs text-[#7A746E] leading-relaxed font-medium">
            {language === 'ko'
              ? '통인시장만의 세계 유일 "엽전도시락" 체험 방법입니다. 실제 방문 설문조사 결과, 82% 이상의 첫 방문 연인들과 외국인들이 헤맸던 포인트를 정리해 알기 쉽게 안내해 드립니다.'
              : 'The world-famous signature experience of Tongin Market. Here is a clear breakdown of the steps, designed based on user satisfaction surveys.'}
          </p>
        </section>

        {/* Dynamic Step Timeline Cards */}
        <section className="space-y-4" id="guide-steps-timeline">
          {guideSteps.map((step) => (
            <div
              key={step.step}
              className="bg-white border border-[#D7CEC5] rounded-2xl p-5 hover:border-point transition-all flex flex-col md:flex-row gap-5"
            >
              <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-2 md:w-36 flex-shrink-0">
                <span className="text-2xl font-black text-[#D7CEC5] font-mono leading-none">
                  {step.step}
                </span>
                <div className="w-10 h-10 rounded-xl bg-[#F4F1ED] border border-secondary/10 flex items-center justify-center text-xl shadow-inner">
                  {step.icon}
                </div>
                <h4 className="font-extrabold text-xs text-secondary leading-tight mt-1 hidden md:block">
                  {language === 'ko' ? step.titleKo : step.titleEn}
                </h4>
              </div>

              <div className="flex-1 space-y-2">
                <h4 className="font-extrabold text-sm text-secondary md:hidden">
                  {language === 'ko' ? step.titleKo : step.titleEn}
                </h4>
                <p className="text-[11.5px] text-[#7A746E] leading-relaxed font-medium">
                  {language === 'ko' ? step.descKo : step.descEn}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Additional useful notices */}
        <section className="bg-[#FDFBF9] border border-[#D7CEC5] rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-secondary" />
            <span className="font-extrabold text-xs text-secondary">
              {language === 'ko' ? '방문 전에 꼭 확인해 보세요!' : 'Keep in mind before visiting'}
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-4 text-[11px] text-[#7A746E] leading-relaxed font-medium">
            <div className="space-y-1.5 border-l-2 border-accent pl-3.5">
              <p className="font-bold text-secondary">
                {language === 'ko' ? '🕰️ 운영 시간 및 휴무일' : '🕰️ Working Hours'}
              </p>
              <p>
                {language === 'ko'
                  ? '엽전 판매는 오전 11시부터 오후 4시까지 진행하며, 화요일과 매월 셋째 주 일요일은 도시락 카페 정기 휴무일이니 방문에 차질 없으시길 바랍니다.'
                  : 'Yeopjeon coins are sold from 11:00 AM to 4:00 PM. Closed every Tuesday and the 3rd Sunday of the month.'}
              </p>
            </div>
            <div className="space-y-1.5 border-l-2 border-point pl-3.5">
              <p className="font-bold text-secondary">
                {language === 'ko' ? '🪙 남은 엽전 환불 규정' : '🪙 Coin Refunds'}
              </p>
              <p>
                {language === 'ko'
                  ? '체험 도중 음식을 사지 않아 남게 된 황동 엽전은 고객만족센터 1층 매표소로 다시 가져오시면 수수료 없이 현금 전액 환불을 보장해 드립니다.'
                  : 'Remaining brass coins can be returned to the main ticket box on Gogaek Center 1st floor for a 100% full cash refund.'}
              </p>
            </div>
          </div>
        </section>

        {/* Bottom CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={onNavigateToLunchbox}
            className="flex-1 bg-point-strong text-white hover:bg-point font-black text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-point/15 transition-all transform active:scale-98"
          >
            <span>{language === 'ko' ? '도시락 담으러 가기' : 'Start Making Lunchbox'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={onNavigateToMap}
            className="flex-1 bg-white border border-[#2A2826] text-[#2A2826] hover:bg-[#E7DFD8] font-bold text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all"
          >
            <MapPin className="w-4 h-4" />
            <span>{language === 'ko' ? '엽전 가맹점 지도에서 보기' : 'Find Participating Shops on Map'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
