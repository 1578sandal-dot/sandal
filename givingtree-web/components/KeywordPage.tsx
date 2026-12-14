// 메인 초록 띠 키워드 5개(4주 식단·직접 제조·새벽배송·사내진열·무료 시식)의 전용 페이지 틀
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CONTACT, Cta, Section } from "@/components/sandal";

export const KEYWORDS = [
  { slug: "plan", title: "4주 식단", question: "메뉴는 어떻게 정하나요?" },
  { slug: "kitchen", title: "직접 제조", question: "누가 만드나요?" },
  { slug: "delivery", title: "새벽배송", question: "언제 도착하나요?" },
  { slug: "display", title: "사내진열", question: "받아서 어떻게 하나요?" },
  { slug: "trial", title: "무료 시식", question: "먼저 먹어볼 수 있나요?" },
] as const;

export type KeywordSlug = (typeof KEYWORDS)[number]["slug"];

type Photo = { src: string; alt: string; w: number; h: number };

export type Block = {
  title: string;
  body: ReactNode;
  photo?: Photo;
  caption?: string;
};

export function KeywordHero({
  slug,
  title,
  lead,
  photo,
}: {
  slug: KeywordSlug;
  title: ReactNode;
  lead: ReactNode;
  photo: Photo;
}) {
  const k = KEYWORDS.find((x) => x.slug === slug)!;
  const n = KEYWORDS.findIndex((x) => x.slug === slug) + 1;
  return (
    <section className="bg-cream">
      <div className="max-w-5xl mx-auto px-4 md:px-10 py-12 md:py-16 grid md:grid-cols-[1.05fr_1fr] gap-8 md:gap-12 items-center">
        <div className="break-keep">
          <p className="text-gold-text text-[15px] font-bold tracking-[0.14em]">
            {String(n).padStart(2, "0")} · {k.title}
          </p>
          <p className="mt-3 text-ink-muted text-[17px]">{k.question}</p>
          <h1 className="mt-2 text-ink text-[32px] leading-[42px] md:text-[42px] md:leading-[54px] font-extrabold tracking-[-0.02em] [&_em]:not-italic [&_em]:text-forest-deep">
            {title}
          </h1>
          <p className="mt-5 text-ink-body text-[17px] leading-7 md:text-[19px] md:leading-8">{lead}</p>
        </div>
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.w}
          height={photo.h}
          priority
          className="w-full h-[260px] md:h-[380px] object-cover rounded-[var(--radius-lg)] shadow-[var(--shadow-card)]"
        />
      </div>
    </section>
  );
}

// 사실 요약표: 왼쪽 항목, 오른쪽 값·보조설명
export function FactTable({ rows }: { rows: { item: string; value: string; sub?: string }[] }) {
  return (
    <dl className="bg-surface-subtle border border-line rounded-[var(--radius-xl)] px-6 md:px-10 py-2 divide-y divide-line">
      {rows.map((r) => (
        <div key={r.item} className="py-5 flex flex-col md:flex-row md:justify-between gap-1 md:gap-6 break-keep">
          <dt className="text-ink-body text-[16px] md:text-[17px] shrink-0">{r.item}</dt>
          <dd className="md:text-right">
            <div className="text-forest-deep font-bold text-[16px] md:text-[18px]">{r.value}</div>
            {r.sub && <div className="text-ink-muted text-[14px] mt-0.5">{r.sub}</div>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// 사진과 설명이 좌우로 번갈아 놓이는 구역
export function Blocks({ items }: { items: Block[] }) {
  return (
    <div className="flex flex-col gap-12 md:gap-16">
      {items.map((b, i) => (
        <div
          key={b.title}
          className={`grid gap-6 md:gap-12 items-center ${b.photo ? "md:grid-cols-2" : ""}`}
        >
          {b.photo && (
            <figure className={i % 2 ? "md:order-2" : ""}>
              <Image
                src={b.photo.src}
                alt={b.photo.alt}
                width={b.photo.w}
                height={b.photo.h}
                className="w-full h-[260px] md:h-[340px] object-cover rounded-[var(--radius-lg)]"
              />
              {b.caption && <figcaption className="mt-2 text-ink-muted text-[14px]">{b.caption}</figcaption>}
            </figure>
          )}
          <div className="break-keep">
            <h2 className="text-ink text-[24px] leading-8 md:text-[28px] md:leading-9 font-extrabold tracking-[-0.01em]">{b.title}</h2>
            <div className="mt-4 text-ink-body text-[16px] md:text-[17px] leading-7 md:leading-8 space-y-3">{b.body}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="grid md:grid-cols-2 gap-4">
      {items.map((f) => (
        <article key={f.q} className="bg-surface border border-line rounded-[var(--radius-xl)] p-6 md:p-7 break-keep">
          <h3 className="text-forest-deep text-[18px] leading-7 font-bold">Q. {f.q}</h3>
          <p className="mt-2 text-ink-body text-[16px] leading-[26px]">{f.a}</p>
        </article>
      ))}
    </div>
  );
}

// 페이지 맨 아래: 다른 키워드로 넘어가기 + 상담 버튼
export function KeywordFooter({ current, caption = "우리 회사 조건에 맞는 운영안을 확인해보세요." }: { current: KeywordSlug; caption?: string }) {
  return (
    <Section tone="muted">
      <p className="text-gold-text text-[15px] font-bold tracking-[0.14em] text-center">MORE</p>
      <h2 className="mt-3 text-center text-ink text-[26px] md:text-[30px] font-extrabold tracking-[-0.02em]">다른 운영 방식도 확인해보세요</h2>
      <nav aria-label="샌달조식 핵심 서비스" className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
        {KEYWORDS.filter((k) => k.slug !== current).map((k) => (
          <Link
            key={k.slug}
            href={`/${k.slug}`}
            className="group bg-surface border border-line rounded-[var(--radius-lg)] p-5 hover:border-line-strong transition-colors break-keep"
          >
            <span className="block text-ink-muted text-[14px]">{k.question}</span>
            <span className="mt-1 block text-forest-deep text-[19px] font-extrabold">
              {k.title} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">›</span>
            </span>
          </Link>
        ))}
      </nav>
      <Cta caption={caption}>도입 상담하기</Cta>
      <p className="mt-4 text-center text-ink-muted text-[15px]">
        상담 전화 <a href={CONTACT.tel} className="text-forest-deep font-bold">{CONTACT.phone}</a>
      </p>
    </Section>
  );
}
