import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useStepNavigation } from '../../hooks/useStepNavigation';
import { OnboardingLayout } from '../../components/onboarding/OnboardingLayout';
import { OnboardingHeader } from '../../components/onboarding/OnboardingHeader';
import { OnboardingStepper } from '../../components/onboarding/OnboardingStepper';
import { StepNavigation } from '../../components/onboarding/StepNavigation';
import { BusinessInformationStep } from '../../components/onboarding/BusinessInformationStep';
import { BusinessAddressStep } from '../../components/onboarding/BusinessAddressStep';
import { BusinessContactStep } from '../../components/onboarding/BusinessContactStep';
import { BusinessQueueSettingsStep } from '../../components/onboarding/BusinessQueueSettingsStep';
import { useCreateBusinessMutation } from '../../redux/api/BusinessApi';
import handleApiError from '../../utils/handleApiError';

const steps = [
  { title: 'Business', description: 'Tell us about your business.', Component: BusinessInformationStep },
  { title: 'Address', description: 'Where can customers find you?', Component: BusinessAddressStep },
  { title: 'Contact', description: 'How can customers reach you?', Component: BusinessContactStep },
  { title: 'Queue settings', description: 'Set your hours and queue limits.', Component: BusinessQueueSettingsStep },
];

const Onboarding = () => {
  const navigate = useNavigate();
  const [createBusiness, { isLoading }] = useCreateBusinessMutation();
  const { currentStep, isFirstStep, isLastStep, goNext, goBack } = useStepNavigation(steps.length);
  const activeStep = steps[currentStep - 1];
  const {register,handleSubmit,trigger,setError,getValues,formState: { errors },} = useForm({
    mode: 'onSubmit',
    shouldUnregister: false,
    defaultValues: {
      address: { country: 'India' },
      timezone: 'Asia/Kolkata',
      averageServiceTime: 10,
      maxDailyTokens: 100,
      bookingEnabled: true,
    },
  });

  const stepFields = [
    ['businessName', 'description', 'category'],
    ['address.street', 'address.landmark', 'address.city', 'address.state', 'address.pincode', 'address.country'],
    [
      'contactDetails.phoneNumber',
      'contactDetails.email',
      'contactDetails.website',
      'socialMediaLinks.facebook',
      'socialMediaLinks.instagram',
      'socialMediaLinks.twitter',
    ],
    ['timezone', 'openingTime', 'closingTime', 'averageServiceTime', 'maxDailyTokens', 'bookingEnabled'],
  ];

  const handleNext = async () => {
    const isValid = await trigger(stepFields[currentStep - 1]);
    if (isValid) goNext();
  };

  const onSubmit = async (data) => {
    if (isLoading) return;

    try {
      const response = await createBusiness(data).unwrap();
      toast.success(response?.message || 'Business profile created successfully');
      navigate('/dashboard', { replace: true });
    } catch (error) {
      handleApiError(error, {
        setError,
        notify: toast.error,
        fallbackMessage: 'Business creation failed. Please try again.',
      });
    }
  };

  return (
    <OnboardingLayout>
      <OnboardingHeader />
      <OnboardingStepper steps={steps} currentStep={currentStep} />

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <section className="mt-10">
          <h2 className="text-section">{activeStep.title}</h2>
          <p className="mb-6 mt-1 text-body text-content-muted">{activeStep.description}</p>
          {/* All steps stay mounted, so typed values survive Back and Continue */}
          {steps.map(({ title, Component }, index) => (
            <div key={title} hidden={index !== currentStep - 1}>
              <Component register={register} errors={errors} getValues={getValues} />
            </div>
          ))}
        </section>

        <StepNavigation
          currentStep={currentStep}
          totalSteps={steps.length}
          isFirstStep={isFirstStep}
          isLastStep={isLastStep}
          onBack={goBack}
          onNext={handleNext}
          onComplete={handleSubmit(onSubmit)}
          isLoading={isLoading}
        />
      </form>
    </OnboardingLayout>
  );
};

export default Onboarding;

