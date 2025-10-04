"use client";

import { useState } from 'react';
import type { QuizQuestion } from '@/lib/types';
import { useUserProgress } from '@/hooks/use-user-progress';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, ArrowLeft, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface QuizClientProps {
  topicId: string;
  subjectId: string;
  questions: QuizQuestion[];
}

export function QuizClient({ topicId, subjectId, questions }: QuizClientProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { addQuizResult } = useUserProgress();
  const [showResults, setShowResults] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  
  const handleAnswerSelect = (optionIndex: number) => {
    if (isSubmitted) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (isSubmitted) {
      setIsSubmitted(false);
    }
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      handleSubmit();
    }
  };
  
  const handleSubmit = () => {
      const score = selectedAnswers.reduce((acc, answer, index) => {
        return answer === questions[index].correctAnswer ? acc + 1 : acc;
      }, 0);
      const scorePercentage = Math.round((score / totalQuestions) * 100);
      
      addQuizResult({
        topicId,
        score: scorePercentage,
        totalQuestions: totalQuestions,
        date: Date.now(),
      });

      setShowResults(true);
  }

  const handleRetry = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers(Array(questions.length).fill(null));
    setIsSubmitted(false);
    setShowResults(false);
  }

  if (showResults) {
    const score = selectedAnswers.reduce((acc, answer, index) => {
        return answer === questions[index].correctAnswer ? acc + 1 : acc;
    }, 0);

    return (
        <Card className="w-full max-w-2xl">
            <CardHeader>
                <CardTitle>Quiz Results</CardTitle>
                <CardDescription>You scored {score} out of {totalQuestions}!</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-center gap-4">
                    <Progress value={(score / totalQuestions) * 100} className="w-[60%]" />
                    <span className="font-bold">{Math.round((score / totalQuestions) * 100)}%</span>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                    {questions.map((q, index) => (
                        <div key={index} className="text-sm">
                            <p className="font-semibold">{index + 1}. {q.question}</p>
                            <p className={cn("ml-4", selectedAnswers[index] === q.correctAnswer ? "text-green-600" : "text-red-600")}>
                                Your answer: {q.options[selectedAnswers[index] as number]}
                                {selectedAnswers[index] !== q.correctAnswer && ` | Correct: ${q.options[q.correctAnswer]}`}
                            </p>
                        </div>
                    ))}
                </div>
            </CardContent>
            <CardFooter className="flex justify-between">
                <Button variant="outline" asChild>
                    <Link href={`/dashboard/subjects/${subjectId}`}>
                        <ArrowLeft className="mr-2 h-4 w-4"/> Back to Topics
                    </Link>
                </Button>
                <Button onClick={handleRetry}>
                    <RefreshCw className="mr-2 h-4 w-4"/> Retry Quiz
                </Button>
            </CardFooter>
        </Card>
    );
  }


  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Question {currentQuestionIndex + 1} of {totalQuestions}</CardTitle>
        <CardDescription>{currentQuestion.question}</CardDescription>
        <Progress value={((currentQuestionIndex + 1) / totalQuestions) * 100} className="mt-2" />
      </CardHeader>
      <CardContent className="space-y-4">
        {currentQuestion.options.map((option, index) => {
          const isSelected = selectedAnswers[currentQuestionIndex] === index;
          const isCorrect = currentQuestion.correctAnswer === index;
          return (
            <Button
              key={index}
              variant="outline"
              className={cn("w-full justify-start h-auto py-3 text-left",
                isSelected && "border-primary ring-2 ring-primary",
                isSubmitted && isCorrect && "bg-green-100 border-green-400 text-green-800",
                isSubmitted && isSelected && !isCorrect && "bg-red-100 border-red-400 text-red-800",
              )}
              onClick={() => handleAnswerSelect(index)}
              disabled={isSubmitted}
            >
              <div className="flex items-center w-full">
                <span className="flex-1">{option}</span>
                {isSubmitted && isCorrect && isSelected && <CheckCircle className="h-5 w-5 text-green-600" />}
                {isSubmitted && !isCorrect && isSelected && <XCircle className="h-5 w-5 text-red-600" />}
                {isSubmitted && isCorrect && !isSelected && <CheckCircle className="h-5 w-5 text-green-600" />}
              </div>
            </Button>
          )
        })}
        {isSubmitted && (
          <div className="mt-4 rounded-md border bg-muted p-4 text-sm">
            <h4 className="font-bold">Explanation</h4>
            <p>{currentQuestion.explanation}</p>
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-end">
        {currentQuestionIndex === totalQuestions -1 ? (
             <Button onClick={handleSubmit} disabled={selectedAnswers[currentQuestionIndex] === null}>
                Finish Quiz
            </Button>
        ) : (
            <Button onClick={handleNext} disabled={selectedAnswers[currentQuestionIndex] === null}>
                Next
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
