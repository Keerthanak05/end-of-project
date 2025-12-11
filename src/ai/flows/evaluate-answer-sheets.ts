'use server';

/**
 * @fileOverview Evaluates handwritten answer sheets using AI.
 *
 * - evaluateAnswerSheet - A function that handles the evaluation of a handwritten answer sheet and streams the results.
 * - EvaluateAnswerSheetInput - The input type for the evaluateAnswerSheet function.
 * - QuestionEvaluation - The type for a single question's evaluation.
 * - EvaluateAnswerSheetOutput - The return type for the evaluateAnswerSheet function.
 */

import {ai} from '@/ai/genkit';
import {
  EvaluateAnswerSheetInputSchema,
  EvaluateAnswerSheetOutputSchema,
  QuestionEvaluationSchema,
} from '@/ai/schemas';
import type {EvaluateAnswerSheetInput, EvaluateAnswerSheetOutput, QuestionEvaluation} from '@/ai/schemas';


const evaluateAnswerSheetPrompt = ai.definePrompt({
  name: 'evaluateAnswerSheetPrompt',
  input: { schema: EvaluateAnswerSheetInputSchema },
  output: { schema: EvaluateAnswerSheetOutputSchema },
  prompt: (input) => {
    const promptParts = [
      {
        text: `You are an expert teacher evaluating a student's handwritten answer sheet.

Your task is to perform a detailed, question-by-question evaluation.

For each question you can identify on the answer sheet:
1.  State the question (from the question paper if provided).
2.  Extract the student's answer for that question from the provided image.
3.  Provide specific, constructive AI feedback on the student's answer, comparing it against the reference answer key if provided.
4.  Assign a score for that question based on the answer key. If no key is provided, assume a max score of 10 for each question.

After evaluating all questions, calculate an overall grade for the entire sheet.

The provided images may be of lower quality due to compression; do your best to interpret the handwriting.

Student Name: ${input.studentName}
Course Name: ${input.courseName}
`,
      },
    ];

    if (input.questionPaperUrl) {
      promptParts.push({ text: 'Use the following question paper to identify the questions.' });
      promptParts.push({ media: { url: input.questionPaperUrl } });
    }
    if (input.answerKeyUrl) {
      promptParts.push({ text: 'Use the following reference answer key as the ground truth for correct answers and scoring.' });
      promptParts.push({ media: { url: input.answerKeyUrl } });
    }

    promptParts.push({ text: 'Student Answer Sheet:' });
    promptParts.push({ media: { url: input.answerSheetUrl } });
    
    promptParts.push({ text: 'Return a structured response with the student\'s name, course name, overall grade, and the detailed question-by-question breakdown.' });

    return promptParts;
  },
});

type StreamingOutput = { chunk: QuestionEvaluation } | { final: EvaluateAnswerSheetOutput };

export async function evaluateAnswerSheet(
  input: EvaluateAnswerSheetInput
): Promise<ReadableStream<string>> {
  const readableStream = new ReadableStream({
    async start(controller) {
      try {
        const flowResponse = await ai.generate({
            prompt: evaluateAnswerSheetPrompt.prompt(input),
            model: 'googleai/gemini-2.5-flash',
            stream: {
              schema: QuestionEvaluationSchema,
            },
        });

        // Stream partial results (chunks)
        for await (const chunk of flowResponse.stream) {
            controller.enqueue(JSON.stringify({ chunk }) + '\n');
        }

        // Send the final, complete result
        const finalResult = await flowResponse.response;
        // The final result needs the full schema to be valid
        const validatedFinal = EvaluateAnswerSheetOutputSchema.parse(finalResult.output)
        controller.enqueue(JSON.stringify({ final: validatedFinal }) + '\n');
        
        controller.close();
      } catch (e) {
        controller.error(e);
      }
    },
  });

  return readableStream;
}
