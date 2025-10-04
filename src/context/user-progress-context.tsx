"use client";

import type { QuizResult } from '@/lib/types';
import React, { createContext, useState, useMemo, type ReactNode } from 'react';

export interface UserProgressContextType {
  userName: string;
  setUserName: (name: string) => void;
  quizResults: QuizResult[];
  addQuizResult: (result: QuizResult) => void;
  getQuizzesCompleted: () => number;
  getAverageScore: () => number;
  getStreak: () => number;
  getModelsViewed: () => number;
}

export const UserProgressContext = createContext<UserProgressContextType | undefined>(undefined);

export const UserProgressProvider = ({ children }: { children: ReactNode }) => {
  const [userName, setUserName] = useState<string>('Student');
  const [quizResults, setQuizResults] = useState<QuizResult[]>([]);
  const [modelsViewed, setModelsViewed] = useState<number>(0);

  const addQuizResult = (result: QuizResult) => {
    setQuizResults(prevResults => [...prevResults, result]);
  };
  
  const getQuizzesCompleted = () => quizResults.length;
  
  const getAverageScore = () => {
    if (quizResults.length === 0) return 0;
    const totalScore = quizResults.reduce((sum, result) => sum + result.score, 0);
    return Math.round(totalScore / quizResults.length);
  };
  
  // Dummy implementations for streak and models viewed
  const getStreak = () => {
    // This would require more complex logic tracking daily activity
    return quizResults.length > 0 ? 1 : 0;
  };

  const incrementModelsViewed = () => {
    setModelsViewed(prev => prev + 1);
  }

  const value = useMemo(() => ({
    userName,
    setUserName,
    quizResults,
    addQuizResult,
    getQuizzesCompleted,
    getAverageScore,
    getStreak,
    // This is a simplified version; a real implementation would be more complex.
    getModelsViewed: () => modelsViewed, 
  }), [userName, quizResults, modelsViewed]);

  return (
    <UserProgressContext.Provider value={value}>
      {children}
    </UserProgressContext.Provider>
  );
};
