"use client";

import { Button } from "@/components/ui/button";
import { AiTutor } from "@/components/dashboard/ai-tutor";
import { StatCard } from "@/components/dashboard/stat-card";
import { useUserProgress } from "@/hooks/use-user-progress";
import { BookCheck, BrainCircuit, Microscope, Star } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const { userName, getQuizzesCompleted, getAverageScore, getStreak, getModelsViewed } = useUserProgress();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {userName}!</h1>
        <p className="text-muted-foreground">Ready to dive back into learning? Here's your progress at a glance.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Quizzes Completed" value={getQuizzesCompleted()} icon={BookCheck} />
        <StatCard title="Average Score" value={`${getAverageScore()}%`} icon={BrainCircuit} />
        <StatCard title="Learning Streak" value={`${getStreak()} days`} icon={Star} />
        <StatCard title="Models Viewed" value={getModelsViewed()} icon={Microscope} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AiTutor />
        </div>
        <div className="flex flex-col gap-6">
          <div className="rounded-xl border bg-card text-card-foreground shadow-sm">
            <div className="flex flex-col items-start gap-4 p-6">
              <h3 className="text-xl font-semibold">Start a New Session</h3>
              <p className="text-muted-foreground">
                Immerse yourself in a new topic with our augmented reality experience.
              </p>
              <Button asChild size="lg" className="w-full">
                <Link href="/dashboard/ar">Start AR Experience</Link>
              </Button>
            </div>
          </div>
           <div className="rounded-xl border bg-card text-card-foreground shadow-sm">
            <div className="flex flex-col items-start gap-4 p-6">
              <h3 className="text-xl font-semibold">Explore Subjects</h3>
              <p className="text-muted-foreground">
                Browse our library of subjects and find something new to learn.
              </p>
              <Button asChild size="lg" variant="secondary" className="w-full">
                <Link href="/dashboard/subjects">Browse Subjects</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
