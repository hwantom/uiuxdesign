import React, { useState } from 'react';
import { Landmark, Clock, MapPin, Sparkles, Navigation, Check, ChevronLeft, ArrowLeft } from 'lucide-react';
import { Shop, shopsData } from '../data/marketData';

interface LunchboxItem {
  id: string;
  shopId: string;
  shopName: string;
  menuName: string;
  coins: number;
}

interface ShopDetailProps {
  shopId: string;
  onNavigateBack: () => void;
  lunchboxCoins: number;
  lunchboxItems: LunchboxItem[];
  setLunchboxItems: React.Dispatch<React.SetStateAction<LunchboxItem[]>>;
  language: 'ko' | 'en';
  onShowOrderShowcase: () => void;
}

export default function ShopDetail({
  shopId,
  onNavigateBack,
  lunchboxCoins,
  lunchboxItems,
  setLunchboxItems,
  language,
  onShowOrderShowcase,
}: ShopDetailProps) {
  const [successAnimation, setSuccessAnimation] = useState<boolean>(false);

  // Find shop info
  const shop = shopsData.find((s) => s.id === shopId) || shopsData[0];

  // Calculate remaining coins in the lunchbox
  const loadedCoins = lunchboxItems.reduce((sum, item) => sum + item.coins, 0);
  const remainingCoins = lunchboxCoins - loadedCoins;

  const isCoinShop = shop.paymentMethods.includes('엽전');
  const coinCost = shop.coinPrice || 5;
  const isAffordable = remainingCoins >= coinCost;

  // Find if this shop is already packed
  const packedCount = lunchboxItems.filter((i) => i.shopId === shop.id).length;

  const handleAddToLunchbox = () => {
    if (!isCoinShop || !isAffordable) return;

    const signatureMenu = shop.menus.find((m) => m.coins === coinCost) || shop.menus[0];

    const newItem: LunchboxItem = {
      id: `${shop.id}-${Date.now()}`,
      shopId: shop.id,
      shopName: shop.name,
      menuName: signatureMenu.name,
      coins: coinCost,
    };

    setLunchboxItems((prev) => [...prev, newItem]);
    
    // Trigger Success feedback
    setSuccessAnimation(true);
    setTimeout(() => {
      setSuccessAnimation(false);
    }, 2000);
  };

  return (
    <div className="flex-1 flex flex-col min-w-0" id="shop-detail-container">
      {/* Top Header Bar with Back Button */}
      <div className="h-14 flex-shrink-0 border-b border-[#D7CEC5] bg-white flex items-center justify-between px-6 shadow-sm">
        <button
          onClick={onNavigateBack}
          className="flex items-center gap-1.5 text-xs font-bold text-[#7A746E] hover:text-[#2A2826] transition-colors"
          id="btn-back"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'ko' ? '목록으로 돌아가기' : 'Back to List'}</span>
        </button>

        <span className="text-xs text-[#7A746E] font-bold">
          {language === 'ko' ? `통인시장 / ${shop.category} / ${shop.name}` : `Tongin / ${shop.category} / ${shop.name}`}
        </span>
      </div>

      {/* Main Container */}
      <div className="flex-1 overflow-y-auto p-6" id="shop-detail-content">
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Main Description & Media Gallery (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Gallery representation mockup */}
            <div className="grid grid-cols-12 gap-3" id="gallery-grid">
              <div className="col-span-8 h-60 bg-[#E7DFD8] rounded-2xl relative overflow-hidden flex items-center justify-center border border-[#D7CEC5]">
                {/* Cross lines representing a blueprint image */}
                <div className="absolute inset-0 flex items-center justify-center opacity-15">
                  <div className="absolute w-full h-[1px] bg-black rotate-6"></div>
                  <div className="absolute w-full h-[1px] bg-black -rotate-6"></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 text-white z-10 text-left">
                  <span className="text-[10px] bg-point text-white font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider mb-1.5 inline-block">
                    {shop.category}
                  </span>
                  <h2 className="text-xl font-black tracking-tight">{shop.name}</h2>
                </div>
                <span className="text-4xl">📸</span>
              </div>

              <div className="col-span-4 flex flex-col gap-3">
                <div className="h-28.5 bg-[#E7DFD8] rounded-xl flex items-center justify-center border border-[#D7CEC5] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center opacity-10">
                    <div className="absolute w-full h-[1px] bg-black rotate-12"></div>
                  </div>
                  <span className="text-xl">🍢</span>
                </div>
                <div className="h-28.5 bg-[#E7DFD8] rounded-xl flex items-center justify-center border border-[#D7CEC5] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center opacity-10">
                    <div className="absolute w-full h-[1px] bg-black -rotate-12"></div>
                  </div>
                  <span className="text-xl">😋</span>
                </div>
              </div>
            </div>

            {/* Core Info Details Grid */}
            <div className="bg-white rounded-2xl border border-[#D7CEC5] p-6 shadow-sm space-y-5">
              <div className="flex justify-between items-center border-b border-[#E7DFD8] pb-3">
                <h3 className="font-extrabold text-sm text-secondary">
                  📝 {language === 'ko' ? '점포 상세 정보' : 'Shop Details'}
                </h3>
                <div className="flex gap-1">
                  {shop.paymentMethods.map((method) => (
                    <span
                      key={method}
                      className={`text-[9.5px] font-black px-2 py-0.5 rounded-full ${
                        method === '엽전' ? 'bg-point text-white' : 'bg-[#E7DFD8] text-[#7A746E]'
                      }`}
                    >
                      {method}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[#7A746E] leading-relaxed font-medium">
                {shop.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-6 pt-2">
                {/* Menu list */}
                <div className="space-y-3">
                  <h4 className="font-extrabold text-xs text-secondary border-l-2 border-point pl-2">
                    🍽️ {language === 'ko' ? '대표 메뉴 및 가격' : 'Menu & Prices'}
                  </h4>
                  <div className="space-y-2">
                    {shop.menus.map((menu, i) => (
                      <div key={i} className="flex justify-between items-center text-xs text-[#7A746E] border-b border-dashed border-[#D7CEC5] pb-1.5">
                        <span className="font-bold text-secondary">{menu.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] text-[#2A2826] font-bold">
                            {menu.price.toLocaleString()}원
                          </span>
                          {menu.coins && (
                            <span className="text-[10px] text-point font-black bg-point/10 px-1.5 py-0.2 rounded font-mono">
                              🪙 {menu.coins}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Working Hours */}
                <div className="space-y-3">
                  <h4 className="font-extrabold text-xs text-secondary border-l-2 border-point pl-2">
                    ⏱️ {language === 'ko' ? '운영 시간' : 'Operating Hours'}
                  </h4>
                  <div className="space-y-2 text-xs text-[#7A746E]">
                    <div className="flex justify-between">
                      <span className="font-bold">{language === 'ko' ? '평일 (월-금)' : 'Weekdays'}</span>
                      <span className="font-mono">{shop.workingHours.weekdays}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-bold">{language === 'ko' ? '주말 (토-일)' : 'Weekends'}</span>
                      <span className="font-mono">{shop.workingHours.weekends}</span>
                    </div>
                    <div className="bg-secondary/5 rounded-xl p-3 border border-secondary/10 mt-4 text-[10.5px] leading-relaxed text-secondary">
                      💡 {language === 'ko' ? '매주 셋째주 일요일은 통인시장 정기 휴무일입니다.' : 'Closed on the 3rd Sunday of every month.'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Inner Alley map position */}
            <div className="bg-white rounded-2xl border border-[#D7CEC5] p-5 shadow-sm space-y-3">
              <h4 className="font-extrabold text-sm text-secondary">
                📍 {language === 'ko' ? '시장 내 점포 위치' : 'Location Inside Market'}
              </h4>
              <div className="h-28.5 bg-[#F4F1ED] rounded-xl border border-[#D7CEC5] relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[radial-gradient(#D7CEC5_1px,transparent_1px)] [background-size:16px_16px] opacity-60"></div>
                {/* Horizontal pathway */}
                <div className="absolute w-full h-8 bg-[#E7DFD8]/60 top-1/2 -translate-y-1/2 flex items-center justify-center text-[10px] text-secondary font-bold font-mono">
                  ◀ WEST AVENUE EAST ▶
                </div>
                {/* Pin representing this shop */}
                <div
                  style={{ left: `${shop.x}%`, top: `${shop.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                >
                  <span className="absolute -inset-2.5 rounded-full bg-point/30 animate-ping" />
                  <div className="w-6 h-6 rounded-full bg-point border-2 border-white flex items-center justify-center text-xs shadow-md">
                    🪙
                  </div>
                  <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-point text-white text-[9.5px] font-black px-1.5 py-0.5 rounded shadow-sm whitespace-nowrap">
                    {shop.name}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Action Sidebar Panel (4 cols) */}
          <div className="lg:col-span-4 bg-white border border-[#D7CEC5] rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="font-extrabold text-sm text-secondary border-b border-[#E7DFD8] pb-2.5">
              🛍️ {language === 'ko' ? '도시락 담기 / 액션' : 'Lunchbox Basket'}
            </h3>

            {isCoinShop ? (
              <div className="space-y-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-[#7A746E] font-bold uppercase tracking-wider block">
                    {language === 'ko' ? '대표 엽전 도시락 메뉴' : 'Signature Coin Food'}
                  </span>
                  <div className="flex justify-between items-baseline mt-1">
                    <span className="font-black text-secondary text-sm">
                      {shop.menus.find((m) => m.coins === coinCost)?.name || shop.menus[0].name}
                    </span>
                    <span className="text-point-strong font-black text-sm">🪙 {coinCost}개</span>
                  </div>
                </div>

                <div className="bg-[#F4F1ED] rounded-xl p-3 border border-[#D7CEC5] space-y-1.5">
                  <div className="flex justify-between text-[11px] text-[#7A746E] font-bold">
                    <span>{language === 'ko' ? '보유 엽전' : 'My Coins'}</span>
                    <span>🪙 {lunchboxCoins}개</span>
                  </div>
                  <div className="flex justify-between text-[11px] text-[#7A746E] font-bold">
                    <span>{language === 'ko' ? '남은 예산' : 'Remaining Balance'}</span>
                    <span className="text-point-strong">🪙 {remainingCoins}개</span>
                  </div>
                  {packedCount > 0 && (
                    <div className="flex justify-between text-[11px] text-secondary font-black pt-1 border-t border-[#D7CEC5]">
                      <span>{language === 'ko' ? '이미 담은 수량' : 'Already packed'}</span>
                      <span>{packedCount}개</span>
                    </div>
                  )}
                </div>

                {/* Add/Insufficient Feedback Action button */}
                {successAnimation ? (
                  <div className="w-full bg-secondary text-white font-black text-xs py-3.5 rounded-xl text-center flex items-center justify-center gap-1.5 shadow-md">
                    <Check className="w-4 h-4" />
                    <span>{language === 'ko' ? '도시락에 담겼습니다!' : 'Packed to lunchbox!'}</span>
                  </div>
                ) : isAffordable ? (
                  <button
                    onClick={handleAddToLunchbox}
                    className="w-full bg-point hover:bg-point-strong text-white font-black text-xs py-3.5 rounded-xl text-center shadow-lg shadow-point/20 transition-all transform active:scale-98 flex items-center justify-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4 text-accent" />
                    <span>{language === 'ko' ? '도시락에 담기 +' : 'Add to Lunchbox +'}</span>
                  </button>
                ) : (
                  <div className="w-full bg-[#E7DFD8] text-[#7A746E] font-bold text-xs py-3.5 rounded-xl text-center cursor-not-allowed">
                    {language === 'ko' ? '엽전 예산이 부족합니다.' : 'Insufficient Coin Budget'}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <div className="bg-[#FDFBF9] border border-dashed border-[#D7CEC5] rounded-xl p-4 text-center">
                  <span className="text-xl inline-block mb-1.5">💳</span>
                  <p className="text-[11px] font-bold text-[#7A746E] leading-relaxed">
                    {language === 'ko'
                      ? '본 점포는 엽전 결제 비가맹점으로, 일반 카드/현금 결제만 제공합니다.'
                      : 'This shop is CARD/CASH ONLY and does not participate in the brass coin program.'}
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={() => {
                alert(language === 'ko' ? '🧭 점포 길찾기 기능 연동 완료 (도보 최단 루트)' : 'Compass Navigating to shop...');
              }}
              className="w-full bg-white border border-[#2A2826] text-[#2A2826] font-bold text-xs py-2.5 rounded-xl hover:bg-[#E7DFD8] transition-colors flex items-center justify-center gap-1.5"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>{language === 'ko' ? '상점 길찾기' : 'Find Route'}</span>
            </button>

            {/* Merchant Showcase Option for Foreigners */}
            <button
              onClick={onShowOrderShowcase}
              className="w-full bg-[#F4F1ED] border border-[#D7CEC5] text-secondary font-black text-xs py-2.5 rounded-xl hover:bg-secondary hover:text-white transition-all flex items-center justify-center gap-1.5"
            >
              <span>🌐 {language === 'ko' ? '상인에게 보여주기' : 'Show to Merchant'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
