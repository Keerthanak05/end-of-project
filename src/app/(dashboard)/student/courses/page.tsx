import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { courses } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function CoursesPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold tracking-tight">Available Courses</h2>
      <p className="text-muted-foreground">
        Browse and enroll in courses to expand your knowledge.
      </p>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <Card key={course.id} className="flex flex-col">
            <CardHeader>
                <Image
                    src={course.imageUrl}
                    alt={course.title}
                    data-ai-hint={course.imageHint}
                    width={600}
                    height={400}
                    className="rounded-lg aspect-video object-cover"
                />
            </CardHeader>
            <CardContent className="flex-grow space-y-2">
              <CardTitle>{course.title}</CardTitle>
              <CardDescription>{course.description}</CardDescription>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <p className="text-sm text-muted-foreground">Taught by {course.teacher}</p>
              <Button>Enroll</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
