import Button from '../ui/Button';

export const StepNavigation = ({ currentStep, totalSteps, isFirstStep, isLastStep, onBack, onNext, onComplete, isLoading }) => (
  <div className="mt-10 flex items-center justify-between gap-3 border-t border-line pt-5">
    <Button variant="outline" size="lg" onClick={onBack} disabled={isFirstStep}>Back</Button>
    <p className="text-small text-content-muted" aria-live="polite">Step {currentStep} of {totalSteps}</p>
    {/* Separate keys stop one click from acting on both buttons */}
    {isLastStep ? (
      <Button key="complete" size="lg" onClick={onComplete} isLoading={isLoading} disabled={isLoading}>Complete Setup</Button>
    ) : (
      <Button key="next" size="lg" onClick={onNext}>Continue</Button>
    )}
  </div>
);
