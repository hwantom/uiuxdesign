import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import LandingHome from './components/LandingHome';
import MarketHome from './components/MarketHome';
import InteractiveMap from './components/InteractiveMap';
import LunchboxMaker from './components/LunchboxMaker';
import CourseDetail from './components/CourseDetail';
import ShopDetail from './components/ShopDetail';
import AiOnboarding from './components/AiOnboarding';
import AiResult from './components/AiResult';
import Amenities from './components/Amenities';
import FoodsCurator from './components/FoodsCurator';
import LunchboxGuide from './components/LunchboxGuide';
import MerchantShowcase from './components/MerchantShowcase';
import AdminReport from './components/AdminReport';
import { OnboardingAnswer } from './data/marketData';

interface LunchboxItem {
  id: string;
  shopId: string;
  shopName: string;
  menuName: string;
  coins: number;
}

export default function App() {
  // Navigation & View mode states
  const [currentView, setCurrentView] = useState<string>('landing'); // 'landing' | 'home' | 'map' | 'lunchbox' | 'course' | 'ai-result' | 'shop' | 'amenities'
  const [selectedShopId, setSelectedShopId] = useState<string>('jamidang');
  const [selectedCourseId, setSelectedCourseId] = useState<string>('snack-round');
  const [language, setLanguage] = useState<'ko' | 'en' | 'zh'>('ko');

  // Interactive Lunchbox Engine states
  const [lunchboxCoins, setLunchboxCoins] = useState<number>(20); // Base Yeopjeons bought
  const [lunchboxItems, setLunchboxItems] = useState<LunchboxItem[]>([]);

  // AI Recommendation engine states
  const [onboardingOpen, setOnboardingOpen] = useState<boolean>(false);
  const [onboardingAnswers, setOnboardingAnswers] = useState<OnboardingAnswer | null>(null);

  // Handle navigation requests
  const handleNavigate = (view: string) => {
    if (view === 'landing') {
      setCurrentView('landing');
    } else {
      setCurrentView(view);
    }
  };

  const handleSelectMarket = (marketId: string) => {
    if (marketId === 'tongin') {
      setCurrentView('home');
    }
  };

  const handleSelectShop = (shopId: string) => {
    setSelectedShopId(shopId);
    setCurrentView('shop');
  };

  const handleSelectCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    setCurrentView('course');
  };

  // Complete AI onboarding quiz
  const handleCompleteOnboarding = (answers: OnboardingAnswer) => {
    setOnboardingAnswers(answers);
    setOnboardingOpen(false);
    setCurrentView('ai-result');
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#F4F1ED] font-sans" id="manjang-app-root">
      

      {/* Main Content Split Space */}
      <div className="flex-1 min-h-0 flex overflow-hidden relative">
        
        <div className="flex-1 min-h-0 flex overflow-hidden bg-white">
          {/* Sidebar Navigation - Locked except in Landing mode */}
          {currentView !== 'landing' && (
            <Sidebar
              currentView={currentView}
              onNavigate={handleNavigate}
              onStartOnboarding={() => setOnboardingOpen(true)}
              language={language}
              onChangeLanguage={setLanguage}
            />
          )}

          {/* Main Application Frame Router */}
          <div className="flex-1 min-h-0 flex flex-col min-w-0 bg-[#F4F1ED] h-full overflow-hidden">
            {currentView === 'landing' && (
              <LandingHome 
                onSelectMarket={handleSelectMarket} 
                language={language} 
                onChangeLanguage={setLanguage}
              />
            )}
            {currentView === 'home' && (
              <MarketHome
                onNavigate={handleNavigate}
                onSelectShop={handleSelectShop}
                onStartOnboarding={() => setOnboardingOpen(true)}
                language={language}
              />
            )}
            {currentView === 'map' && (
              <InteractiveMap onSelectShop={handleSelectShop} language={language} />
            )}
            {currentView === 'lunchbox' && (
              <LunchboxMaker
                lunchboxCoins={lunchboxCoins}
                setLunchboxCoins={setLunchboxCoins}
                lunchboxItems={lunchboxItems}
                setLunchboxItems={setLunchboxItems}
                onNavigateToMap={() => setCurrentView('map')}
                language={language}
              />
            )}
            {currentView === 'course' && (
              <CourseDetail
                selectedCourseId={selectedCourseId}
                onSelectCourse={setSelectedCourseId}
                onNavigateToShop={handleSelectShop}
                language={language}
              />
            )}
            {currentView === 'shop' && (
              <ShopDetail
                shopId={selectedShopId}
                onNavigateBack={() => setCurrentView('home')}
                lunchboxCoins={lunchboxCoins}
                lunchboxItems={lunchboxItems}
                setLunchboxItems={setLunchboxItems}
                language={language}
                onShowOrderShowcase={() => setCurrentView('order')}
              />
            )}
            {currentView === 'foods' && (
              <FoodsCurator
                onSelectShop={handleSelectShop}
                language={language}
              />
            )}
            {currentView === 'lunchbox-guide' && (
              <LunchboxGuide
                onNavigateToLunchbox={() => setCurrentView('lunchbox')}
                onNavigateToMap={() => setCurrentView('map')}
                language={language}
              />
            )}
            {currentView === 'order' && (
              <MerchantShowcase
                shopId={selectedShopId}
                onClose={() => setCurrentView('shop')}
                language={language}
              />
            )}
            {currentView === 'admin-report' && (
              <AdminReport
                language={language}
              />
            )}
            {currentView === 'ai-result' && onboardingAnswers && (
              <AiResult
                answers={onboardingAnswers}
                onSelectShop={handleSelectShop}
                onNavigateToMap={() => setCurrentView('map')}
                onNavigateToCourse={handleSelectCourse}
                onReOnboard={() => setOnboardingOpen(true)}
                language={language}
              />
            )}
            {currentView === 'amenities' && (
              <Amenities language={language} />
            )}
          </div>
        </div>

      </div>

      {/* Full screen AI recommendation modal (Onboarding questions overlay) */}
      {onboardingOpen && (
        <AiOnboarding
          onClose={() => setOnboardingOpen(false)}
          onComplete={handleCompleteOnboarding}
          language={language}
        />
      )}
    </div>
  );
}
