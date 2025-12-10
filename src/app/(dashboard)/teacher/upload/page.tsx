import { UploadForm } from "@/components/teacher/upload-form";

export default function UploadPage() {
    return (
        <div className="space-y-4">
            <h2 className="text-2xl font-bold tracking-tight">Evaluate Answer Sheet</h2>
            <p className="text-muted-foreground">
                Upload a student's handwritten answer sheet and provide the answer key for AI-powered evaluation.
            </p>
            <div className="max-w-2xl">
                <UploadForm />
            </div>
        </div>
    );
}
