import React, { useState } from 'react';
import { BarChart, Users, QrCode, FileText, Download, TrendingUp, Sparkles, MessageSquare } from 'lucide-react';

interface AdminReportProps {
  language: 'ko' | 'en';
}

export default function AdminReport({ language }: AdminReportProps) {
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  const handleDownload = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const performanceMetrics = [
    {
      id: 'qr',
      titleKo: '누적 QR 스캔수',
      titleEn: 'Total QR Scans',
      value: '612회',
      subKo: '🎯 목표 500회 초과 달성',
      subEn: '🎯 Exceeded Target (500)',
      trend: '+18.4%',
      icon: QrCode,
    },
    {
      id: 'behavior',
      titleKo: '유저 탐색 행동률',
      titleEn: 'User Explore Rate',
      value: '41.2%',
      subKo: '평균 2개 이상 화면 조회',
      subEn: 'Viewed 2+ screens on avg',
      trend: '+4.5%',
      icon: TrendingUp,
    },
    {
      id: 'avg-view',
      titleKo: '점포당 평균 조회수',
      titleEn: 'Avg Views per Shop',
      value: '34.8회',
      subKo: '월간 점포 노출 확대 기여',
      subEn: 'Shop exposure raised',
      trend: '+12.1%',
      icon: Users,
    },
    {
      id: 'course-click',
      titleKo: '코스 연동 클릭률',
      titleEn: 'Course Action Rate',
      value: '33.1%',
      subKo: '추천 코스 신뢰 유입 유효',
      subEn: 'High course path trust',
      trend: '+8.2%',
      icon: FileText,
    },
  ];

  const topShops = [
    { name: '자미당 (Jamidang)', views: 128, percentage: 90 },
    { name: '원조할머니 기름떡볶이 (Oil Tteokbokki)', views: 96, percentage: 68 },
    { name: '설야만두 (Seolya Mandu)', views: 71, percentage: 50 },
    { name: '효자동닭꼬치 (Hyojadong Skewers)', views: 55, percentage: 39 },
    { name: '코코로레시피 (Cocoro Recipe)', views: 48, percentage: 34 },
  ];

  const languageDistribution = [
    { lang: '한국어 (KO)', percent: 70 },
    { lang: 'English (EN)', percent: 42 },
    { lang: '中文 (ZH)', percent: 28 },
    { lang: '日本語 (JA)', percent: 18 },
  ];

  return (
    <div className="flex-1 flex flex-col min-w-0" id="admin-report-container">
      {/* Top Header Bar */}
      <div className="h-14 flex-shrink-0 border-b border-[#D7CEC5] bg-white flex items-center justify-between px-6 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-[#7A746E]">
          <span>{language === 'ko' ? '통인시장 상인회' : 'Merchant Association'}</span>
          <span>/</span>
          <span className="text-secondary font-black">
            {language === 'ko' ? '월간 성과 보고서 (관리자)' : 'Monthly Performance Report'}
          </span>
        </div>

        {/* Action button */}
        <button
          onClick={handleDownload}
          className="bg-secondary text-white hover:bg-secondary/95 text-xs font-bold py-2 px-4 rounded-xl flex items-center gap-2 transition-all"
        >
          <Download className="w-4 h-4" />
          <span>{downloadSuccess ? (language === 'ko' ? '내보내기 완료 ✓' : 'Exported ✓') : (language === 'ko' ? 'PDF 보고서 내보내기' : 'Export PDF')}</span>
        </button>
      </div>

      {/* Main Content scrollable */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6" id="admin-report-content">
        
        {/* Intro */}
        <section className="bg-white rounded-2xl border border-[#D7CEC5] p-6 shadow-sm space-y-2">
          <span className="text-[10px] text-point font-black uppercase tracking-widest block">
            {language === 'ko' ? '상생 기여 및 디지털 혁신 분석' : 'Digital Coexistence Analytics'}
          </span>
          <h3 className="text-lg font-black text-secondary tracking-tight">
            {language === 'ko' ? '만장일치 스마트 솔루션 시장 유치 성과' : 'Manjangilchi Platform Monthly Metrics Report'}
          </h3>
          <p className="text-xs text-[#7A746E] leading-relaxed font-medium">
            {language === 'ko'
              ? '이번달 시장 곳곳에 설치된 통합 QR을 통해 유입된 방문객 수와 상생 알고리즘 기여 효과입니다. 단순 인기 상점의 독식을 넘어, 소외되었던 골목 상점들의 노출과 방문 기회가 상생 가중치를 통해 균형있게 상승하고 있음을 보여줍니다.'
              : 'Performance data of visitor engagements routed via integrated QR entries. Demonstrates balanced exposure and sales funnel improvements for lesser-known market stalls via our fair recommendation algorithm.'}
          </p>
        </section>

        {/* Metrics Grid */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4" id="metrics-grid">
          {performanceMetrics.map((m) => {
            const Icon = m.icon;
            return (
              <div
                key={m.id}
                className="bg-white border border-[#D7CEC5] rounded-2xl p-5 space-y-3 relative overflow-hidden"
              >
                <div className="flex justify-between items-start">
                  <div className="w-8 h-8 rounded-lg bg-[#F4F1ED] flex items-center justify-center text-secondary border border-secondary/10">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-black text-point bg-point/10 px-1.5 py-0.5 rounded">
                    {m.trend}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-[11px] text-[#7A746E] font-bold block">
                    {language === 'ko' ? m.titleKo : m.titleEn}
                  </span>
                  <h4 className="text-2xl font-black text-secondary">{m.value}</h4>
                  <span className="text-[10px] text-[#D7CEC5] font-bold block">
                    {language === 'ko' ? m.subKo : m.subEn}
                  </span>
                </div>
              </div>
            );
          })}
        </section>

        {/* Detailed Chart Analysis splits */}
        <div className="grid md:grid-cols-2 gap-6" id="charts-split">
          {/* Top Shops Views */}
          <section className="bg-white border border-[#D7CEC5] rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-2 border-b border-[#F4F1ED] pb-3">
              <BarChart className="w-4 h-4 text-secondary" />
              <h4 className="font-extrabold text-sm text-secondary">
                {language === 'ko' ? '📈 점포별 조회 및 유입 랭킹 (조회수)' : '📈 Shop Impression Rank (Views)'}
              </h4>
            </div>

            <div className="space-y-4 pt-1">
              {topShops.map((shop, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-secondary">
                    <span>{shop.name}</span>
                    <span>{shop.views} {language === 'ko' ? '회' : 'Views'}</span>
                  </div>
                  <div className="h-2.5 w-full bg-[#F4F1ED] rounded-full overflow-hidden">
                    <div
                      style={{ width: `${shop.percentage}%` }}
                      className="h-full bg-gradient-to-r from-secondary to-[#B08968] rounded-full"
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Languages and Feedback Split */}
          <section className="space-y-6">
            
            {/* Language Views */}
            <div className="bg-white border border-[#D7CEC5] rounded-2xl p-5 space-y-4">
              <h4 className="font-extrabold text-sm text-secondary border-b border-[#F4F1ED] pb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-accent" />
                {language === 'ko' ? '🌐 외국인 관광객 언어 점유율' : '🌐 Tour Language Distribution'}
              </h4>
              
              <div className="space-y-3 pt-1">
                {languageDistribution.map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold text-secondary">
                      <span>{item.lang}</span>
                      <span>{item.percent}%</span>
                    </div>
                    <div className="h-2 w-full bg-[#F4F1ED] rounded-full overflow-hidden">
                      <div
                        style={{ width: `${item.percent}%` }}
                        className="h-full bg-point rounded-full"
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Keyword Feedback */}
            <div className="bg-white border border-[#D7CEC5] rounded-2xl p-5 space-y-3">
              <h4 className="font-extrabold text-sm text-secondary border-b border-[#F4F1ED] pb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-point" />
                {language === 'ko' ? '💬 방문객 피드백 키워드 분포' : '💬 Top Visitor Feedback Keywords'}
              </h4>

              <div className="flex flex-wrap gap-2 pt-1">
                <span className="text-xs bg-[#F4F1ED] border border-[#D7CEC5] text-secondary font-extrabold px-3.5 py-2 rounded-xl">
                  🚗 주차 불편 해소 요망 (38%)
                </span>
                <span className="text-xs bg-[#F4F1ED] border border-[#D7CEC5] text-secondary font-extrabold px-3.5 py-2 rounded-xl">
                  🪙 엽전도시락 너무 재밌어요 (31%)
                </span>
                <span className="text-xs bg-[#F4F1ED] border border-[#D7CEC5] text-secondary font-extrabold px-3.5 py-2 rounded-xl">
                  🚻 개방 화장실 청결도 우수 (19%)
                </span>
                <span className="text-xs bg-[#F4F1ED] border border-[#D7CEC5] text-secondary font-extrabold px-3.5 py-2 rounded-xl">
                  💬 외국어 지원 편리함 (12%)
                </span>
              </div>
            </div>

          </section>
        </div>
      </div>
    </div>
  );
}
