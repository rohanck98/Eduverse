// src/ai/flows/personalized-learning-recommendations.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized learning recommendations
 * based on the user's quiz performance.
 *
 * - getPersonalizedRecommendations - A function that takes user quiz data and returns topic recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  quizResults: z.array(
    z.object({
      subject: z.string().describe('The subject of the quiz.'),
      topic: z.string().describe('The specific topic of the quiz.'),
      score: z.number().describe('The score achieved on the quiz (0-100).'),
      questionsAnswered: z.number().describe('The total number of questions in the quiz'),
    })
  ).describe('An array of quiz results for the user.'),
  allSubjects: z.array(z.string()).describe('An array of all available subjects.'),
});

export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      subject: z.string().describe('The recommended subject.'),
      topic: z.string().describe('The specific topic recommended within the subject.'),
      reason: z.string().describe('The reason for the recommendation.'),
    })
  ).describe('An array of personalized learning recommendations.'),
});

export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(input: PersonalizedRecommendationsInput): Promise<PersonalizedRecommendationsOutput> {
  return personalizedLearningRecommendationsFlow(input);
}

const personalizedLearningRecommendationsPrompt = ai.definePrompt({
  name: 'personalizedLearningRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI learning assistant that provides personalized learning recommendations based on a user's quiz performance.

  Analyze the user's quiz results and identify areas where they need improvement. Consider their scores and subjects.

  Provide specific topic and 3D model recommendations within those subjects.
  Explain the reason for each recommendation.

  Here are the user's quiz results:
  {{#each quizResults}}
    - Subject: {{subject}}, Topic: {{topic}}, Score: {{score}}%, Questions Answered: {{questionsAnswered}}
  {{/each}}

  All Available Subjects:
  {{#each allSubjects}}
    - {{this}}
  {{/each}}

  Format your response as a JSON object matching this schema: {{{outputSchema}}}`,
});

const personalizedLearningRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedLearningRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await personalizedLearningRecommendationsPrompt(input);
    return output!;
  }
);
