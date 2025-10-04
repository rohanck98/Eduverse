import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Topic } from "@/lib/types";
import { BookOpen, HelpCircle } from "lucide-react";
import Link from "next/link";

interface TopicCardProps {
  topic: Topic;
  subjectId: string;
}

export function TopicCard({ topic, subjectId }: TopicCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
            <CardTitle>{topic.title}</CardTitle>
            <Badge variant="outline">{topic.ageGroup}</Badge>
        </div>
        <CardDescription>{topic.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1"></CardContent>
      <CardFooter className="flex flex-col items-stretch gap-2 sm:flex-row">
        <Button asChild className="flex-1">
          <Link href={`/dashboard/topic/${topic.id}`}>
            <BookOpen />
            Explore in 3D
          </Link>
        </Button>
        <Button asChild variant="secondary" className="flex-1" disabled={topic.quiz.length === 0}>
           <Link href={`/dashboard/quiz/${topic.id}`}>
            <HelpCircle />
            Take Quiz
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
