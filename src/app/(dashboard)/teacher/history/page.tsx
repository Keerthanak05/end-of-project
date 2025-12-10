import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { History } from "lucide-react";

export default function TeacherHistoryPage() {
  return (
    <div className="flex items-center justify-center p-8">
        <Card className="w-full max-w-lg">
            <CardHeader className="text-center">
                <div className="mx-auto bg-secondary p-4 rounded-full mb-4">
                    <History className="h-16 w-16 text-muted-foreground" />
                </div>
                <CardTitle>Evaluation History</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-muted-foreground">
                <p>A list of past answer sheet evaluations would be displayed here.</p>
                <p>Content to be added soon.</p>
            </CardContent>
        </Card>
    </div>
  );
}
