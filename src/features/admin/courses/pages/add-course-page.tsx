import Heading from "@/components/heading";
import AddCourseForm from "../components/add-course-form";

export default function AddCoursePage() {
  return (
    <div className="max-w-md">
      <Heading>Add New Course</Heading>
      <AddCourseForm />
    </div>
  );
}
