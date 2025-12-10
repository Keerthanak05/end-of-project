'use client';

import { useState, useRef, useEffect } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Camera, ScanLine } from 'lucide-react';
import { evaluateAnswerSheet, EvaluateAnswerSheetOutput } from '@/ai/flows/evaluate-answer-sheets';
import { EvaluationResult } from './evaluation-result';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const uploadSchema = z.object({
  studentName: z.string().min(1, { message: 'Student name is required.' }),
  courseName: z.string().min(1, { message: 'Course name is required.' }),
  answerKey: z.string().min(1, { message: 'Answer key is required.' }),
  answerSheet: z.instanceof(File).refine(file => file.size > 0, 'An answer sheet image or PDF is required.'),
  questionPaper: z.instanceof(File).optional(),
  referenceTextbook: z.instanceof(File).optional(),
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
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | undefined>(undefined);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const form = useForm<UploadFormValues>({
    resolver: zodResolver(uploadSchema),
    defaultValues: {
      studentName: '',
      courseName: '',
      answerKey: '',
      answerSheet: undefined,
      questionPaper: undefined,
      referenceTextbook: undefined,
    },
  });

  useEffect(() => {
    return () => {
        if (videoRef.current && videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
    };
}, []);


  const handleCameraPermission = async () => {
    if (hasCameraPermission === undefined) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings.',
        });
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
                const file = new File([blob], 'capture.png', { type: 'image/png' });
                form.setValue('answerSheet', file, { shouldValidate: true });
                toast({
                    title: 'Image Captured',
                    description: 'The captured image has been set as the answer sheet.',
                });
            }
        }, 'image/png');
    }
  };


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
                    render={({ field: { onChange, value, ...fieldProps } }) => (
                        <FormItem>
                        <FormLabel>Answer Sheet (Image or PDF)</FormLabel>
                        <div className="flex gap-2 items-center">
                            <FormControl className="flex-1">
                                <Input 
                                    type="file" 
                                    accept="image/*,application/pdf"
                                    onChange={(e) => onChange(e.target.files?.[0])}
                                    {...fieldProps}
                                />
                            </FormControl>
                            <Dialog onOpenChange={(open) => open && handleCameraPermission()}>
                                <DialogTrigger asChild>
                                    <Button type="button" variant="outline" size="icon">
                                        <Camera className="h-4 w-4" />
                                        <span className="sr-only">Scan with camera</span>
                                    </Button>
                                </DialogTrigger>
                                <DialogContent className="sm:max-w-[625px]">
                                    <DialogHeader>
                                        <DialogTitle>Scan Answer Sheet</DialogTitle>
                                    </DialogHeader>
                                    <div className="space-y-4">
                                        {hasCameraPermission === false && (
                                            <Alert variant="destructive">
                                                <AlertTitle>Camera Access Required</AlertTitle>
                                                <AlertDescription>
                                                    Please allow camera access in your browser to use this feature.
                                                </AlertDescription>
                                            </Alert>
                                        )}
                                        <div className="relative">
                                            <video ref={videoRef} className="w-full aspect-video rounded-md bg-muted" autoPlay muted playsInline />
                                            <canvas ref={canvasRef} className="hidden" />
                                        </div>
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
                    render={({ field: { onChange, ...fieldProps } }) => (
                        <FormItem>
                        <FormLabel>Question Paper (Optional PDF)</FormLabel>
                        <FormControl>
                            <Input 
                                type="file" 
                                accept="application/pdf"
                                onChange={(e) => onChange(e.target.files?.[0])}
                                {...fieldProps}
                             />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    
                    <FormField
                    control={form.control}
                    name="referenceTextbook"
                    render={({ field: { onChange, ...fieldProps } }) => (
                        <FormItem>
                        <FormLabel>Reference Textbook (Optional PDF)</FormLabel>
                        <FormControl>
                            <Input 
                                type="file" 
                                accept="application/pdf"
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
