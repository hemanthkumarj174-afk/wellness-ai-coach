import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import type { UserProfile, OnboardingStep } from '@/types';

interface OnboardingFlowProps {
  steps: OnboardingStep[];
  onComplete: (profile: UserProfile) => void;
}

export default function OnboardingFlow({ steps, onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>({});

  const step = steps[currentStep];
  const progress = ((currentStep + 1) / steps.length) * 100;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(profile);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleValueChange = (value: string | number) => {
    setProfile({
      ...profile,
      [step.field]: value,
    });
  };

  const isStepValid = () => {
    const value = profile[step.field];
    if (step.type === 'number') {
      return typeof value === 'number' && value > 0;
    }
    return value !== undefined && value !== null && value !== '';
  };

  return (
    <div className="container mx-auto px-4 pb-12 max-w-2xl">
      <div className="space-y-6">
        {/* Progress */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Step {currentStep + 1} of {steps.length}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Question Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{step.question}</CardTitle>
            <CardDescription>
              {currentStep === 0 && "This helps me personalize your wellness journey"}
              {currentStep === steps.length - 1 && "Last question! We're almost ready to start"}
              {currentStep > 0 && currentStep < steps.length - 1 && "Your answer helps me provide better guidance"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {step.type === 'number' ? (
              <div className="space-y-2">
                <Label htmlFor={step.id}>
                  {step.question.includes('age') ? 'Age' : 
                   step.question.includes('height') ? 'Height' : 
                   step.question.includes('weight') ? 'Weight' : 'Value'}
                  {step.unit && ` (${step.unit})`}
                </Label>
                <Input
                  id={step.id}
                  type="number"
                  value={profile[step.field] || ''}
                  onChange={(e) => handleValueChange(Number(e.target.value))}
                  placeholder={`Enter your ${step.field}`}
                  className="text-lg"
                  autoFocus
                />
              </div>
            ) : (
              <div className="space-y-2">
                <Label htmlFor={step.id}>Select an option</Label>
                <Select
                  value={profile[step.field] as string}
                  onValueChange={handleValueChange}
                >
                  <SelectTrigger id={step.id} className="text-lg">
                    <SelectValue placeholder="Choose..." />
                  </SelectTrigger>
                  <SelectContent>
                    {step.options?.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex gap-3 pt-4">
              {currentStep > 0 && (
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="flex-1"
                >
                  Back
                </Button>
              )}
              <Button
                onClick={handleNext}
                disabled={!isStepValid()}
                className="flex-1"
              >
                {currentStep === steps.length - 1 ? (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Complete Setup
                  </>
                ) : (
                  <>
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Steps Indicator */}
        <div className="flex justify-center gap-2">
          {steps.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentStep
                  ? 'w-8 bg-primary'
                  : index < currentStep
                  ? 'w-2 bg-primary'
                  : 'w-2 bg-muted'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
