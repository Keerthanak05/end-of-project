'use client';

import { useState, useRef } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Camera, ScanLine } from 'lucide-react';
import { evaluateAnswerSheet } from '@/ai/flows/evaluate-answer-sheets';
import { EvaluationResult } from './evaluation-result';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { EvaluateAnswerSheetOutput, QuestionEvaluation } from '@/ai/schemas';

const uploadSchema = z.object({
  studentName: z.string().min(1, { message: 'Student name is required.' }),
  courseName: z.string().min(1, { message: 'Course name is required.' }),
  answerSheet: z.instanceof(File).refine(file => file.size > 0, 'An answer sheet image or PDF is required.'),
  questionPaper: z.instanceof(File).optional(),
  answerKey: z.instanceof(File).optional(),
});

type UploadFormValues = z.infer<typeof uploadSchema>;

async function fileToDataUri(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result);
            } else {
                reject(new Error('Failed to read file as Data URI'));
            }
        };
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

async function compressImage(file: File): Promise<File> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target?.result as string;
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const MAX_WIDTH = 1920;
                const MAX_HEIGHT = 1080;
                let width = img.width;
                let height = img.height;

                if (width > height) {
                    if (width > MAX_WIDTH) {
                        height *= MAX_WIDTH / width;
                        width = MAX_WIDTH;
                    }
                } else {
                    if (height > MAX_HEIGHT) {
                        width *= MAX_HEIGHT / height;
                        height = MAX_HEIGHT;
                    }
                }
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx?.drawImage(img, 0, 0, width, height);
                canvas.toBlob((blob) => {
                    if (blob) {
                        const newFile = new File([blob], file.name, {
                            type: 'image/jpeg',
                            lastModified: Date.now()
                        });
                        resolve(newFile);
                    } else {
                        reject(new Error('Canvas to Blob conversion failed'));
                    }
                }, 'image/jpeg', 0.7); // 70% quality
            };
            img.onerror = reject;
        };
        reader.onerror = reject;
    });
}

