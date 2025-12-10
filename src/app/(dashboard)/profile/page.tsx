'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { users } from "@/lib/data";

// In a real app, you'd get the current user from an auth context.
const currentUser = users.find(u => u.role === 'Admin');

export default function ProfilePage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const [name, setName] = useState(currentUser?.name || "Admin User");
  const [email, setEmail] = useState(currentUser?.email || "admin@example.com");
  const [bio, setBio] = useState("A passionate learner and aspiring software developer, currently focused on expanding my knowledge in computer science and exploring new technologies.");
  const [avatar, setAvatar] = useState("https://image2url.com/images/1765348518200-e96f6857-8113-4f48-a1f8-38e0eb075468.jpeg");
  const [newAvatarFile, setNewAvatarFile] = useState<File | null>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setNewAvatarFile(file);
      setAvatar(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const updatedName = formData.get('name') as string;
    const updatedEmail = formData.get('email') as string;
    const updatedBio = formData.get('bio') as string;

    // Simulate API call to save data
    setTimeout(() => {
      setName(updatedName);
      setEmail(updatedEmail);
      setBio(updatedBio);
      
      if (newAvatarFile) {
        // In a real app: uploadFile(newAvatarFile).then(url => setAvatar(url));
      }

      toast({
        title: "Profile Updated",
        description: "Your profile information has been successfully saved.",
      });
      setIsLoading(false);
    }, 1500);
  }

  if (!currentUser) return null;

  return (
    <div className="p-4 sm:p-8">
        <Card className="w-full max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>My Profile</CardTitle>
                <CardDescription>Update your personal information and photo.</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="flex items-center space-x-6">
                         <Avatar className="h-24 w-24">
                            <AvatarImage src={avatar} alt={name} />
                            <AvatarFallback>{name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                            <Label htmlFor="picture">Profile Picture</Label>
                            <div className="flex items-center gap-2">
                                <Input id="picture" type="file" className="max-w-xs" onChange={handleAvatarChange} accept="image/*" />
                            </div>
                            <p className="text-xs text-muted-foreground">PNG, JPG, GIF up to 10MB.</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input id="name" name="name" defaultValue={name} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email Address</Label>
                            <Input id="email" name="email" type="email" defaultValue={email} />
                        </div>
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="bio">Bio</Label>
                        <Textarea
                            id="bio"
                            name="bio"
                            className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="Tell us a little bit about yourself"
                            defaultValue={bio}
                        />
                    </div>
                    <div className="flex justify-end">
                        <Button type="submit" disabled={isLoading}>
                             {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Changes
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    </div>
  );
}
