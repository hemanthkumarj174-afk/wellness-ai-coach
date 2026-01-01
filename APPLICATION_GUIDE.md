# AI Wellness Coach - Application Guide

## Overview
A 24/7 AI-powered wellness coaching platform providing personalized guidance on fitness, nutrition, and healthy lifestyle habits through interactive conversations.

## Key Features

### 1. User Onboarding
- Step-by-step conversational data collection
- Collects: age, gender, height, weight, fitness goals, diet preferences, activity level
- Progress tracking with visual indicators
- Friendly, encouraging interface

### 2. AI Chat Interface
- Real-time streaming responses from Gemini 2.5 Flash
- Markdown-formatted advice with rich formatting
- Personalized guidance based on user profile
- Context-aware conversations

### 3. Personalized Guidance
- Daily diet suggestions with everyday foods
- Beginner-friendly workout plans (equipment-free by default)
- Healthy habits tips (hydration, sleep, stress management)
- Motivational messaging

### 4. User Profile Dashboard
- Quick stats display showing user information
- Visual representation of fitness goals
- Easy access to key metrics

## Technical Stack
- **Framework**: React 18 + TypeScript + Vite
- **UI Components**: shadcn/ui + Tailwind CSS
- **AI Integration**: Gemini 2.5 Flash API with streaming
- **Markdown Rendering**: Streamdown
- **Icons**: Lucide React

## Color Theme
- **Primary (Green)**: HSL(142, 76%, 36%) - Represents health and vitality
- **Secondary (Orange)**: HSL(25, 95%, 53%) - Represents energy and motivation
- **Accent**: Subtle variations for cards and backgrounds

## Project Structure
```
src/
├── components/
│   ├── wellness/
│   │   ├── WelcomeScreen.tsx      # Initial welcome screen
│   │   ├── OnboardingFlow.tsx     # 7-step onboarding
│   │   └── ChatMessage.tsx        # Chat message display
│   └── ui/                        # shadcn/ui components
├── config/
│   └── onboarding.ts              # Onboarding step configuration
├── services/
│   └── llmService.ts              # LLM API integration
├── types/
│   └── index.ts                   # TypeScript interfaces
└── pages/
    └── WellnessCoach.tsx          # Main application page
```

## How It Works

### Onboarding Flow
1. User sees welcome screen with friendly introduction
2. Clicks "Start Your Wellness Journey"
3. Answers 7 questions one at a time:
   - Age (number input)
   - Gender (select)
   - Height in cm (number input)
   - Weight in kg (number input)
   - Fitness goal (select)
   - Diet preference (select)
   - Activity level (select)
4. Profile is saved and chat interface opens

### Chat Experience
1. AI greets user with personalized welcome message
2. User can ask questions about:
   - Diet and meal planning
   - Exercise routines
   - Healthy habits
   - Motivation and consistency
3. AI provides streaming responses with:
   - Personalized advice based on profile
   - Safe, balanced recommendations
   - Actionable next steps
   - Encouraging messages

### AI Personality
- Friendly and supportive tone
- Coach-like guidance
- Focus on sustainable habits
- Non-medical advice with disclaimers
- Emphasis on long-term consistency

## Safety Guidelines
- ✅ Provides general wellness guidance
- ✅ Focuses on sustainable habits
- ✅ Includes friendly disclaimers
- ❌ Does NOT provide medical advice
- ❌ Does NOT claim to cure diseases
- ❌ Avoids extreme or unsafe methods

## Getting Started
1. Application loads with welcome screen
2. Complete onboarding to set up profile
3. Start chatting with your AI wellness coach
4. Ask questions and receive personalized guidance
5. Build healthy habits with consistent support

## Future Enhancements
- Progress tracking and goal monitoring
- Meal plan templates
- Workout video demonstrations
- Habit streak tracking
- Community features
- Integration with fitness devices
