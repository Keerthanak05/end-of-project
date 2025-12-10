import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="flex items-center justify-center p-8">
        <Card className="w-full max-w-lg">
            <CardHeader className="text-center">
                <div className="mx-auto bg-secondary p-4 rounded-full mb-4">
                    <Settings className="h-16 w-16 text-muted-foreground" />
                </div>
                <CardTitle>Settings Page</CardTitle>
            </CardHeader>
            <CardContent className="text-center text-muted-foreground">
                <p>This is where user and application settings would be configured.</p>
                <p>Content to be added soon.</p>
            </CardContent>
        </Card>
    </div>
  );
}
