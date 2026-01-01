import type { OnboardingStep } from '@/types';

export const onboardingSteps: OnboardingStep[] = [
  {
    id: 'age',
    question: "Let's start with the basics! How old are you?",
    field: 'age',
    type: 'number',
    unit: 'years',
  },
  {
    id: 'gender',
    question: 'What is your gender?',
    field: 'gender',
    type: 'select',
    options: [
      { label: 'Male', value: 'male' },
      { label: 'Female', value: 'female' },
      { label: 'Other', value: 'other' },
      { label: 'Prefer not to say', value: 'prefer-not-to-say' },
    ],
  },
  {
    id: 'height',
    question: 'What is your height?',
    field: 'height',
    type: 'number',
    unit: 'cm',
  },
  {
    id: 'weight',
    question: 'What is your current weight?',
    field: 'weight',
    type: 'number',
    unit: 'kg',
  },
  {
    id: 'fitnessGoal',
    question: 'What is your primary fitness goal?',
    field: 'fitnessGoal',
    type: 'select',
    options: [
      { label: '🎯 Weight Loss', value: 'weight-loss' },
      { label: '💪 Muscle Gain', value: 'muscle-gain' },
      { label: '⚡ Energy Boost', value: 'energy-boost' },
      { label: '🌟 General Wellness', value: 'general-wellness' },
    ],
  },
  {
    id: 'dietPreference',
    question: 'Do you have any dietary preferences?',
    field: 'dietPreference',
    type: 'select',
    options: [
      { label: '🍖 No restrictions', value: 'no-restrictions' },
      { label: '🥗 Vegetarian', value: 'vegetarian' },
      { label: '🌱 Vegan', value: 'vegan' },
      { label: '🥩 Keto', value: 'keto' },
      { label: '🌾 Low-carb', value: 'low-carb' },
      { label: '🥛 Lactose-free', value: 'lactose-free' },
      { label: '🌾 Gluten-free', value: 'gluten-free' },
    ],
  },
  {
    id: 'activityLevel',
    question: 'How would you describe your current activity level?',
    field: 'activityLevel',
    type: 'select',
    options: [
      { label: '🛋️ Sedentary (little to no exercise)', value: 'sedentary' },
      { label: '🚶 Lightly active (1-3 days/week)', value: 'lightly-active' },
      { label: '🏃 Moderately active (3-5 days/week)', value: 'moderately-active' },
      { label: '💪 Very active (6-7 days/week)', value: 'very-active' },
      { label: '🏋️ Extremely active (athlete level)', value: 'extremely-active' },
    ],
  },
];
