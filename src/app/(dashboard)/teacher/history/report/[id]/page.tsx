'use client'
import { evaluationHistory } from "@/lib/data";
import { EvaluationResult } from "@/components/teacher/evaluation-result";
import { notFound } from "next/navigation";

export default function ReportPage({ params }: { params: { id: string } }) {
    const evaluation = evaluationHistory.find(e => e.id === params.id);

    if (!evaluation) {
        notFound();
    }

    return (
        <div className="bg-background text-foreground min-h-screen p-8">
            <div className="max-w-4xl mx-auto">
                <EvaluationResult result={{ ...evaluation, overallGrade: evaluation.grade }} />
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
                    .no-print {
                        display: none;
                    }
                }
            `}</style>
            <div className="printable-area">
                 <div className="max-w-4xl mx-auto">
                    <EvaluationResult result={{ ...evaluation, overallGrade: evaluation.grade }} />
                </div>
            </div>
        </div>
    );
}

