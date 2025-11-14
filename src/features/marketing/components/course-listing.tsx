"use client";

import { use } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { getCourses } from "../queries";
import Heading from "@/components/heading";

export default function CourseListing({
  coursePromise,
}: {
  coursePromise: ReturnType<typeof getCourses>;
}) {
  const courses = use(coursePromise);

  return (
    <div>
      <Heading className="text-center mt-10">All Courses</Heading>
      <div className="grid  gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-6 max-w-3xl m-auto">
        {courses.map((course) => (
          <Card
            key={course.id}
            className="border border-border/50 rounded-sm shadow-sm hover:shadow-md transition-shadow"
          >
            <CardHeader className="space-y-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base font-medium">
                  {course.courseName}
                </CardTitle>

                <Badge
                  variant="outline"
                  className="text-[10px] font-medium px-2 py-0.5"
                >
                  {course.courseCode}
                </Badge>
              </div>

              <CardDescription className="text-xs text-muted-foreground">
                Created on {format(new Date(course.createdAt), "MMM d, yyyy")}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </div>
  );
}
