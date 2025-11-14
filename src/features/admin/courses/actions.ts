"use server";

import { db } from "@/drizzle/db";
import { AddCourseSchemaType } from "./schemas";
import { courses } from "@/drizzle/schema";
import { errorMessage, successMessage } from "@/lib/helpers";
import { eq } from "drizzle-orm";
import { revalidateTag, updateTag } from "next/cache";

export async function createCourse(inputs: AddCourseSchemaType) {
  const [isCourseCodeExist] = await db
    .select()
    .from(courses)
    .where(eq(courses.courseCode, inputs.courseCode));
  if (isCourseCodeExist) {
    return errorMessage("Course code already exists");
  }
  await db.insert(courses).values(inputs);
  updateTag("courses");
  return successMessage("New course created");
}
