import { Suspense } from "react";
import CourseListing from "../components/course-listing";
import MainHero from "../components/main-hero";
import { getCourses } from "../queries";

export default function MarketingMainPage() {
  const courses = getCourses();
  return (
    <div>
      <MainHero />
      <Suspense fallback={<div>Course Loading...</div>}>
        <CourseListing coursePromise={courses} />
      </Suspense>
      <div className="my-20 text-center">footer</div>
    </div>
  );
}
