'use server';

/**
 * @fileOverview An AI-powered chatbot for assisting students with course-related questions.
 *
 * - studentCourseAssistanceChatbot - A function that handles student queries about course material.
 * - StudentCourseAssistanceChatbotInput - The input type for the studentCourseAssistanceChatbot function.
 * - StudentCourseAssistanceChatbotOutput - The return type for the studentCourseAssistanceChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const StudentCourseAssistanceChatbotInputSchema = z.object({
  question: z.string().describe('The student\u0027s question about the course material.'),
  courseName: z.string().describe('The name of the course the student is asking about.'),
  studentId: z.string().describe('The ID of the student asking the question.'),
});
export type StudentCourseAssistanceChatbotInput = z.infer<typeof StudentCourseAssistanceChatbotInputSchema>;

const ResourceSchema = z.object({
  type: z.enum(['article', 'book']).describe('The type of the resource.'),
  title: z.string().describe('The title of the resource.'),
  url: z.string().url().describe('The URL of the resource.'),
});

const StudentCourseAssistanceChatbotOutputSchema = z.object({
  answer: z.string().describe('A detailed, helpful, and friendly answer to the student\u0027s question.'),
  resources: z.array(ResourceSchema).optional().describe('A list of relevant resources (articles, books, etc.) to help explain the topic further.'),
});
export type StudentCourseAssistanceChatbotOutput = z.infer<typeof StudentCourseAssistanceChatbotOutputSchema>;


const findResources = ai.defineTool(
    {
        name: 'findResources',
        description: 'Finds additional resources like articles and books for a given topic.',
        inputSchema: z.object({
            topic: z.string().describe('The topic to find resources for.'),
        }),
        outputSchema: z.object({
            resources: z.array(ResourceSchema),
        }),
    },
    async (input) => {
        // In a real app, this would call a search API.
        // For now, we'll return some mock data with real search links.
        const encodedTopic = encodeURIComponent(input.topic);
        return {
            resources: [
                { type: 'article', title: `Find articles about ${input.topic}`, url: `https://www.google.com/search?q=${encodedTopic}+article` },
                { type: 'book', title: `Find books about ${input.topic}`, url: `https://www.google.com/search?q=${encodedTopic}+book` },
            ],
        };
    }
);


export async function studentCourseAssistanceChatbot(input: StudentCourseAssistanceChatbotInput): Promise<StudentCourseAssistanceChatbotOutput> {
  return studentCourseAssistanceChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'studentCourseAssistanceChatbotPrompt',
  input: {schema: StudentCourseAssistanceChatbotInputSchema},
  output: {schema: StudentCourseAssistanceChatbotOutputSchema},
  tools: [findResources],
  prompt: `You are a helpful and friendly AI assistant for students taking online courses. Your tone should be encouraging and supportive.

You will answer student questions about the course material in a detailed and easy-to-understand way.
To provide a comprehensive answer, use the findResources tool to find relevant articles or books that can help the student understand the topic better.

Course Name: {{{courseName}}}
Student Question: {{{question}}}
Student ID: {{{studentId}}}

Provide your response in the requested JSON format. Your main answer should be friendly and comprehensive, and you should include helpful external resources.`,
});

const studentCourseAssistanceChatbotFlow = ai.defineFlow(
  {
    name: 'studentCourseAssistanceChatbotFlow',
    inputSchema: StudentCourseAssistanceChatbotInputSchema,
    outputSchema: StudentCourseAssistanceChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
