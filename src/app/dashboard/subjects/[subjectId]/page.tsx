import { TopicCard } from '@/components/subjects/topic-card';
import { getSubject } from '@/lib/data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function SubjectTopicsPage({ params }: { params: { subjectId: string } }) {
  const subject = getSubject(params.subjectId);

  if (!subject) {
    notFound();
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <Button asChild variant="ghost" className="mb-4">
            <Link href="/dashboard/subjects"><ArrowLeft className="mr-2 h-4 w-4"/> Back to Subjects</Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight">{subject.title}</h1>
        <p className="text-muted-foreground">{subject.description}</p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {subject.topics.map((topic) => (
          <TopicCard key={topic.id} topic={topic} subjectId={subject.id}/>
        ))}
      </div>
    </div>
  );
}
