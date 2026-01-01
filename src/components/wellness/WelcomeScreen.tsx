import { Heart, Sparkles, Zap } from 'lucide-react';

export default function WelcomeScreen() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center animate-pulse">
            <Heart className="w-10 h-10 text-primary-foreground" />
          </div>
        </div>
        
        <div className="space-y-3">
          <h1 className="text-4xl xl:text-5xl font-bold text-foreground">
            Welcome to AI Wellness Coach
          </h1>
          <p className="text-lg xl:text-xl text-muted-foreground max-w-2xl mx-auto">
            Your personal 24/7 health companion for fitness, nutrition, and wellness guidance
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 pt-6 max-w-3xl mx-auto">
          <div className="bg-card border border-border rounded-lg p-6 space-y-2">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
              <Sparkles className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Personalized Guidance</h3>
            <p className="text-sm text-muted-foreground">
              Get tailored advice based on your unique profile and goals
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 space-y-2">
            <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mx-auto">
              <Zap className="w-6 h-6 text-secondary" />
            </div>
            <h3 className="font-semibold text-foreground">Instant Support</h3>
            <p className="text-sm text-muted-foreground">
              Available anytime to answer your wellness questions
            </p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 space-y-2">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-foreground">Sustainable Habits</h3>
            <p className="text-sm text-muted-foreground">
              Focus on long-term health, not quick fixes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
