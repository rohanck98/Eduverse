import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Subject } from "@/lib/types";
import Image from "next/image";
import Link from "next/link";

interface SubjectCardProps {
  subject: Subject;
}

export function SubjectCard({ subject }: SubjectCardProps) {
  const image = PlaceHolderImages.find(p => p.id === subject.imageId);

  return (
    <Card className="flex flex-col">
      <CardHeader>
        {image && (
          <div className="relative aspect-video w-full overflow-hidden rounded-md">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          </div>
        )}
        <CardTitle className="pt-4">{subject.title}</CardTitle>
        <CardDescription>{subject.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1"></CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/dashboard/subjects/${subject.id}`}>View Topics</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
