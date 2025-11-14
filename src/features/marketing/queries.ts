"use cache";

import { db } from "@/drizzle/db";
import { courses } from "@/drizzle/schema";
import { desc } from "drizzle-orm";

export async function getCourses() {
  return await db
    .select()
    .from(courses)
    .orderBy(desc(courses.createdAt))
    .limit(10);
}
