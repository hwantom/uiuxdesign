import React from 'react';
import { Home, MapPin, Ticket, Route, Landmark, Sparkles, Globe, ChefHat, HelpCircle, BarChart3, BookOpen } from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onStartOnboarding: () => void;
  language: 'ko' | 'en' | 'zh';
  onChangeLanguage: (lang: 'ko' | 'en' | 'zh') => void;
}

export default function Sidebar({
  currentView,
  onNavigate,
  onStartOnboarding,
  language,
  onChangeLanguage,
}: SidebarProps) {
  const menuItems = [
    { id: 'home', label: language === 'ko' ? '홈' : language === 'zh' ? '首页' : 'Home', icon: Home },
    { id: 'map', label: language === 'ko' ? '지도' : language === 'zh' ? '地图' : 'Map', icon: MapPin },
    {
      id: 'lunchbox',
      label: language === 'ko' ? '엽전도시락' : language === 'zh' ? '铜钱便当' : 'Lunchbox',
      icon: Ticket,
      isHighlight: true,
    },
    { id: 'course', label: language === 'ko' ? '추천코스' : language === 'zh' ? '推荐路线' : 'Courses', icon: Route },
    { id: 'foods', label: language === 'ko' ? '대표먹거리' : language === 'zh' ? '招牌美食' : 'Signature Food', icon: ChefHat },
    { id: 'amenities', label: language === 'ko' ? '편의시설' : language === 'zh' ? '便利设施' : 'Amenities', icon: Landmark },
    { id: 'lunchbox-guide', label: language === 'ko' ? '도시락 이용법' : language === 'zh' ? '便当指南' : 'Lunchbox Guide', icon: HelpCircle },
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-white/95 backdrop-blur-xl border-r border-[#E7DFD8]/80 shadow-[4px_0_24px_rgba(0,0,0,0.04)] flex flex-col p-5 h-full overflow-y-auto z-10" id="sidebar-container">
      {/* Logo */}
      <div 
        className="cursor-pointer mb-6 group flex-shrink-0" 
        onClick={() => onNavigate('landing')}
        id="sidebar-logo"
      >
        <img src="/assets/logo/로고.png" alt="만장일치 로고" className="h-10 object-contain mb-1" />
        <span className="text-xs text-point font-semibold tracking-wider block mt-0.5 uppercase">
          {language === 'ko' ? '통인시장 파일럿' : language === 'zh' ? '通仁市场试运行版' : 'Tongin Market Pilot'}
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1.5" id="sidebar-navigation">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              id={`nav-item-${item.id}`}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all duration-300 border border-transparent ${
                isActive
                  ? item.isHighlight
                    ? 'bg-gradient-to-r from-[#B57E42] to-[#A67C52] text-white shadow-lg shadow-[#B57E42]/30 translate-x-1 border-white/20'
                    : 'bg-gradient-to-r from-[#423E3B] to-[#2A2826] text-white shadow-lg shadow-[#423E3B]/20 translate-x-1 border-white/10'
                  : 'text-[#827A73] hover:bg-white/60 hover:text-[#2A2826] hover:translate-x-1 hover:shadow-sm hover:border-white/50'
              }`}
            >
              <Icon className="w-4.5 h-4.5 flex-shrink-0" />
              <span>{item.label}</span>
              {item.isHighlight && !isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-point animate-pulse" />
              )}
            </button>
          );
        })}

        {/* Separator for Admin / B2B */}
        <div className="pt-4 pb-2 border-t border-[#E7DFD8]">
          <span className="text-[10px] text-[#7A746E] font-black uppercase tracking-widest px-2.5 block">
            {language === 'ko' ? '상인회 관리 영역' : 'Merchant Admin'}
          </span>
        </div>

        <button
          onClick={() => onNavigate('admin-report')}
          className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
            currentView === 'admin-report'
              ? 'bg-[#423E3B] text-white shadow-md'
              : 'text-[#7A746E] hover:bg-[#E7DFD8] hover:text-[#2A2826]'
          }`}
        >
          <BarChart3 className="w-4.5 h-4.5 flex-shrink-0" />
          <span>{language === 'ko' ? '📊 상인회 리포트' : language === 'zh' ? '📊 商户联合会报告' : '📊 Monthly Report'}</span>
        </button>
      </nav>

      {/* Footer / AI Trigger */}
      <div className="mt-6 pt-4 border-t border-[#E7DFD8] space-y-3 flex-shrink-0" id="sidebar-footer">
        <button
          id="btn-sidebar-ai-recommend"
          onClick={onStartOnboarding}
          className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-secondary to-point-strong text-white hover:from-secondary/90 hover:to-point-strong/90 rounded-xl py-3 px-4 text-xs font-bold shadow-lg shadow-secondary/15 transition-all transform active:scale-98"
        >
          <Sparkles className="w-4 h-4 text-accent animate-spin-slow" />
          <span>{language === 'ko' ? 'AI 추천받기' : language === 'zh' ? '获取AI推荐' : 'Get AI Recommendation'}</span>
        </button>

        {/* Language selector */}
        <div className="relative" id="language-selector">
          <select
            value={language}
            onChange={(e) => onChangeLanguage(e.target.value as 'ko' | 'en' | 'zh')}
            className="w-full appearance-none bg-white border border-[#D7CEC5] text-[#7A746E] rounded-xl py-2 px-3 pr-8 text-xs font-semibold text-center cursor-pointer focus:outline-none focus:ring-1 focus:ring-secondary"
          >
            <option value="ko">🌐 한국어 (KR)</option>
            <option value="en">🌐 English (EN)</option>
            <option value="zh">🌐 中文 (ZH)</option>
          </select>
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-[#D7CEC5]">
            ▼
          </div>
        </div>
      </div>
    </aside>
  );
}
