import React, { useState } from 'react';
import { Minus, Plus, Trash2, Check, Sparkles, Navigation } from 'lucide-react';
import { Shop, shopsData } from '../data/marketData';

interface LunchboxItem {
  id: string; // unique item transaction id or shopId
  shopId: string;
  shopName: string;
  menuName: string;
  coins: number;
}

interface LunchboxMakerProps {
  lunchboxCoins: number;
  setLunchboxCoins: (coins: number) => void;
  lunchboxItems: LunchboxItem[];
  setLunchboxItems: React.Dispatch<React.SetStateAction<LunchboxItem[]>>;
  onNavigateToMap: () => void;
  language: 'ko' | 'en';
}

export default function LunchboxMaker({
  lunchboxCoins,
  setLunchboxCoins,
  lunchboxItems,
  setLunchboxItems,
  onNavigateToMap,
  language,
}: LunchboxMakerProps) {
  const [completeAlert, setCompleteAlert] = useState<boolean>(false);

  // Filter shops that accept coins (Yeopjeon)
  const coinShops = shopsData.filter((shop) => shop.paymentMethods.includes('엽전'));

  // Calculate loaded coins
  const loadedCoins = lunchboxItems.reduce((sum, item) => sum + item.coins, 0);
  const remainingCoins = lunchboxCoins - loadedCoins;

  // Handle adding a shop signature menu to the lunchbox
  const handleAddItem = (shop: Shop) => {
    const coinCost = shop.coinPrice || 5;
    if (remainingCoins < coinCost) return; // Insufficient coins

    // We assume they add the first menu representing the coin price
    const menu = shop.menus.find((m) => m.coins === coinCost) || shop.menus[0];

    const newItem: LunchboxItem = {
      id: `${shop.id}-${Date.now()}`,
      shopId: shop.id,
      shopName: shop.name,
      menuName: menu.name,
      coins: coinCost,
    };

    setLunchboxItems((prev) => [...prev, newItem]);
  };

  // Handle removing an item from the tray
  const handleRemoveItem = (id: string) => {
    setLunchboxItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Stepper adjustments for total coin budget
  const adjustTotalCoins = (amount: number) => {
    const newTotal = lunchboxCoins + amount;
    if (newTotal < 10) return; // Min 10 coins
    if (newTotal > 40) return; // Max 40 coins
    if (newTotal < loadedCoins) return; // Cannot set lower than what is already packed
    setLunchboxCoins(newTotal);
  };

  // Percent loaded
  const fillPercent = Math.min(100, (loadedCoins / lunchboxCoins) * 100);

  return (
    <div className="flex-1 flex flex-col min-w-0" id="lunchbox-maker-container">
      {/* Top breadcrumb header */}
      <div className="h-14 flex-shrink-0 border-b border-[#D7CEC5] bg-white flex items-center justify-between px-6 shadow-sm">
        <div className="flex items-center gap-2 text-xs font-bold text-[#7A746E]">
          <span>{language === 'ko' ? '통인시장' : 'Tongin Market'}</span>
          <span>/</span>
          <span className="text-secondary font-black">{language === 'ko' ? '엽전도시락 만들기' : 'Coin Lunchbox'}</span>
          <span className="ml-3 text-[10.5px] font-bold text-point bg-point/10 px-2 py-0.5 rounded-full">
            🪙 {language === 'ko' ? '엽전 1개 = 500원' : '1 Coin = 500 KRW'}
          </span>
        </div>
      </div>

      {/* Main split work space */}
      <div className="flex-1 overflow-y-auto p-6" id="lunchbox-main">
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Panel: Budgeting & My Tray (4 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Total Budget Stepper */}
            <div className="bg-white rounded-2xl border-2 border-point p-5 shadow-sm space-y-4">
              <div className="flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-[#7A746E] font-bold uppercase tracking-wider">
                    {language === 'ko' ? '내 엽전 예산 설정' : 'My Coin Budget'}
                  </span>
                  <h3 className="text-xl font-black text-point-strong mt-0.5">
                    🪙 {lunchboxCoins} {language === 'ko' ? '개 구입' : 'Coins'}
                  </h3>
                  <p className="text-[10.5px] text-[#7A746E] mt-1 font-mono font-bold">
                    = { (lunchboxCoins * 500).toLocaleString() } {language === 'ko' ? '원' : 'KRW'}
                  </p>
                </div>

                {/* Stepper Buttons */}
                <div className="flex items-center border border-[#D7CEC5] rounded-xl overflow-hidden bg-[#FDFBF9]">
                  <button
                    onClick={() => adjustTotalCoins(-2)}
                    className="p-3 text-[#7A746E] hover:bg-[#E7DFD8] transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-black text-sm text-secondary font-mono">{lunchboxCoins}</span>
                  <button
                    onClick={() => adjustTotalCoins(2)}
                    className="p-3 text-[#7A746E] hover:bg-[#E7DFD8] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Coins Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px] font-bold">
                  <span className="text-[#7A746E]">
                    {language === 'ko' ? `담음: ${loadedCoins}엽전` : `Packed: ${loadedCoins} Coins`}
                  </span>
                  <span className="text-point-strong">
                    {language === 'ko' ? `남음: ${remainingCoins}엽전` : `Remaining: ${remainingCoins} Coins`}
                  </span>
                </div>
                {/* Visual Bar */}
                <div className="h-3.5 bg-[#E7DFD8] rounded-full overflow-hidden border border-[#D7CEC5] shadow-inner p-0.5">
                  <div
                    style={{ width: `${fillPercent}%` }}
                    className="h-full bg-gradient-to-r from-point to-point-strong rounded-full transition-all duration-500"
                  ></div>
                </div>
              </div>
            </div>

            {/* My Lunchbox Tray */}
            <div className="bg-white rounded-2xl border border-[#D7CEC5] p-5 shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b border-[#E7DFD8] pb-3">
                <h4 className="font-extrabold text-sm text-secondary">
                  🍱 {language === 'ko' ? '내 도시락 트레이' : 'My Lunchbox Tray'}
                </h4>
                <span className="text-[10px] text-[#7A746E] font-bold">
                  {lunchboxItems.length} {language === 'ko' ? '품목 담김' : 'items packed'}
                </span>
              </div>

              {/* Grid Tray Slots Representation (12 slot limits/visual representation) */}
              <div className="grid grid-cols-2 gap-3.5" id="lunchbox-tray-grid">
                {lunchboxItems.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#F4F1ED] border border-secondary/20 rounded-xl p-3 flex flex-col justify-between h-24 hover:border-point transition-all relative group shadow-sm"
                  >
                    <button
                      onClick={() => handleRemoveItem(item.id)}
                      className="absolute top-2 right-2 text-red-500 hover:bg-red-50 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <div>
                      <span className="text-[10px] font-black text-secondary block truncate pr-5">
                        {item.shopName}
                      </span>
                      <span className="text-[11px] font-medium text-[#7A746E] block truncate mt-0.5">
                        {item.menuName}
                      </span>
                    </div>
                    <div className="flex justify-between items-center border-t border-[#E7DFD8] pt-1.5 mt-1">
                      <span className="text-[10px] text-point font-black">🪙 {item.coins}개</span>
                      <span className="text-[9px] bg-[#7C8A70]/10 text-[#7C8A70] font-extrabold px-1.5 py-0.5 rounded">
                        ✓ OK
                      </span>
                    </div>
                  </div>
                ))}

                {/* Empty Placeholder Slot (Always show at least up to 4 items slots) */}
                {Array.from({ length: Math.max(2, 4 - lunchboxItems.length) }).map((_, i) => (
                  <div
                    key={`empty-${i}`}
                    className="border-2 border-dashed border-[#D7CEC5] rounded-xl flex flex-col items-center justify-center text-[#7A746E] h-24 bg-[#FDFBF9]"
                  >
                    <span className="text-xl">🍱</span>
                    <span className="text-[10px] font-bold mt-1">
                      {language === 'ko' ? '골라 담기' : 'Choose Menu'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Complete Actions */}
              <div className="pt-2">
                <button
                  disabled={lunchboxItems.length === 0}
                  onClick={() => setCompleteAlert(true)}
                  className={`w-full text-center font-black py-3.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 ${
                    lunchboxItems.length > 0
                      ? 'bg-[#423E3B] text-white hover:bg-[#2A2826] shadow-md transform active:scale-98 cursor-pointer'
                      : 'bg-[#E7DFD8] text-[#7A746E] cursor-not-allowed'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-accent" />
                  <span>{language === 'ko' ? '도시락 완성 · 동선 보기' : 'Complete Box & Check Path'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel: Shoppable Coin Partners (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex justify-between items-center border-b border-[#D7CEC5] pb-3">
              <div>
                <h3 className="font-extrabold text-base text-secondary">
                  🪙 {language === 'ko' ? '엽전 사용 가능 점포' : 'Yeopjeon Partner Shops'}
                </h3>
                <p className="text-xs text-[#7A746E] mt-0.5">
                  {language === 'ko' ? '엽전 가맹점 리스트입니다. (도시락에 담을 메뉴 선택)' : 'Choose signature portions from our brass coin partners.'}
                </p>
              </div>
            </div>

            {/* Partners Grid */}
            <div className="grid md:grid-cols-2 gap-4">
              {coinShops.map((shop) => {
                const coinCost = shop.coinPrice || 5;
                const isAffordable = remainingCoins >= coinCost;
                
                // Count how many times this shop's item is in the tray
                const packCount = lunchboxItems.filter((i) => i.shopId === shop.id).length;

                return (
                  <div
                    key={shop.id}
                    className={`bg-white/80 backdrop-blur-sm rounded-2xl border p-4 flex flex-col justify-between space-y-4 transition-all duration-300 relative overflow-hidden hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#B57E42]/10 ${
                      packCount > 0 ? 'border-[#B57E42] shadow-md ring-2 ring-[#B57E42]/20' : 'border-white/60 hover:border-white/80'
                    }`}
                  >
                    {packCount > 0 && (
                      <div className="absolute top-0 right-0 bg-point text-white text-[9.5px] font-black px-2.5 py-1 rounded-bl-lg shadow-sm">
                        {packCount} {language === 'ko' ? '개 담음' : 'Packed'}
                      </div>
                    )}

                    <div className="space-y-1">
                      <span className="text-[10px] text-[#7A746E] font-bold block">{shop.subCategory}</span>
                      <h4 className="font-extrabold text-sm text-secondary">{shop.name}</h4>
                      <p className="text-[11px] text-[#7A746E] leading-normal line-clamp-2">
                        {shop.description}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E7DFD8] flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10.5px] text-[#7A746E] block font-medium">대표 엽전 메뉴</span>
                        <span className="text-xs font-extrabold text-[#2A2826] block truncate max-w-[140px]">
                          {shop.menus.find((m) => m.coins === coinCost)?.name || shop.menus[0].name}
                        </span>
                      </div>

                      {/* Buy Portions Button */}
                      {isAffordable ? (
                        <button
                          onClick={() => handleAddItem(shop)}
                          className="bg-gradient-to-r from-[#B57E42] to-[#A67C52] text-white font-extrabold text-xs py-2 px-3.5 rounded-xl hover:from-[#423E3B] hover:to-[#2A2826] hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300 flex items-center gap-1.5 shadow-sm shadow-[#B57E42]/30"
                        >
                          <span>🪙 {coinCost}</span>
                          <span>{language === 'ko' ? '담기 +' : 'Add'}</span>
                        </button>
                      ) : (
                        <button
                          disabled
                          className="bg-[#E7DFD8] text-[#7A746E] font-extrabold text-xs py-2 px-3.5 rounded-xl cursor-not-allowed"
                        >
                          {language === 'ko' ? '잔액 부족' : 'No Balance'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Complete Celebration Alert Backdrop */}
      {completeAlert && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 text-center space-y-5 shadow-2xl border border-[#423E3B]/15">
            <span className="text-4xl inline-block animate-bounce">🎉</span>
            <div className="space-y-1">
              <h3 className="text-lg font-black text-[#423E3B]">
                {language === 'ko' ? '엽전도시락이 완성되었습니다!' : 'Lunchbox completed!'}
              </h3>
              <p className="text-xs text-[#7A746E] leading-relaxed">
                {language === 'ko'
                  ? '축하합니다! 직접 조리하고 선택하신 맛있는 메뉴들로 트레이가 채워졌습니다. 이제 생성된 점포 동선을 따라 상인들과 엽전을 교환하며 맛있는 식사를 시작해 보세요.'
                  : 'Congratulations! Your lunchbox tray is filled. Proceed to map to trace the optimal walking path to collect your portion meals.'}
              </p>
            </div>

            {/* List of packed spots */}
            <div className="bg-[#F4F1ED] rounded-xl p-3 border border-[#D7CEC5] text-left max-h-36 overflow-y-auto space-y-1">
              {lunchboxItems.map((item, index) => (
                <div key={item.id} className="flex justify-between text-[11px] font-bold text-[#423E3B]">
                  <span>
                    {index + 1}. {item.shopName} ({item.menuName})
                  </span>
                  <span className="text-[#B08968]">🪙 {item.coins}개</span>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setCompleteAlert(false)}
                className="flex-1 bg-white border border-[#D7CEC5] text-[#7A746E] font-bold text-xs py-2.5 rounded-xl hover:bg-[#FDFBF9]"
              >
                {language === 'ko' ? '돌아가기' : 'Cancel'}
              </button>
              <button
                onClick={onNavigateToMap}
                className="flex-1 bg-[#423E3B] text-white font-extrabold text-xs py-2.5 rounded-xl hover:bg-[#2A2826] shadow-md flex items-center justify-center gap-1.5"
              >
                <Navigation className="w-3.5 h-3.5 text-accent" />
                <span>{language === 'ko' ? '지도로 동선 확인' : 'Check path'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
