'use client';
import { useState, useRef } from 'react';
import { useReactToPrint } from 'react-to-print';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { evaluationHistory, type Evaluation } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Download } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { EvaluationResult } from '@/components/teacher/evaluation-result';

export default function TeacherHistoryPage() {
  const [selectedEvaluation, setSelectedEvaluation] = useState<Evaluation | null>(null);
  const reportRef = useRef<HTMLDivElement>(null);

  const handlePrint = useReactToPrint({
    content: () => reportRef.current,
    documentTitle: `evaluation-report-${selectedEvaluation?.studentName.replace(' ', '_')}-${selectedEvaluation?.id}`,
  });
  
  const handleViewDetails = (evaluation: Evaluation) => {
    setSelectedEvaluation(evaluation);
  };

  const handleDownload = (evaluation: Evaluation) => {
    setSelectedEvaluation(evaluation);
    // Timeout to allow state to update before printing
    setTimeout(() => {
        handlePrint();
    }, 100);
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold tracking-tight">Evaluation History</h2>
      <p className="text-muted-foreground">
        A list of past answer sheet evaluations you have performed.
      </p>

      <Card>
        <CardHeader>
          <CardTitle>Past Evaluations</CardTitle>
          <CardDescription>Review details and results of previous evaluations.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Grade</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {evaluationHistory.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="font-medium">{e.studentName}</TableCell>
                  <TableCell>{e.courseName}</TableCell>
                  <TableCell>{e.date}</TableCell>
                  <TableCell>
                    <Badge variant={e.grade.startsWith('A') ? 'default' : e.grade.startsWith('F') ? 'destructive' : 'secondary'}>{e.grade}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog onOpenChange={(isOpen) => !isOpen && setSelectedEvaluation(null)}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DialogTrigger asChild>
                            <DropdownMenuItem onSelect={() => handleViewDetails(e)}>
                              View Details
                            </DropdownMenuItem>
                          </DialogTrigger>
                          <DropdownMenuItem onClick={() => handleDownload(e)}>
                            <Download className="mr-2 h-4 w-4" />
                            Download Report
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                      {selectedEvaluation?.id === e.id && (
                        <DialogContent className="sm:max-w-3xl">
                          <DialogHeader>
                            <DialogTitle>Evaluation Details</DialogTitle>
                          </DialogHeader>
                          <div className="max-h-[70vh] overflow-y-auto p-1">
                             <EvaluationResult result={{...selectedEvaluation, overallGrade: selectedEvaluation.grade}} />
                          </div>
                        </DialogContent>
                      )}
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {/* Hidden component for printing */}
      <div className="hidden">
        {selectedEvaluation && (
            <div ref={reportRef}>
                <EvaluationResult result={{...selectedEvaluation, overallGrade: selectedEvaluation.grade}} />
            </div>
        )}
      </div>

    </div>
  );
}
