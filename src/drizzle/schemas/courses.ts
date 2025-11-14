import { pgTable, text, uuid } from "drizzle-orm/pg-core";
import { createdAt, updatedAt } from "../helpers";

export const courses = pgTable("courses", {
  id: uuid("id").primaryKey().defaultRandom(),
  courseName: text("course_name").notNull(),
  courseCode: text("course_code").notNull().unique(),
  createdAt,
  updatedAt,
});
