import { z } from 'zod';

export const EvaluateAnswerSheetInputSchema = z.object({
  answerSheetUrl: z
    .string()
    .describe(
      "A photo of a handwritten answer sheet, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'. The image may have been compressed to save space."
    ),
  studentName: z.string().describe('The name of the student who took the test.'),
  courseName: z.string().describe('The name of the course for the answer sheet.'),
  questionPaperUrl: z.string().optional().describe('The question paper, as a data URI.'),
  answerKeyUrl: z.string().optional().describe('The reference answer key, as a data URI.')
});

export type EvaluateAnswerSheetInput = z.infer<typeof EvaluateAnswerSheetInputSchema>;

export const QuestionEvaluationSchema = z.object({
  question: z.string().describe("The question being evaluated."),
  extractedAnswer: z.string().describe("The student's answer to this question, as extracted from the sheet."),
  aiFeedback: z.string().describe("The AI's specific feedback for this answer."),
  score: z.number().describe("The score awarded for this answer."),
  maxScore: z.number().describe("The maximum possible score for this question.")
});
export type QuestionEvaluation = z.infer<typeof QuestionEvaluationSchema>;


export const EvaluateAnswerSheetOutputSchema = z.object({
  studentName: z.string().describe('The name of the student who took the test.'),
  courseName: z.string().describe('The name of the course for the answer sheet.'),
  overallGrade: z.string().describe('The final, overall grade for the entire answer sheet (e.g., A-, B+, C).'),
  questionBreakdown: z.array(QuestionEvaluationSchema).describe("A detailed, question-by-question breakdown of the evaluation.")
});

export type EvaluateAnswerSheetOutput = z.infer<typeof EvaluateAnswerSheetOutputSchema>;
