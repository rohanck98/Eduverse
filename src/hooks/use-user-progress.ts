"use client";

import { useContext } from 'react';
import { UserProgressContext, type UserProgressContextType } from '@/context/user-progress-context';

export const useUserProgress = (): UserProgressContextType => {
  const context = useContext(UserProgressContext);
  if (!context) {
    throw new Error('useUserProgress must be used within a UserProgressProvider');
  }
  return context;
};