export function UploadForm() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<EvaluateAnswerSheetOutput | null>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCameraDialogOpen, setIsCameraDialogOpen] = useState(false);

  const form = useForm<UploadFormValues>({
    resolver: zodResolver(uploadSchema),
    defaultValues: {
      studentName: '',
      courseName: '',
      answerSheet: undefined,
      questionPaper: undefined,
      answerKey: undefined,
    },
  });

  const handleCameraOpen = (isOpen: boolean) => {
    setIsCameraDialogOpen(isOpen);
    if (isOpen) {
      let stream: MediaStream | null = null;
      const enableCamera = async () => {
          try {
              stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
              setHasCameraPermission(true);
              if (videoRef.current) {
                  videoRef.current.srcObject = stream;
              }
          } catch (error) {
              console.error('Error accessing camera:', error);
              setHasCameraPermission(false);
          }
      };
      enableCamera();
    } else {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
    }
  };


  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const context = canvas.getContext('2d');
        context?.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        
        canvas.toBlob((blob) => {
            if (blob) {
                const file = new File([blob], 'capture.jpg', { type: 'image/jpeg' });
                form.setValue('answerSheet', file, { shouldValidate: true });
                toast({
                    title: 'Image Captured',
                    description: 'The captured image has been set as the answer sheet.',
                });
            }
        }, 'image/jpeg');
    }
  };

  const processStream = async (stream: ReadableStream, initialResult: EvaluateAnswerSheetOutput) => {
    const reader = stream.pipeThrough(new TextDecoderStream()).getReader();
    let buffer = '';

    while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += value;
        // Process buffer line by line for JSON objects
        let boundary;
        while ((boundary = buffer.indexOf('\n')) !== -1) {
            const line = buffer.substring(0, boundary).trim();
            buffer = buffer.substring(boundary + 1);

            if (line) {
                try {
                    const parsed = JSON.parse(line);
                    if (parsed.chunk) {
                        const chunk: QuestionEvaluation = parsed.chunk;
                        setResult(prevResult => {
                            if (!prevResult) return null;
                            const questionExists = prevResult.questionBreakdown.some(q => q.question === chunk.question);
                            if (questionExists) {
                                return {
                                    ...prevResult,
                                    questionBreakdown: prevResult.questionBreakdown.map(q => q.question === chunk.question ? { ...q, ...chunk } : q),
                                };
                            } else {
                                return {
                                    ...prevResult,
                                    questionBreakdown: [...prevResult.questionBreakdown, chunk],
                                };
                            }
                        });
                    } else if (parsed.final) {
                        const finalOutput: EvaluateAnswerSheetOutput = parsed.final;
                        setResult(finalOutput);
                    }
                } catch (error) {
                    console.error("Failed to parse stream chunk:", error, "Line:", line);
                }
            }
        }
    }
    // Process any remaining buffer content
    if (buffer.trim()) {
        try {
            const parsed = JSON.parse(buffer.trim());
            if (parsed.final) {
                setResult(parsed.final);
            }
        } catch (error) {
            console.error("Failed to parse final stream content:", error, "Buffer:", buffer);
        }
    }
  }


  const onSubmit = async (data: UploadFormValues) => {
    setIsLoading(true);
    setResult(null);

    try {
        let answerSheetFile = data.answerSheet;
        if (answerSheetFile.type.startsWith('image/') && !answerSheetFile.type.includes('svg')) {
             toast({
                title: 'Compressing Image...',
                description: 'Optimizing the answer sheet for evaluation.',
            });
            answerSheetFile = await compressImage(answerSheetFile);
        }
        
        const answerSheetUrl = await fileToDataUri(answerSheetFile);

        let questionPaperUrl: string | undefined;
        if (data.questionPaper) {
            let questionPaperFile = data.questionPaper;
             if (questionPaperFile.type.startsWith('image/')) {
                questionPaperFile = await compressImage(questionPaperFile);
            }
            questionPaperUrl = await fileToDataUri(questionPaperFile);
        }

        let answerKeyUrl: string | undefined;
        if (data.answerKey) {
            let answerKeyFile = data.answerKey;
            if (answerKeyFile.type.startsWith('image/')) {
                answerKeyFile = await compressImage(answerKeyFile);
            }
            answerKeyUrl = await fileToDataUri(answerKeyFile);
        }

        toast({
          title: 'Preparing Evaluation...',
          description: 'The AI is now analyzing the documents. Results will appear as they are ready.',
        });
        
        const partialResult: EvaluateAnswerSheetOutput = {
          studentName: data.studentName,
          courseName: data.courseName,
          overallGrade: '',
          questionBreakdown: [],
        };
        setResult(partialResult);

        const stream = await evaluateAnswerSheet({
            studentName: data.studentName,
            courseName: data.courseName,
            answerSheetUrl,
            questionPaperUrl,
            answerKeyUrl
        });

        await processStream(stream, partialResult);

        toast({
            title: 'Evaluation Complete',
            description: `Successfully evaluated the answer sheet for ${data.studentName}.`,
        });

    } catch (error) {
      console.error(error);
      toast({
        title: 'Evaluation Failed',
        description: 'Something went wrong during the evaluation. Please check the console and try again.',
        variant: 'destructive',
      });
      setResult(null);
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
                            <Input placeholder="e.g., Jane Doe" {...field} disabled={isLoading} />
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
                            <Input placeholder="e.g., Introduction to Physics" {...field} disabled={isLoading} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="answerSheet"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Answer Sheet (Image or PDF)</FormLabel>
                        <div className="flex gap-2 items-center">
                            <FormControl className="flex-1">
                                <Input 
                                    type="file" 
                                    accept="image/*,application/pdf"
                                    onChange={(e) => field.onChange(e.target.files?.[0])}
                                    name={field.name}
                                    ref={field.ref}
                                    onBlur={field.onBlur}
                                    disabled={isLoading}
                                />
                            </FormControl>
                            <Dialog open={isCameraDialogOpen} onOpenChange={handleCameraOpen}>
                                <DialogTrigger asChild>
                                    <Button type="button" variant="outline" size="icon" disabled={isLoading}>
                                        <Camera className="h-4 w-4" />
                                        <span className="sr-only">Scan with camera</span>
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-[625px]">
                                    <DialogHeader>
                                        <DialogTitle>Scan Answer Sheet</DialogTitle>
                                    </DialogHeader>
                                    <div className="space-y-4">
                                        <div className="relative">
                                            <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted playsInline />
                                            <canvas ref={canvasRef} className="hidden" />
                                        </div>
                                         {hasCameraPermission === false && (
                                            <Alert variant="destructive">
                                                <AlertTitle>Camera Access Required</AlertTitle>

                                                <AlertDescription>
                                                    Please allow camera access in your browser to use this feature.
                                                </AlertDescription>
                                            </Alert>
                                        )}
                                    </div>
                                    <DialogFooter>
                                        <DialogClose asChild>
                                            <Button type="button" onClick={captureImage} disabled={!hasCameraPermission}>
                                                <ScanLine className="mr-2 h-4 w-4" />
                                                Capture and Use Image
                                            </Button>
                                        </DialogClose>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                        <FormMessage />
                        </FormItem>
                    )}
                    />

                    <FormField
                        control={form.control}
                        name="questionPaper"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Question Paper (Optional)</FormLabel>
                            <FormControl>
                                <Input 
                                    type="file" 
                                    accept="image/*,application/pdf"
                                    onChange={(e) => field.onChange(e.target.files?.[0])}
                                    name={field.name}
                                    ref={field.ref}
                                    onBlur={field.onBlur}
                                    disabled={isLoading}
                                />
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
                            <FormLabel>Reference Answer Key (Optional)</FormLabel>
                            <FormControl>
                                <Input 
                                    type="file" 
                                    accept="image/*,application/pdf"
                                    onChange={(e) => field.onChange(e.target.files?.[0])}
                                    name={field.name}
                                    ref={field.ref}
                                    onBlur={field.onBlur}
                                    disabled={isLoading}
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
      
      {result && <EvaluationResult result={result} isStreaming={isLoading} />}
    </div>
  );
}
