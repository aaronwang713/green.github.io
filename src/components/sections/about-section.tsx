import { SectionHeading } from "@/components/ui/section-heading";

const values = [
  {
    title: "创立理念",
    copy: "以专业、透明、长期主义的方式，降低学员接触欧洲科研与国际教育资源的门槛。",
  },
  {
    title: "发展愿景",
    copy: "成为连接欧洲教育资源与华语学习者的重要桥梁，持续培养具备全球竞争力的人才。",
  },
  {
    title: "课程原则",
    copy: "重视可实践、可追踪、可累积的能力建设，而不是只提供短期资讯。",
  },
  {
    title: "服务对象",
    copy: "适合关注科研能力、国际教育、专业表达与长期学习规划的学员及家庭。",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <div className="section-shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <SectionHeading
          eyebrow="About Us"
          title="以欧洲科研精神为基础，建立可信赖的教育发展平台"
          copy="基金会关注科研训练、国际教育与青年人才发展，透过系统化课程与专业导师资源，让学习者更早理解研究方法、国际视野与职业能力之间的关系。"
        />

        <div className="grid gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:grid-cols-2">
          {values.map((item) => (
            <article key={item.title} className="bg-foundation-paper p-7">
              <h3 className="text-xl font-semibold text-foundation-ink">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-foundation-muted">
                {item.copy}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
