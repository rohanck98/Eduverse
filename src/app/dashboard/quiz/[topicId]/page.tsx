import { getTopic } from '@/lib/data';
import { notFound } from 'next/navigation';
import { QuizClient } from '@/components/learning/quiz-client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function QuizPage({ params }: { params: { topicId: string } }) {
  const data = getTopic(params.topicId);

  if (!data || data.topic.quiz.length === 0) {
    notFound();
  }

  const { subject, topic } = data;

  return (
    <div className="flex w-full flex-col items-center gap-6">
       <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight">{topic.title} Quiz</h1>
            <p className="text-muted-foreground">Test your knowledge on {subject.title}.</p>
       </div>
       <QuizClient topicId={topic.id} subjectId={subject.id} questions={topic.quiz} />
    </div>
  );
}
