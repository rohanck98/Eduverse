"use client";

import { ProgressChart } from "@/components/progress/progress-chart";
import { useUserProgress } from "@/hooks/use-user-progress";
import { subjects } from "@/lib/data";
import { useMemo } from "react";
import { StatCard } from "@/components/dashboard/stat-card";
import { BookCheck, BrainCircuit, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { format } from 'date-fns';

export default function ProgressPage() {
    const { quizResults, getAverageScore, getQuizzesCompleted, getStreak } = useUserProgress();

    const chartData = useMemo(() => {
        const subjectScores: { [key: string]: { totalScore: number; count: number } } = {};
        
        quizResults.forEach(result => {
            const topicInfo = subjects.flatMap(s => s.topics).find(t => t.id === result.topicId);
            if(topicInfo) {
                const subjectInfo = subjects.find(s => s.topics.some(t => t.id === topicInfo.id));
                if (subjectInfo) {
                    if (!subjectScores[subjectInfo.title]) {
                        subjectScores[subjectInfo.title] = { totalScore: 0, count: 0 };
                    }
                    subjectScores[subjectInfo.title].totalScore += result.score;
                    subjectScores[subjectInfo.title].count += 1;
                }
            }
        });

        return Object.keys(subjectScores).map(subjectName => ({
            name: subjectName,
            score: Math.round(subjectScores[subjectName].totalScore / subjectScores[subjectName].count),
        }));

    }, [quizResults]);

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Your Progress</h1>
                <p className="text-muted-foreground">Track your performance and see how far you've come.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <StatCard title="Total Quizzes" value={getQuizzesCompleted()} icon={BookCheck} />
                <StatCard title="Overall Average" value={`${getAverageScore()}%`} icon={BrainCircuit} />
                <StatCard title="Learning Streak" value={`${getStreak()} days`} icon={Star} />
            </div>

            <ProgressChart 
                data={chartData} 
                title="Performance by Subject"
                description="Average quiz scores across different subjects."
            />

            <Card>
                <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Topic</TableHead>
                                <TableHead>Score</TableHead>
                                <TableHead>Date</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {quizResults.length > 0 ? (
                                [...quizResults].reverse().slice(0, 5).map((result, index) => {
                                     const topicInfo = subjects.flatMap(s => s.topics).find(t => t.id === result.topicId);
                                     return (
                                        <TableRow key={index}>
                                            <TableCell>{topicInfo?.title || 'Unknown Topic'}</TableCell>
                                            <TableCell>{result.score}%</TableCell>
                                            <TableCell>{format(new Date(result.date), 'PPP')}</TableCell>
                                        </TableRow>
                                     )
                                })
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={3} className="text-center">No quiz activity yet.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
