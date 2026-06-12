import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";
import { teachers } from "@/data/teachers";

export function TeachersSection() {
  return (
    <section id="teachers" className="bg-white py-20 sm:py-28">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Faculty"
          title="由具备国际教育与科研经验的导师共同支持"
          copy="讲师资料独立维护，方便未来替换照片、更新职称或扩充团队阵容。"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {teachers.map((teacher) => (
            <article
              key={teacher.name}
              className="surface-card overflow-hidden transition hover:-translate-y-1 hover:shadow-soft"
            >
              <Image
                src={teacher.imageUrl}
                alt={teacher.name}
                width={900}
                height={720}
                className="aspect-[5/4] w-full object-cover"
              />
              <div className="p-7">
                <h3 className="text-2xl font-semibold text-foundation-ink">
                  {teacher.name}
                </h3>
                <p className="mt-2 text-sm font-semibold text-foundation-copper">
                  {teacher.title}
                </p>
                <p className="mt-5 text-sm leading-7 text-foundation-muted">
                  {teacher.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
