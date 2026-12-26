import React from 'react';

const circle = {
  completed: 'border-primary bg-primary text-content-inverse',
  active: 'border-primary bg-primary-soft text-primary ring-2 ring-primary',
  upcoming: 'border-line-strong bg-card text-content-muted',
};

export const OnboardingStepper = ({ steps, currentStep }) => (
  <nav aria-label="Setup progress" className="mt-8">
    {/* Mobile: compact bar */}
    <div className="sm:hidden">
      <p className="text-label">{steps[currentStep - 1].title}</p>
      <div className="mt-2 flex gap-1.5" aria-hidden="true">
        {steps.map((step, index) => (
          <span key={step.title} className={`h-1 flex-1 rounded-full ${index < currentStep ? 'bg-primary' : 'bg-line'}`} />
        ))}
      </div>
    </div>

    <ol className="hidden items-start sm:flex">
      {steps.map((step, index) => {
        const number = index + 1;
        const state = number < currentStep ? 'completed' : number === currentStep ? 'active' : 'upcoming';
        return (
          <li key={step.title} aria-current={state === 'active' ? 'step' : undefined} className="relative flex flex-1 flex-col items-center text-center">
            {index > 0 && (
              <span aria-hidden="true" className={`absolute right-1/2 top-4 mr-6 h-px w-[calc(100%-3rem)] ${number <= currentStep ? 'bg-primary' : 'bg-line'}`} />
            )}
            <span className={`flex h-8 w-8 items-center justify-center rounded-full border text-label ${circle[state]}`}>
              {state === 'completed' ? '✓' : number}
            </span>
            <span className={`mt-2 px-1 text-small ${state === 'upcoming' ? 'text-content-muted' : 'font-medium text-content'}`}>{step.title}</span>
            <span className="sr-only">{state}</span>
          </li>
        );
      })}
    </ol>
  </nav>
);
