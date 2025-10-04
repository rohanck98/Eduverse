
import { Button } from '@/components/ui/button';
import { getTopic } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, HelpCircle } from 'lucide-react';
import { ThreeViewer } from '@/components/learning/three-viewer';
import { Card, CardContent } from '@/components/ui/card';

export default function TopicPage({ params }: { params: { topicId: string } }) {
  const data = getTopic(params.topicId);

  if (!data) {
    notFound();
  }

  const { subject, topic } = data;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Button asChild variant="ghost" className="mb-4">
            <Link href={`/dashboard/subjects/${subject.id}`}><ArrowLeft className="mr-2 h-4 w-4"/> Back to {subject.title}</Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">{topic.title}</h1>
        <p className="text-muted-foreground">{topic.description}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Card className="h-[600px] w-full">
                <CardContent className="p-0 h-full w-full">
                    {topic.modelUrl ? (
                        <ThreeViewer modelUrl={topic.modelUrl} />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-muted">
                            <p>3D Model not available for this topic.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
        <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold">Learning Tools</h2>
             <Card>
                <CardContent className="p-6">
                    <h3 className="font-semibold">Interactive Quiz</h3>
                    <p className="text-sm text-muted-foreground mb-4">Test your knowledge with a short quiz.</p>
                     <Button asChild className="w-full" disabled={topic.quiz.length === 0}>
                        <Link href={`/dashboard/quiz/${topic.id}`}>
                            <HelpCircle className="mr-2 h-4 w-4"/>
                            Take Quiz
                        </Link>
                    </Button>
                    {topic.quiz.length === 0 && <p className="text-xs text-muted-foreground mt-2 text-center">Quiz coming soon!</p>}
                </CardContent>
            </Card>
            <div className="text-sm text-muted-foreground">
                <p>Use your mouse or trackpad to rotate, pan, and zoom the 3D model.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
