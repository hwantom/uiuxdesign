import React from 'react';
import { Landmark, Compass, Shield, MapPin, PhoneCall } from 'lucide-react';

interface AmenitiesProps {
  language: 'ko' | 'en';
}

export default function Amenities({ language }: AmenitiesProps) {
  const facilityList = [
    {
      id: 'toilet',
      icon: '🚻',
      title: language === 'ko' ? '공중 화장실' : 'Public Restrooms',
      location: language === 'ko' ? '고객만족센터 2층 & 시장 서측 입구' : 'Customer Service Center 2F & West Entrance',
      desc: language === 'ko' 
        ? '통인시장 내에는 총 두 곳의 깨끗한 개방 화장실이 구비되어 있습니다. 통인시장 고객만족센터 건물 2층 및 시장 야외 서측 전면부에 상시 개방되어 무료로 이용 가능합니다.'
        : 'Two clean public restrooms are available. One is on Gogaek Center 2nd floor, and the other is located at the outdoor West Gate.',
    },
    {
      id: 'coins',
      icon: '🪙',
      title: language === 'ko' ? '엽전 판매처 (도시락카페)' : 'Yeopjeon Sales Office',
      location: language === 'ko' ? '고객만족센터 1층 중앙' : 'Customer Service Center 1F Central',
      desc: language === 'ko'
        ? '엽전도시락 가방을 만들기 위한 황동 엽전을 구매하는 메인 매표소입니다. 엽전 1개당 500원이며, 최소 10개(5,000원)부터 구매 가능합니다. 현금 및 카드 결제가 모두 지원됩니다.'
        : 'The central ticket box for purchasing traditional brass coins. 1 coin equals 500 KRW, sold in bundles of 10. Card & Cash both accepted.',
    },
    {
      id: 'parking',
      icon: '🅿',
      title: language === 'ko' ? '신교 공영주차장' : 'Singyo Public Parking Lot',
      location: language === 'ko' ? '통인시장 서측 출구 도보 3분' : '3 min walk from West exit',
      desc: language === 'ko'
        ? '통인시장 방문객을 위한 인근 가장 편리한 주차 타워입니다. 주차 요금은 5분당 250원이며, 주말 및 공휴일에는 이용객이 많아 대기가 발생할 수 있어 대중교통 이용을 추천합니다.'
        : 'The most convenient multi-story parking tower nearby. Singyo parking rate is 250 KRW per 5 minutes. Highly popular on weekends.',
    },
  ];

  return (
    <div className="flex-1 flex flex-col min-w-0" id="amenities-container">
      {/* Top Header Bar */}
      <div className="h-14 flex-shrink-0 border-b border-[#D7CEC5] bg-white flex items-center px-6 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-[#7A746E]">
          <span>{language === 'ko' ? '통인시장' : 'Tongin Market'}</span>
          <span>/</span>
          <span className="text-secondary font-black">{language === 'ko' ? '편의시설' : 'Amenities & Facilities'}</span>
        </div>
      </div>

      {/* Main Content Scroll */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6" id="amenities-content">
        
        {/* Intro */}
        <section className="bg-white rounded-2xl border border-[#D7CEC5] p-6 shadow-sm space-y-2">
          <span className="text-[10px] text-point font-black uppercase tracking-widest block">
            {language === 'ko' ? '통인 웰컴 고객 가이드' : 'Tongin Customer Welcome Guide'}
          </span>
          <h3 className="text-lg font-black text-secondary tracking-tight">
            {language === 'ko' ? '편안하고 쾌적한 시장 방문을 돕는 편의시설' : 'Essential visitor facilities for a comfort stay'}
          </h3>
          <p className="text-xs text-[#7A746E] leading-relaxed font-medium">
            {language === 'ko'
              ? '설문조사 결과 처음 시장을 방문하는 관광객과 연인들이 가장 많이 찾는 필수 생활 편의 정류장 정보입니다. 미리 위치를 확인하여 동선을 낭비 없이 완벽하게 연결해 보세요.'
              : 'Based on visitor surveys, these are the top three most requested utility locations in the traditional market.'}
          </p>
        </section>

        {/* Facilities Grid list */}
        <section className="grid md:grid-cols-3 gap-6" id="amenities-grid">
          {facilityList.map((facility) => (
            <div
              key={facility.id}
              className="bg-white border border-[#D7CEC5] rounded-2xl p-5 hover:shadow-md transition-all space-y-4"
            >
              <div className="flex justify-between items-start">
                <div className="w-12 h-12 rounded-xl bg-[#F4F1ED] flex items-center justify-center text-2xl border border-secondary/15 shadow-sm">
                  {facility.icon}
                </div>
                <span className="text-[10px] border border-secondary/30 text-secondary font-bold px-2 py-0.5 rounded">
                  {language === 'ko' ? '개방 완료' : 'Verified'}
                </span>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-extrabold text-sm text-secondary">{facility.title}</h4>
                <div className="flex items-center gap-1 text-[11px] text-point font-extrabold">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{facility.location}</span>
                </div>
                <p className="text-[11px] text-[#7A746E] leading-relaxed font-medium">
                  {facility.desc}
                </p>
              </div>
            </div>
          ))}
        </section>

        {/* Contact/Support */}
        <section className="bg-[#FDFBF9] border border-[#D7CEC5] rounded-2xl p-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-start gap-3.5">
            <Shield className="w-6 h-6 text-secondary mt-0.5" />
            <div className="space-y-1">
              <h4 className="font-extrabold text-xs text-secondary">
                {language === 'ko' ? '통인시장 상인연합회 / 안전 안심 마크인증' : 'Tongin Market Merchant Association'}
              </h4>
              <p className="text-[11px] text-[#7A746E] leading-relaxed">
                {language === 'ko'
                  ? '불편 사항 접수 및 위생 점검 관리는 상인연합회(고객지원센터)에서 상시 모니터링하여 안전하고 정직한 거래 환경을 보증합니다.'
                  : 'Any quality or payment queries can be handled by visiting the Gogaek Support Office in the central alley.'}
              </p>
            </div>
          </div>
          <a
            href="tel:02-722-0911"
            className="w-full md:w-auto bg-white border border-secondary text-secondary font-black text-xs px-5 py-3 rounded-xl flex items-center justify-center gap-1.5 hover:bg-secondary/5 transition-colors"
          >
            <PhoneCall className="w-4 h-4" />
            <span>02-722-0911</span>
          </a>
        </section>
      </div>
    </div>
  );
}
