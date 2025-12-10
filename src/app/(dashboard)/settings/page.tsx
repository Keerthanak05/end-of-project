'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { Bell, Palette, Save } from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
    const { toast } = useToast();
    const [theme, setTheme] = useState("light");
    const [notifications, setNotifications] = useState({
        newGrades: true,
        courseUpdates: false,
        chatbotResponses: true,
    });

    const handleSaveChanges = () => {
        // In a real app, you'd save these settings to a backend.
        console.log("Saving settings:", { theme, notifications });
        toast({
            title: "Settings Saved",
            description: "Your preferences have been updated.",
        });
    };

    return (
        <div className="p-4 sm:p-8">
            <Card className="w-full max-w-3xl mx-auto">
                <CardHeader>
                    <CardTitle>Settings</CardTitle>
                    <CardDescription>Manage your account and application preferences.</CardDescription>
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
                            <RadioGroup defaultValue="light" value={theme} onValueChange={setTheme} className="flex flex-col sm:flex-row gap-4">
                                <Label htmlFor="r1" className="flex items-center gap-2 border rounded-md p-4 flex-1 hover:bg-accent hover:text-accent-foreground cursor-pointer [&:has([data-state=checked])]:border-primary">
                                    <RadioGroupItem value="light" id="r1" />
                                    <span>Light Mode</span>
                                </Label>
                                <Label htmlFor="r2" className="flex items-center gap-2 border rounded-md p-4 flex-1 hover:bg-accent hover:text-accent-foreground cursor-pointer [&:has([data-state=checked])]:border-primary">
                                    <RadioGroupItem value="dark" id="r2" disabled/>
                                     <span>Dark Mode (coming soon)</span>
                                </Label>
                                <Label htmlFor="r3" className="flex items-center gap-2 border rounded-md p-4 flex-1 hover:bg-accent hover:text-accent-foreground cursor-pointer [&:has([data-state=checked])]:border-primary">
                                    <RadioGroupItem value="system" id="r3" disabled />
                                    <span>System Default (coming soon)</span>
                                </Label>
                            </RadioGroup>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <Bell className="w-6 h-6 text-primary" />
                             <h3 className="text-xl font-semibold">Notifications</h3>
                        </div>
                         <div className="pl-9 space-y-4">
                            <Label className="text-base">Email Notifications</Label>
                            <p className="text-sm text-muted-foreground">Choose which emails you want to receive.</p>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-4 border rounded-md">
                                    <div>
                                        <Label htmlFor="new-grades">New Grades</Label>
                                        <p className="text-sm text-muted-foreground">Get notified when a new assignment is graded.</p>
                                    </div>
                                    <Switch
                                        id="new-grades"
                                        checked={notifications.newGrades}
                                        onCheckedChange={(checked) => setNotifications(prev => ({...prev, newGrades: checked}))}
                                    />
                                </div>
                                <div className="flex items-center justify-between p-4 border rounded-md">
                                    <div>
                                        <Label htmlFor="course-updates">Course Updates</Label>
                                        <p className="text-sm text-muted-foreground">Receive updates about your enrolled courses.</p>
                                    </div>
                                    <Switch
                                        id="course-updates"
                                        checked={notifications.courseUpdates}
                                        onCheckedChange={(checked) => setNotifications(prev => ({...prev, courseUpdates: checked}))}
                                    />
                                </div>
                                 <div className="flex items-center justify-between p-4 border rounded-md">
                                    <div>
                                        <Label htmlFor="chatbot-responses">Chatbot Summaries</Label>
                                        <p className="text-sm text-muted-foreground">Get occasional summaries of your chatbot conversations.</p>
                                    </div>
                                    <Switch
                                        id="chatbot-responses"
                                        checked={notifications.chatbotResponses}
                                        onCheckedChange={(checked) => setNotifications(prev => ({...prev, chatbotResponses: checked}))}
                                    />
                                </div>
                            </div>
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