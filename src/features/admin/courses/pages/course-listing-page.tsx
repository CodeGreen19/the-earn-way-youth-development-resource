import Heading from "@/components/heading";
import { getCourses } from "../queries";
import CourseListingTable from "../components/course-listing-table";
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import DataTableSkleton from "@/components/table/data-table-skeleton";

export default async function CourseListingPage() {
  const coursesPromise = getCourses();
  return (
    <div>
      <Heading>All Courses</Heading>
      <ErrorBoundary fallback={<div>Error</div>}>
        <Suspense fallback={<DataTableSkleton />}>
          <CourseListingTable promise={coursesPromise} />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
