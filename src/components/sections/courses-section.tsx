import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { courses } from "@/data/courses";

export function CoursesSection() {
  return (
    <section id="courses" className="bg-foundation-paper py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Courses"
          title="围绕科研、规划与表达，建立完整能力结构"
          copy="课程内容集中管理，未来新增课程、调整图片或修改说明，只需更新资料档即可同步画面。"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {courses.map((course, index) => (
            <article
              key={course.title}
              className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="relative">
                <Image
                  src={course.imageUrl}
                  alt={course.title}
                  width={1200}
                  height={900}
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-foundation-green backdrop-blur">
                  0{index + 1}
                </span>
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-semibold text-foundation-ink">
                  {course.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-foundation-muted">
                  {course.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
