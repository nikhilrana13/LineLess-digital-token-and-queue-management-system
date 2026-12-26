import { useState } from 'react';

export const useStepNavigation = (totalSteps) => {
  const [currentStep, setCurrentStep] = useState(1);

  return {
    currentStep,
    isFirstStep: currentStep === 1,
    isLastStep: currentStep === totalSteps,
    goNext: () => setCurrentStep((step) => Math.min(step + 1, totalSteps)),
    goBack: () => setCurrentStep((step) => Math.max(step - 1, 1)),
  };
};
