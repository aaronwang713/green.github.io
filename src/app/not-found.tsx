import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-white px-5 text-center">
      <div>
        <p className="section-eyebrow">404</p>
        <h1 className="mt-4 text-3xl font-semibold text-foundation-ink">
          页面不存在
        </h1>
        <p className="mt-4 text-sm text-neutral-600">
          请返回首页继续浏览基金会资讯。
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-md bg-foundation-green px-5 py-3 text-sm font-semibold text-white"
        >
          返回首页
        </Link>
      </div>
    </main>
  );
}
