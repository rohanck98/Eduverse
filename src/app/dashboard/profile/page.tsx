"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useUserProgress } from "@/hooks/use-user-progress";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { BookCheck, BrainCircuit, Edit, Star } from "lucide-react";
import { useState } from "react";
import { StatCard } from "@/components/dashboard/stat-card";

export default function ProfilePage() {
    const { userName, setUserName, getQuizzesCompleted, getAverageScore, getStreak } = useUserProgress();
    const [editingName, setEditingName] = useState(false);
    const [newName, setNewName] = useState(userName);
    const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

    const handleNameChange = (e: React.FormEvent) => {
        e.preventDefault();
        setUserName(newName);
        setEditingName(false);
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center gap-6">
                <Avatar className="h-24 w-24">
                    {userAvatar && <AvatarImage src={userAvatar.imageUrl} alt={userName} />}
                    <AvatarFallback className="text-3xl">{userName.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                    {!editingName ? (
                        <div className="flex items-center gap-2">
                             <h1 className="text-3xl font-bold tracking-tight">{userName}</h1>
                             <Button variant="ghost" size="icon" onClick={() => setEditingName(true)}>
                                 <Edit className="h-5 w-5"/>
                             </Button>
                        </div>
                    ) : (
                        <form onSubmit={handleNameChange} className="flex items-center gap-2">
                            <Input value={newName} onChange={(e) => setNewName(e.target.value)} className="text-2xl h-12" />
                            <Button type="submit">Save</Button>
                        </form>
                    )}
                    <p className="text-muted-foreground">Student</p>
                </div>
            </div>
            
            <Separator />
            
            <Tabs defaultValue="overview">
                <TabsList>
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="achievements">Achievements</TabsTrigger>
                    <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="mt-4">
                     <div className="grid gap-4 md:grid-cols-3">
                        <StatCard title="Total Quizzes" value={getQuizzesCompleted()} icon={BookCheck} />
                        <StatCard title="Overall Average" value={`${getAverageScore()}%`} icon={BrainCircuit} />
                        <StatCard title="Learning Streak" value={`${getStreak()} days`} icon={Star} />
                    </div>
                </TabsContent>
                <TabsContent value="achievements" className="mt-4">
                    <Card>
                        <CardHeader><CardTitle>Achievements</CardTitle></CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">Achievement system is coming soon!</p>
                        </CardContent>
                    </Card>
                </TabsContent>
                <TabsContent value="settings" className="mt-4">
                    <Card>
                        <CardHeader><CardTitle>Settings</CardTitle></CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label>Theme</Label>
                                <p className="text-sm text-muted-foreground">Theme selection (light/dark) will be available here.</p>
                            </div>
                             <div className="space-y-2">
                                <Label>Notifications</Label>
                                <p className="text-sm text-muted-foreground">Notification preferences will be managed here.</p>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
