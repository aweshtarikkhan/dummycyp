import { cn } from "@/lib/cn";

interface Step {
  id: number;
  label: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  className?: string;
}

export default function Stepper({ steps, currentStep, className }: StepperProps) {
  return (
    <div className={cn("flex items-center", className)}>
      {steps.map((step, i) => (
        <div key={step.id} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-colors",
                currentStep > step.id
                  ? "bg-success-600 text-white"
                  : currentStep === step.id
                  ? "bg-brand-700 text-white"
                  : "bg-neutral-200 text-neutral-500"
              )}
            >
              {currentStep > step.id ? (
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                step.id
              )}
            </div>
            <span
              className={cn(
                "mt-1 hidden text-xs sm:block",
                currentStep === step.id ? "font-medium text-brand-700" : "text-neutral-500"
              )}
            >
              {step.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div
              className={cn(
                "h-0.5 w-12 sm:w-20 mx-2 transition-colors",
                currentStep > step.id ? "bg-success-600" : "bg-neutral-200"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
