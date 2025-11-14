"use client";
import { DataTable } from "@/components/table/data-table";
import { ColumnDef } from "@tanstack/react-table";
import { Edit, Notebook, Trash } from "lucide-react";
import { Fragment, use } from "react";
import { getCourses } from "../queries";

import DataTableActionDropdown from "@/components/table/data-table-action-dropdown";
import { DeleteCourse, EditCourse } from "./course-listing-table-actions";

export default function CourseListingTable({
  promise,
}: {
  promise: ReturnType<typeof getCourses>;
}) {
  const allCourses = use(promise);

  const columns: ColumnDef<Awaited<ReturnType<typeof getCourses>>[number]>[] = [
    {
      accessorKey: "courseName",
      header: "Course Name",
    },
    {
      accessorKey: "courseCode",
      header: "Course Code",
    },
    {
      id: "actions",
      cell: () => (
        <DataTableActionDropdown
          items={[
            {
              dropdownItem: (
                <Fragment>
                  <Edit /> Edit Course
                </Fragment>
              ),
              access: {
                show: "sheet",
                component: <EditCourse />,
              },
            },
            {
              dropdownItem: (
                <Fragment>
                  <Notebook /> Detail Info
                </Fragment>
              ),
              access: {
                show: "link",
                link: "/admin/status/overviews",
              },
            },
            {
              dropdownItem: (
                <Fragment>
                  <Trash /> Delete
                </Fragment>
              ),
              access: {
                show: "dialog",
                component: <DeleteCourse />,
              },
            },
          ]}
        />
      ),
    },
  ];
  return (
    <div>
      <DataTable columns={columns} data={allCourses} searchBy="courseName" />
    </div>
  );
}
