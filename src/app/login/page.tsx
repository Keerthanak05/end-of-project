import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import { LoginForm } from '@/components/login-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoginPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-secondary/50">
      <div className="w-full max-w-md p-4">
        <Link href="/" className="flex items-center justify-center mb-6 text-foreground">
          <GraduationCap className="h-8 w-8 text-primary" />
          <span className="ml-3 text-2xl font-bold">AutoGrade</span>
        </Link>
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Welcome Back</CardTitle>
            <CardDescription>Select your role and sign in to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
