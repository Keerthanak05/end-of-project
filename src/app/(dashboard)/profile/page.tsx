import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserCircle } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="flex items-center justify-center p-8">
        <Card className="w-full max-w-lg">
            <CardHeader className="text-center">
                <div className="mx-auto bg-secondary p-4 rounded-full mb-4">
                    <UserCircle className="h-16 w-16 text-muted-foreground" />
                </div>
                <CardTitle>Profile Page</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-muted-foreground">
                <p>This is where the user profile editing form and details would be displayed.</p>
                <p>Content to be added soon.</p>
            </CardContent>
        </Card>
    </div>
  );
}
