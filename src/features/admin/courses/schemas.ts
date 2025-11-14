import { z } from "zod";

export const addCourseSchema = z.object({
  courseName: z.string().min(1, "Course name cannot be empty."),
  courseCode: z.string().min(1, "Course code cannot be empty."),
});
export type AddCourseSchemaType = z.infer<typeof addCourseSchema>;
export type AddCourseSchemaShape = typeof addCourseSchema.shape;
