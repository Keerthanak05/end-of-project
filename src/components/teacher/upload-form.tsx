'use client';

import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { evaluateAnswerSheet, EvaluateAnswerSheetOutput } from '@/ai/flows/evaluate-answer-sheets';
import { EvaluationResult } from './evaluation-result';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

const uploadSchema = z.object({
  studentName: z.string().min(1, { message: 'Student name is required.' }),
  courseName: z.string().min(1, { message: 'Course name is required.' }),
  answerKey: z.string().min(1, { message: 'Answer key is required.' }),
  answerSheet: z.instanceof(File).refine(file => file.size > 0, 'An answer sheet image is required.'),
});

type UploadFormValues = z.infer<typeof uploadSchema>;

function fileToDataUri(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

export function UploadForm() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<EvaluateAnswerSheetOutput | null>(null);

  const form = useForm<UploadFormValues>({
    resolver: zodResolver(uploadSchema),
    defaultValues: {
      studentName: '',
      courseName: '',
      answerKey: '',
    },
  });

  const onSubmit = async (data: UploadFormValues) => {
    setIsLoading(true);
    setResult(null);

    try {
        const answerSheetDataUri = await fileToDataUri(data.answerSheet);
        
        const response = await evaluateAnswerSheet({
            studentName: data.studentName,
            courseName: data.courseName,
            answerKey: data.answerKey,
            answerSheetDataUri,
        });

        setResult(response);
        toast({
            title: 'Evaluation Complete',
            description: `Successfully evaluated the answer sheet for ${data.studentName}.`,
        });

    } catch (error) {
      console.error(error);
      toast({
        title: 'Evaluation Failed',
        description: 'Something went wrong. Please check the console and try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
        <Card>
            <CardHeader>
                <CardTitle>Submission Details</CardTitle>
                <CardDescription>Enter the details for the answer sheet you want to evaluate.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                    control={form.control}
                    name="studentName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Student Name</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Jane Doe" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="courseName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Course Name</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Introduction to Physics" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="answerKey"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Answer Key</FormLabel>
                        <FormControl>
                            <Textarea placeholder="Provide the correct answers..." className="min-h-[150px]" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="answerSheet"
                    render={({ field: { onChange, ...fieldProps } }) => (
                        <FormItem>
                        <FormLabel>Answer Sheet Image</FormLabel>
                        <FormControl>
                            <Input 
                                type="file" 
                                accept="image/*"
                                onChange={(e) => onChange(e.target.files?.[0])}
                                {...fieldProps}
                             />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    {isLoading ? 'Evaluating...' : 'Evaluate'}
                    </Button>
                </form>
                </Form>
            </CardContent>
        </Card>
      {isLoading && (
        <Card>
            <CardHeader>
                <CardTitle>Evaluation in Progress</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center p-10">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="ml-4 text-muted-foreground">The AI is analyzing the answer sheet...</p>
            </CardContent>
        </Card>
      )}
      {result && <EvaluationResult result={result} />}
    </div>
  );
}
