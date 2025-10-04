'use server';

/**
 * @fileOverview This file defines a Genkit flow that generates a 3D model URL based on a user's query.
 *
 * - generate3DModelFromQuery - A function that takes a user query and returns a URL of a relevant 3D model.
 * - Generate3DModelFromQueryInput - The input type for the generate3DModelFromQuery function.
 * - Generate3DModelFromQueryOutput - The return type for the generate3DModelFromQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const Generate3DModelFromQueryInputSchema = z.object({
  query: z.string().describe('The user query to generate a 3D model for.'),
});
export type Generate3DModelFromQueryInput = z.infer<
  typeof Generate3DModelFromQueryInputSchema
>;

const Generate3DModelFromQueryOutputSchema = z.object({
  modelUrl: z.string().describe('The URL of the generated 3D model.'),
});
export type Generate3DModelFromQueryOutput = z.infer<
  typeof Generate3DModelFromQueryOutputSchema
>;

export async function generate3DModelFromQuery(
  input: Generate3DModelFromQueryInput
): Promise<Generate3DModelFromQueryOutput> {
  return generate3DModelFromQueryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generate3DModelFromQueryPrompt',
  input: {schema: Generate3DModelFromQueryInputSchema},
  output: {schema: Generate3DModelFromQueryOutputSchema},
  prompt: `You are an AI that generates URLs for 3D models based on user queries.

  The URL should point to a publicly accessible 3D model file (e.g., GLTF, GLB format).
  The 3D model should be relevant to the user's query.

  If the query is not related to a subject for which 3D models are available, respond with an empty string.

  User Query: {{{query}}}
  `, // Improved prompt instructions
});

const generate3DModelFromQueryFlow = ai.defineFlow(
  {
    name: 'generate3DModelFromQueryFlow',
    inputSchema: Generate3DModelFromQueryInputSchema,
    outputSchema: Generate3DModelFromQueryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
