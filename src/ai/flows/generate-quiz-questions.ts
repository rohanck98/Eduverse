'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating quiz questions based on a given topic.
 *
 * The flow takes a topic as input and returns an array of quiz questions related to that topic.
 * The file exports the GenerateQuizQuestionsInput and GenerateQuizQuestionsOutput types for use by other modules.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateQuizQuestionsInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate quiz questions.'),
});
export type GenerateQuizQuestionsInput = z.infer<typeof GenerateQuizQuestionsInputSchema>;

const QuizQuestionSchema = z.object({
  question: z.string().describe('The quiz question.'),
  options: z.array(z.string()).describe('The possible answers to the question.'),
  correctAnswerIndex: z.number().describe('The index of the correct answer in the options array.'),
});

const GenerateQuizQuestionsOutputSchema = z.array(QuizQuestionSchema);
export type GenerateQuizQuestionsOutput = z.infer<typeof GenerateQuizQuestionsOutputSchema>;

export async function generateQuizQuestions(input: GenerateQuizQuestionsInput): Promise<GenerateQuizQuestionsOutput> {
  return generateQuizQuestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateQuizQuestionsPrompt',
  input: {schema: GenerateQuizQuestionsInputSchema},
  output: {schema: GenerateQuizQuestionsOutputSchema},
  prompt: `You are an expert quiz generator for educational topics. Generate 10 multiple choice quiz questions related to the following topic. Each question should have 4 options, and you should indicate the index of the correct answer.

Topic: {{{topic}}}

Output the questions as a JSON array of objects, where each object has a "question" field, an "options" field (which is an array of strings), and a "correctAnswerIndex" field (which is a number). Here is an example:

[
  {
    "question": "What is the capital of France?",
    "options": ["London", "Paris", "Berlin", "Rome"],
    "correctAnswerIndex": 1
  },
  {
    "question": "What is the highest mountain in the world?",
    "options": ["K2", "Kangchenjunga", "Mount Everest", "Lhotse"],
    "correctAnswerIndex": 2
  }
]
`,
});

const generateQuizQuestionsFlow = ai.defineFlow(
  {
    name: 'generateQuizQuestionsFlow',
    inputSchema: GenerateQuizQuestionsInputSchema,
    outputSchema: GenerateQuizQuestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
