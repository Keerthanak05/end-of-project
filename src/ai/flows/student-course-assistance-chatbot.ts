// Implemented the student course assistance chatbot Genkit flow to help students with course-related questions.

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

const StudentCourseAssistanceChatbotOutputSchema = z.object({
  answer: z.string().describe('A detailed, helpful, and friendly answer to the student\u0027s question.'),
  youtubeLink: z.string().url().optional().describe('A relevant YouTube URL to a video that helps explain the topic further.'),
});
export type StudentCourseAssistanceChatbotOutput = z.infer<typeof StudentCourseAssistanceChatbotOutputSchema>;

export async function studentCourseAssistanceChatbot(input: StudentCourseAssistanceChatbotInput): Promise<StudentCourseAssistanceChatbotOutput> {
  return studentCourseAssistanceChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'studentCourseAssistanceChatbotPrompt',
  input: {schema: StudentCourseAssistanceChatbotInputSchema},
  output: {schema: StudentCourseAssistanceChatbotOutputSchema},
  prompt: `You are a helpful and friendly AI assistant for students taking online courses.

You will answer student questions about the course material in a detailed and easy-to-understand way.
After providing the answer, you MUST find and include a relevant YouTube link that provides more information or a visual explanation of the topic.

Course Name: {{{courseName}}}
Student Question: {{{question}}}
Student ID: {{{studentId}}}

Provide your response in the requested JSON format.`,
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
