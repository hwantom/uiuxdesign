import React, { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, X } from 'lucide-react';
import { onboardingQuestions, OnboardingAnswer } from '../data/marketData';

interface AiOnboardingProps {
  onClose: () => void;
  onComplete: (answers: OnboardingAnswer) => void;
  language: 'ko' | 'en';
}

export default function AiOnboarding({ onClose, onComplete, language }: AiOnboardingProps) {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<OnboardingAnswer>({
    purpose: '',
    withWho: '',
    interest: '',
    preference: '',
  });

  const activeQuestion = onboardingQuestions[currentStep];

  const handleSelectOption = (optionId: string) => {
    const key = activeQuestion.id as keyof OnboardingAnswer;
    setAnswers((prev) => ({
      ...prev,
      [key]: optionId,
    }));

    // If step is 0 (purpose) and they clicked "any" (그냥 추천받기), complete immediately with defaults
    if (currentStep === 0 && optionId === 'any') {
      onComplete({
        purpose: 'any',
        withWho: 'friend',
        interest: 'snack',
        preference: 'hidden',
      });
    }
  };

  const handleNext = () => {
    // Check if they answered the current question
    const key = activeQuestion.id as keyof OnboardingAnswer;
    if (!answers[key]) {
      alert(language === 'ko' ? '옵션을 하나 이상 선택해주세요.' : 'Please select an option.');
      return;
    }

    if (currentStep < onboardingQuestions.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Finished all 4 steps!
      onComplete(answers);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const currentSelectionValue = answers[activeQuestion.id as keyof OnboardingAnswer];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" id="onboarding-modal-overlay">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-secondary/15 relative flex flex-col space-y-6" id="onboarding-modal-body">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#D7CEC5] hover:text-[#2A2826] transition-colors p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Progress dots at the top */}
        <div className="flex gap-2.5" id="onboarding-progress-dots">
          {onboardingQuestions.map((_, idx) => (
            <div
              key={idx}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                idx <= currentStep ? 'bg-point' : 'bg-[#E7DFD8]'
              }`}
            ></div>
          ))}
        </div>

        {/* Step Indicator and Title */}
        <div className="space-y-1">
          <div className="flex justify-between items-center text-[10.5px] font-black tracking-wider text-point-strong">
            <span>{activeQuestion.stepLabel}</span>
            <span>{currentStep + 1} / 4</span>
          </div>
          <h3 className="text-lg font-black text-secondary tracking-tight">
            {activeQuestion.title}
          </h3>
          <p className="text-xs text-[#7A746E] font-medium">
            {activeQuestion.subtitle}
          </p>
        </div>

        {/* Option Grid Cards */}
        <div className="grid grid-cols-2 gap-3" id="onboarding-options-grid">
          {activeQuestion.options.map((option) => {
            const isSelected = currentSelectionValue === option.id;
            return (
              <div
                key={option.id}
                onClick={() => handleSelectOption(option.id)}
                className={`border-2 rounded-xl p-4 cursor-pointer text-center space-y-1.5 transition-all transform hover:scale-102 ${
                  isSelected
                    ? 'border-point bg-point/5 shadow-md shadow-point/5 scale-102 ring-1 ring-point'
                    : 'border-[#D7CEC5] hover:border-[#B8AEA5]'
                }`}
                id={`option-${option.id}`}
              >
                <div className="text-xl">{option.label.split(' ')[0]}</div>
                <div className="font-extrabold text-xs text-secondary">
                  {option.label.split(' ').slice(1).join(' ')}
                </div>
                <p className="text-[10px] text-[#7A746E] leading-normal font-medium">
                  {option.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Navigation Action Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-[#E7DFD8]">
          {currentStep > 0 ? (
            <button
              onClick={handleBack}
              className="flex items-center gap-1.5 text-xs font-bold text-[#7A746E] hover:text-[#2A2826] transition-colors py-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{language === 'ko' ? '이전 단계' : 'Back'}</span>
            </button>
          ) : (
            <button
              onClick={onClose}
              className="text-xs font-bold text-[#D7CEC5] hover:text-[#7A746E] transition-colors py-2"
            >
              {language === 'ko' ? '다음에 하기' : 'Skip'}
            </button>
          )}

          <button
            onClick={handleNext}
            className={`font-black text-xs py-3 px-6 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-md ${
              currentSelectionValue
                ? 'bg-secondary text-white hover:bg-secondary/95 shadow-secondary/15 transform active:scale-98'
                : 'bg-[#E7DFD8] text-[#7A746E] cursor-not-allowed'
            }`}
          >
            <span>{currentStep === onboardingQuestions.length - 1 ? (language === 'ko' ? '완성하기' : 'Finish') : (language === 'ko' ? '다음으로' : 'Next')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
