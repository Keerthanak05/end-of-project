'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { Palette, Save } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { useEffect, useState } from "react";

export default function SettingsPage() {
    const { toast } = useToast();
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);


    const handleSaveChanges = () => {
        toast({
            title: "Settings Saved",
            description: "Your preferences have been updated.",
        });
    };

    if (!mounted) {
        return null;
    }

    return (
        <div className="p-4 sm:p-8">
            <Card className="w-full max-w-3xl mx-auto">
                <CardHeader>
                    <CardTitle>Settings</CardTitle>
                    <CardDescription>Manage your application preferences.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <Palette className="w-6 h-6 text-primary" />
                            <h3 className="text-xl font-semibold">Appearance</h3>
                        </div>
                        <div className="pl-9">
                            <Label className="text-base">Theme</Label>
                            <p className="text-sm text-muted-foreground mb-4">Select the color scheme for the application.</p>
                            <RadioGroup value={theme} onValueChange={setTheme} className="flex flex-col sm:flex-row gap-4">
                                <Label htmlFor="r1" className="flex items-center gap-2 border rounded-md p-4 flex-1 hover:bg-accent hover:text-accent-foreground cursor-pointer [&:has([data-state=checked])]:border-primary">
                                    <RadioGroupItem value="light" id="r1" />
                                    <span>Light Mode</span>
                                </Label>
                                <Label htmlFor="r2" className="flex items-center gap-2 border rounded-md p-4 flex-1 hover:bg-accent hover:text-accent-foreground cursor-pointer [&:has([data-state=checked])]:border-primary">
                                    <RadioGroupItem value="dark" id="r2" />
                                     <span>Dark Mode</span>
                                </Label>
                                <Label htmlFor="r3" className="flex items-center gap-2 border rounded-md p-4 flex-1 hover:bg-accent hover:text-accent-foreground cursor-pointer [&:has([data-state=checked])]:border-primary">
                                    <RadioGroupItem value="system" id="r3" />
                                    <span>System Default</span>
                                </Label>
                            </RadioGroup>
                        </div>
                    </div>

                     <div className="flex justify-end pt-4">
                        <Button onClick={handleSaveChanges}>
                            <Save className="mr-2 h-4 w-4"/>
                            Save Changes
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
