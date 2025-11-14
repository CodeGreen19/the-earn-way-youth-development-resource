"use client";

import CustomFormField from "@/components/form/custom-form-field";
import CustomFormSubmitBtn from "@/components/form/custom-form-submit-btn";
import { Form } from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  addCourseSchema,
  AddCourseSchemaShape,
  AddCourseSchemaType,
} from "../schemas";
import { createCourse } from "../actions";
import { toast } from "sonner";
import Heading from "@/components/heading";

// edit course ....................
function EditCourse() {
  return (
    <div>
      <Heading>Edit Course</Heading>
      <EditCourseForm />
    </div>
  );
}

function EditCourseForm() {
  const form = useForm<AddCourseSchemaType>({
    resolver: zodResolver(addCourseSchema),
    defaultValues: {
      courseCode: "",
      courseName: "",
    },
  });
  const isPending = form.formState.isSubmitting;
  const onSubmit = async (inputs: AddCourseSchemaType) => {
    const res = await createCourse(inputs);
    if (res.success) {
      toast.success(res.message);
      form.reset();
    }
    if (!res.success) toast.error(res.message);
  };
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <CustomFormField<AddCourseSchemaShape>
          form={form}
          input="text"
          name="courseName"
          title="Course name"
        />
        <CustomFormField<AddCourseSchemaShape>
          form={form}
          input="text"
          name="courseCode"
          title="Course code"
        />
        <CustomFormSubmitBtn isPending={isPending}>Submit</CustomFormSubmitBtn>
      </form>
    </Form>
  );
}

// delete course
function DeleteCourse() {
  return (
    <div>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, numquam
      consequatur? Dicta facilis quam veritatis ipsam eum vel corrupti tenetur
      nemo eligendi quis enim modi, quidem explicabo eius corporis? Corporis.
    </div>
  );
}

export { DeleteCourse, EditCourse };
