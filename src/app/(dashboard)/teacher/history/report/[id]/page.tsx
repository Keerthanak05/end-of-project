'use client';
import { evaluationHistory } from '@/lib/data';
import { EvaluationResult } from '@/components/teacher/evaluation-result';
import { notFound, usePathname, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Printer, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ReportPage({ params }: { params: { id: string } }) {
  const evaluation = evaluationHistory.find((e) => e.id === params.id);
  const router = useRouter();

  if (!evaluation) {
    notFound();
  }

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-background text-foreground min-h-screen">
      <div className="max-w-4xl mx-auto p-8 printable-area">
        <EvaluationResult result={{ ...evaluation, overallGrade: evaluation.grade }} />
      </div>

      <div className="fixed top-4 right-4 no-print flex gap-2">
        <Button variant="outline" onClick={() => router.back()}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <Button onClick={handlePrint}>
          <Printer className="mr-2 h-4 w-4" />
          Print or Save PDF
        </Button>
      </div>

      <style jsx global>{`
        @media print {
          body {
            background-color: white;
          }
          .no-print {
            display: none;
          }
          .printable-area {
            padding: 0;
            margin: 0;
          }
          /* Ensure cards and other components print correctly */
          .bg-card, .border {
            border: 1px solid #e5e7eb !important;
            box-shadow: none !important;
          }
        }
      `}</style>
    </div>
  );
}