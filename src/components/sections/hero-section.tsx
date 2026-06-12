import Image from "next/image";

export function HeroSection() {
  return (
    <section id="home" className="overflow-hidden bg-foundation-paper">
      <div className="section-shell grid min-h-[calc(100vh-4rem)] gap-12 py-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:py-20">
        <div className="max-w-3xl">
          <p className="section-eyebrow">European Research Foundation</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.02] text-foundation-ink sm:text-6xl lg:text-7xl">
            连接欧洲科研资源，建立面向未来的学习能力
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-foundation-muted">
            旭发欧洲科研基金会以科研素养、国际教育规划与专业表达训练为核心，帮助学员建立清晰路径、可信能力与长期视野。
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#courses" className="primary-button">
              查看课程
            </a>
            <a href="#join" className="secondary-button">
              预约咨询
            </a>
          </div>

          <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-5 border-t border-stone-200 pt-6">
            {[
              ["3+", "核心课程方向"],
              ["EU", "欧洲教育视野"],
              ["1:1", "路径咨询支持"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="text-3xl font-semibold text-foundation-green">
                  {value}
                </dt>
                <dd className="mt-1 text-sm text-foundation-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="absolute -left-6 top-10 hidden h-32 w-32 rounded-full border border-foundation-green/20 lg:block" />
          <div className="relative overflow-hidden rounded-[1.5rem] border border-stone-200 bg-white p-3 shadow-soft">
            <Image
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=85"
              alt="国际教育与科研交流场景"
              width={1400}
              height={1050}
              priority
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <div className="grid gap-3 border-t border-stone-200 p-4 sm:grid-cols-3">
              {["科研方法", "教育规划", "专业表达"].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-foundation-mist px-4 py-2 text-center text-sm font-semibold text-foundation-green"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
