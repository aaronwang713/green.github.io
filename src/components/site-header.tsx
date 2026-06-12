import { navItems } from "@/lib/navigation";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-foundation-paper/90 backdrop-blur-xl">
      <div className="section-shell flex h-16 items-center justify-between">
        <a
          href="#home"
          className="text-sm font-semibold tracking-wide text-foundation-ink"
        >
          旭发欧洲科研基金会
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-foundation-muted transition hover:text-foundation-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a href="#join" className="primary-button px-5 py-2.5">
          预约咨询
        </a>
      </div>
    </header>
  );
}
