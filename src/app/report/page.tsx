'use client';
import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { EvaluationResult } from '@/components/teacher/evaluation-result';
import { type Evaluation } from '@/lib/data';
import { Printer, ArrowLeft } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

function ReportContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const reportDataString = searchParams.get('data');

  if (!reportDataString) {
    return (
        <Card className="m-4 p-4">
            <CardContent>
                <p>No evaluation data found. Please return to the history page and try again.</p>
                <Button onClick={() => router.back()} className="mt-4">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
                </Button>
            </CardContent>
        </Card>
    )
  }

  const reportData: Evaluation = JSON.parse(decodeURIComponent(reportDataString));

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="container mx-auto p-4 sm:p-8 print:p-0">
        <div className="flex justify-between items-center mb-6 print:hidden">
          <Button onClick={() => router.back()}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to History
          </Button>
          <h1 className="text-2xl font-bold">Evaluation Report</h1>
          <Button onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" /> Print or Save PDF
          </Button>
        </div>
        <EvaluationResult result={{ ...reportData, overallGrade: reportData.grade }} />
      </div>

       <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .printable-area, .printable-area * {
            visibility: visible;
          }
          .printable-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
      <div className="printable-area">
         <EvaluationResult result={{ ...reportData, overallGrade: reportData.grade }} />
      </div>
    </div>
  );
}


export default function ReportPage() {
    return (
        <Suspense fallback={<div>Loading report...</div>}>
            <ReportContent />
        </Suspense>
    )
}
