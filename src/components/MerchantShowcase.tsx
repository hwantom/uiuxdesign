import React, { useState, useEffect } from 'react';
import { Volume2, ChevronLeft, Check, Languages, HelpCircle } from 'lucide-react';
import { Shop, shopsData } from '../data/marketData';

interface MerchantShowcaseProps {
  shopId: string;
  onClose: () => void;
  language: 'ko' | 'en';
}

export default function MerchantShowcase({ shopId, onClose, language }: MerchantShowcaseProps) {
  const shop = shopsData.find((s) => s.id === shopId) || shopsData[0];
  
  // Showcase State options
  const [selectedLanguage, setSelectedLanguage] = useState<'EN' | 'ZH' | 'JA'>('EN');
  const [selectedMenu, setSelectedMenu] = useState<string>(shop.menus[0]?.name || '');
  const [quantity, setQuantity] = useState<number>(1);
  const [isSpicy, setIsSpicy] = useState<boolean>(false);
  const [noNuts, setNoNuts] = useState<boolean>(false);
  const [isTakeout, setIsTakeout] = useState<boolean>(true);

  // Generate large Korean text and its translation based on user selections
  const getKoreanSentence = () => {
    let text = `${selectedMenu} ${quantity}개 주세요.`;
    const options: string[] = [];
    if (isSpicy) options.push('안 맵게 해주세요 (No spicy)');
    if (noNuts) options.push('견과류는 빼주세요 (No nuts)');
    if (isTakeout) options.push('포장해 주세요 (To go)');
    else options.push('여기서 먹고 갈게요 (Eat here)');

    if (options.length > 0) {
      text += `\n(${options.join(', ')})`;
    }
    return text;
  };

  const getPronunciationGuide = () => {
    // Basic romaji mapping for demo purposes
    return `${selectedMenu} ${quantity} gae ju-se-yo.`;
  };

  const getTranslation = () => {
    const optString = `${isTakeout ? 'Take-out' : 'Eat in'}${isSpicy ? ', Non-spicy' : ''}${noNuts ? ', No nuts' : ''}`;
    
    if (selectedLanguage === 'EN') {
      return `Please give me ${quantity} portion(s) of ${selectedMenu}. (${optString})`;
    }
    if (selectedLanguage === 'ZH') {
      return `请给我 ${quantity} 份 ${selectedMenu}。 (${isTakeout ? '打包' : '堂食'}${isSpicy ? '，不要辣' : ''}${noNuts ? '，不加坚果' : ''})`;
    }
    // Default JA
    return `どうぞ ${selectedMenu} を ${quantity} 個ください。 (${isTakeout ? '持ち帰り' : 'ここで食べる'}${isSpicy ? '、辛くしないで' : ''}${noNuts ? '、ナッツ抜き' : ''})`;
  };

  // Text-To-Speech Pronunciation Reader
  const handleSpeak = () => {
    if ('speechSynthesis' in window) {
      // Speak the Korean portion specifically
      const speechText = `${selectedMenu} ${quantity}개 주세요. ${isTakeout ? '포장해 주세요' : '여기서 먹고 갈게요'}`;
      const utterance = new SpeechSynthesisUtterance(speechText);
      utterance.lang = 'ko-KR';
      utterance.rate = 0.85; // slightly slower for clarity
      window.speechSynthesis.speak(utterance);
    } else {
      alert(language === 'ko' ? '이 브라우저는 음성 재생을 지원하지 않습니다.' : 'This browser does not support Speech Synthesis.');
    }
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-white" id="merchant-showcase-container">
      {/* Top bar header */}
      <div className="h-14 flex-shrink-0 border-b border-[#D7CEC5] bg-[#FDFBF9] flex items-center justify-between px-6 shadow-sm">
        <button
          onClick={onClose}
          className="flex items-center gap-1 text-xs font-bold text-secondary hover:text-point transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{language === 'ko' ? '상점 상세로 돌아가기' : 'Back to Shop'}</span>
        </button>
        <span className="text-xs font-black text-[#7A746E]">
          🌐 {language === 'ko' ? '외국인 주문 소통 가이드' : 'Show to Shopkeeper'}
        </span>
      </div>

      {/* Content wrapper */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6" id="merchant-showcase-content">
        
        {/* Helper Note for tourists */}
        <section className="bg-point/5 border border-point/20 rounded-2xl p-4 flex gap-3">
          <HelpCircle className="w-5 h-5 text-point flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-extrabold text-xs text-secondary">
              {language === 'ko' ? '상인 사장님께 화면을 그대로 보여주세요' : 'Show this screen to the market vendor'}
            </h4>
            <p className="text-[11px] text-[#7A746E] leading-relaxed">
              {language === 'ko'
                ? '한국어를 읽기 힘든 외국인분들을 위해 디자인되었습니다. 원하는 수량과 요청 사항을 칩으로 선택한 뒤, 큰 글씨 카드를 상인 사장님께 보여드리기만 하세요!'
                : 'Designed for global tourists who have difficulty speaking Korean. Select options below, then present the giant card to the shop keeper!'}
            </p>
          </div>
        </section>

        {/* Configurations Option Form */}
        <section className="bg-white border border-[#D7CEC5] rounded-2xl p-5 space-y-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-[#F4F1ED] pb-3">
            <h4 className="font-extrabold text-xs text-secondary">
              🛠️ {language === 'ko' ? '주문 옵션 및 구성' : 'Configure Order Details'}
            </h4>
            
            {/* Language switcher tab */}
            <div className="flex bg-[#F4F1ED] rounded-lg p-1 border border-[#D7CEC5]">
              {(['EN', 'ZH', 'JA'] as const).map((lang) => (
                <button
                  key={lang}
                  onClick={() => setSelectedLanguage(lang)}
                  className={`px-2.5 py-1 text-[10px] font-black rounded-md transition-all ${
                    selectedLanguage === lang
                      ? 'bg-secondary text-white shadow-sm'
                      : 'text-[#7A746E] hover:text-[#2A2826]'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {/* Menu Selection list */}
            <div className="space-y-1.5">
              <label className="text-[11px] text-[#7A746E] font-black block">
                {language === 'ko' ? '메뉴 선택' : 'Select Menu'}
              </label>
              <select
                value={selectedMenu}
                onChange={(e) => setSelectedMenu(e.target.value)}
                className="w-full bg-[#F4F1ED] border border-[#D7CEC5] rounded-xl py-2 px-3 text-xs font-bold text-secondary focus:outline-none"
              >
                {shop.menus.map((m, idx) => (
                  <option key={idx} value={m.name}>
                    {m.name} ({m.coins ? `🪙 ${m.coins}` : `${m.price}원`})
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity Stepper */}
            <div className="space-y-1.5">
              <label className="text-[11px] text-[#7A746E] font-black block">
                {language === 'ko' ? '주문 수량' : 'Quantity'}
              </label>
              <div className="flex items-center border border-[#D7CEC5] rounded-xl overflow-hidden bg-[#F4F1ED]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 font-black text-secondary hover:bg-secondary/5"
                >
                  -
                </button>
                <span className="flex-1 text-center text-xs font-black text-secondary">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 font-black text-secondary hover:bg-secondary/5"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Special Requests Toggle Chips */}
          <div className="space-y-2 pt-2">
            <span className="text-[11px] text-[#7A746E] font-black block">
              💡 {language === 'ko' ? '요청사항 추가 (칩 터치로 토글)' : 'Special Requests (Tap to toggle)'}
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setIsSpicy(!isSpicy)}
                className={`text-[11px] font-black px-3.5 py-2 rounded-xl border transition-all ${
                  isSpicy
                    ? 'bg-point text-white border-point'
                    : 'bg-white text-[#7A746E] border-[#D7CEC5]'
                }`}
              >
                🌶️ {language === 'ko' ? '안 맵게 해주세요' : 'No spicy (mild)'}
              </button>
              <button
                onClick={() => setNoNuts(!noNuts)}
                className={`text-[11px] font-black px-3.5 py-2 rounded-xl border transition-all ${
                  noNuts
                    ? 'bg-point text-white border-point'
                    : 'bg-white text-[#7A746E] border-[#D7CEC5]'
                }`}
              >
                🥜 {language === 'ko' ? '견과류 빼주세요' : 'No nuts'}
              </button>
              <button
                onClick={() => setIsTakeout(!isTakeout)}
                className={`text-[11px] font-black px-3.5 py-2 rounded-xl border transition-all ${
                  isTakeout
                    ? 'bg-secondary text-white border-secondary'
                    : 'bg-white text-[#7A746E] border-[#D7CEC5]'
                }`}
              >
                📦 {isTakeout ? (language === 'ko' ? '포장이요 (To go)' : 'Take-out') : (language === 'ko' ? '여기서 먹어요' : 'Eat here')}
              </button>
            </div>
          </div>
        </section>

        {/* GIANT SHOWCARD (The critical element to show the merchant) */}
        <section className="bg-gradient-to-br from-secondary to-[#2A2826] text-white rounded-3xl p-8 text-center space-y-6 shadow-xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-4 right-4 bg-accent/20 border border-accent/30 text-accent text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
            {shop.name}
          </div>

          <div className="space-y-4">
            <span className="text-[10px] text-accent font-black uppercase tracking-widest block">
              📢 {language === 'ko' ? '상인 사장님 확인 화면' : 'Show to Merchant'}
            </span>
            
            {/* Main giant sentence */}
            <div className="bg-white text-secondary rounded-2xl p-6 shadow-inner space-y-3">
              <h2 className="text-2xl md:text-3xl font-black leading-snug tracking-tight">
                {selectedMenu} <span className="text-point-strong">{quantity}개</span> 주세요.
              </h2>
              
              {/* Option secondary list in korean */}
              <div className="flex flex-wrap justify-center gap-1.5 pt-2 border-t border-[#F4F1ED] text-xs font-bold text-[#7A746E]">
                {isSpicy && <span className="bg-point/10 text-point px-2 py-0.5 rounded">🌶️ 안 맵게</span>}
                {noNuts && <span className="bg-point/10 text-point px-2 py-0.5 rounded">🥜 견과류 제외</span>}
                <span className="bg-secondary/10 text-secondary px-2 py-0.5 rounded">
                  {isTakeout ? '📦 포장' : '🍽️ 매장식사'}
                </span>
              </div>
            </div>

            {/* Pronunciation Guide (Latin) */}
            <div className="space-y-1 text-[#E7DFD8]">
              <p className="text-xs font-bold">🗣️ Romaji Pronunciation:</p>
              <p className="text-xs font-mono tracking-wide">
                "{getPronunciationGuide()}"
              </p>
            </div>

            {/* Translation for tourists */}
            <div className="pt-2 border-t border-white/10 text-xs text-accent font-medium leading-relaxed">
              <span>{getTranslation()}</span>
            </div>
          </div>

          {/* Voice Text-To-Speech Button */}
          <button
            onClick={handleSpeak}
            className="w-full bg-accent text-secondary hover:bg-accent/90 font-black text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg transition-colors"
          >
            <Volume2 className="w-4 h-4 animate-pulse" />
            <span>{language === 'ko' ? '🔊 한국어 발음 들려주기' : '🔊 Listen / Play Korean Voice'}</span>
          </button>
        </section>
      </div>
    </div>
  );
}
