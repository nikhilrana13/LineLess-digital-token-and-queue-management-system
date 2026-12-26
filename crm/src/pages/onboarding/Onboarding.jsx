import React from 'react';
import { useStepNavigation } from '../../hooks/useStepNavigation';
import { OnboardingLayout } from '../../components/onboarding/OnboardingLayout';
import { OnboardingHeader } from '../../components/onboarding/OnboardingHeader';
import { OnboardingStepper } from '../../components/onboarding/OnboardingStepper';
import { StepNavigation } from '../../components/onboarding/StepNavigation';
import { BusinessInformationStep } from '../../components/onboarding/BusinessInformationStep';
import { BusinessAddressStep } from '../../components/onboarding/BusinessAddressStep';
import { BusinessContactStep } from '../../components/onboarding/BusinessContactStep';
import { BusinessQueueSettingsStep } from '../../components/onboarding/BusinessQueueSettingsStep';

const steps = [
  { title: 'Business', description: 'Tell us about your business.', Component: BusinessInformationStep },
  { title: 'Address', description: 'Where can customers find you?', Component: BusinessAddressStep },
  { title: 'Contact', description: 'How can customers reach you?', Component: BusinessContactStep },
  { title: 'Queue settings', description: 'Set your hours and queue limits.', Component: BusinessQueueSettingsStep },
];

const Onboarding = () => {
  const { currentStep, isFirstStep, isLastStep, goNext, goBack } = useStepNavigation(steps.length);
  const activeStep = steps[currentStep - 1];

  return (
    <OnboardingLayout>
      <OnboardingHeader />
      <OnboardingStepper steps={steps} currentStep={currentStep} />

      <form onSubmit={(event) => event.preventDefault()} noValidate>
        <section className="mt-10">
          <h2 className="text-section">{activeStep.title}</h2>
          <p className="mb-6 mt-1 text-body text-content-muted">{activeStep.description}</p>
          {/* All steps stay mounted, so typed values survive Back and Continue */}
          {steps.map(({ title, Component }, index) => (
            <div key={title} hidden={index !== currentStep - 1}>
              <Component />
            </div>
          ))}
        </section>

        <StepNavigation
          currentStep={currentStep}
          totalSteps={steps.length}
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          onBack={goBack}
          onNext={goNext}
          onComplete={() => console.log('Complete Setup clicked')}
        />
      </form>
    </OnboardingLayout>
  );
};

export default Onboarding;

