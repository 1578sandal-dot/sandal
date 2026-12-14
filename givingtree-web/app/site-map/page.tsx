import type { Metadata } from "next";
import Link from "next/link";
import { KEYWORDS } from "@/components/KeywordPage";
import { navLinks } from "@/components/siteNav";
import { PageHero, Section } from "@/components/sandal";

export const metadata: Metadata = {
  alternates: { canonical: "/site-map" },
  title: "사이트맵 | 샌달조식",
  description: "샌달조식 홈페이지의 모든 페이지를 한눈에 확인하세요.",
};

const groups = [
  ...navLinks,
  {
    href: "/",
    label: "샌달조식 운영 방식",
    subs: KEYWORDS.map((k) => ({ href: `/${k.slug}`, label: k.title })),
  },
];

export default function SiteMapPage() {
  return (
    <>
      <PageHero eyebrow="SITEMAP" title={<>사이트맵</>} description="샌달조식 홈페이지의 모든 페이지를 한눈에 확인하세요." />
      <Section>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {groups.map((g) => (
            <section key={g.label} className="bg-surface-subtle border border-line rounded-[var(--radius-xl)] p-6 md:p-7 break-keep">
              <h2 className="pb-3 border-b-2 border-forest">
                <Link href={g.href} className="text-forest-deep text-[20px] font-extrabold hover:underline underline-offset-4">
                  {g.label}
                </Link>
              </h2>
              <ul className="mt-3">
                {g.subs.map((s) => (
                  <li key={s.href}>
                    <Link href={s.href} className="block py-1.5 text-ink-body text-[16px] hover:text-forest-deep hover:underline underline-offset-4">
                      {s.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <p className="mt-8 text-ink-muted text-[15px]">
          <Link href="/" className="hover:text-forest-deep">홈</Link>
          {" · "}
          <Link href="/privacy" className="hover:text-forest-deep">개인정보처리방침</Link>
        </p>
      </Section>
    </>
  );
}
