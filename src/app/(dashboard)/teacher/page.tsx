import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { evaluationHistory } from "@/lib/data"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function TeacherDashboardPage() {
  const recentEvaluations = evaluationHistory.slice(0, 5);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
            <h2 className="text-2xl font-bold tracking-tight">Welcome, Teacher!</h2>
            <p className="text-muted-foreground">
                Here's a summary of your recent evaluations.
            </p>
        </div>
        <Button asChild>
            <Link href="/teacher/upload">Evaluate New Sheet</Link>
        </Button>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Recent Evaluation History</CardTitle>
          <CardDescription>A quick look at the latest answer sheets you've graded.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student</TableHead>
                <TableHead>Course</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Grade</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentEvaluations.map((e) => (
                <TableRow key={e.id}>
                  <TableCell className="font-medium">{e.studentName}</TableCell>
                  <TableCell>{e.courseName}</TableCell>
                  <TableCell>{e.date}</TableCell>
                  <TableCell className="text-right">
                    <Badge variant={e.grade.startsWith('A') ? 'default' : e.grade.startsWith('F') ? 'destructive' : 'secondary'}>{e.grade}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
