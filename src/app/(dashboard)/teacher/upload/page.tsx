'use client';

import { UploadForm } from '@/components/teacher/upload-form';
import { useEffect, useState } from 'react';

export default function UploadPage() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold tracking-tight">
        Evaluate Answer Sheet
      </h2>
      <p className="text-muted-foreground">
        Upload a student's handwritten answer sheet and provide the answer key
        for AI-powered evaluation.
      </p>
      <div className="max-w-2xl">
        {isClient && <UploadForm />}
      </div>
    </div>
  );
}
