"use cache";

import { db } from "@/drizzle/db";
import { courses } from "@/drizzle/schema";
import { desc } from "drizzle-orm";
import { cacheTag } from "next/cache";

export async function getCourses() {
  cacheTag("courses");
  const allcourses = await db
    .select()
    .from(courses)
    .orderBy(desc(courses.createdAt));
  return allcourses;
}
