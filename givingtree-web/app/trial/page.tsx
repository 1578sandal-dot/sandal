import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { Blocks, KeywordFooter, KeywordHero } from "@/components/KeywordPage";
import { CONTACT, Section } from "@/components/sandal";

export const metadata: Metadata = {
  alternates: { canonical: "/trial" },
  title: "무료 시식 | 샌달조식",
  description: "정기조식 도입을 검토하는 기업의 규모·지역·예산·도입계획을 확인한 뒤 무료 시식 가능 여부를 안내드립니다.",
};

const steps = [
  { t: "문의", d: "아래 양식이나 전화로 알려주세요" },
  { t: "조건 확인", d: "인원·지역·예산·도입계획 확인" },
  { t: "시식 안내", d: "무료 시식 가능 여부와 일정 안내" },
  { t: "맞춤 제안", d: "당일 맞춤 견적 회신, 4주 식단안 함께 제안" },
];

export default function TrialPage() {
  return (
    <>
      <KeywordHero
        slug="trial"
        title={<>정기조식,<br /><em>먼저 드셔 보고</em> 결정하세요</>}
        lead="정기조식 도입을 검토하는 기업의 규모·지역·예산·도입계획을 확인한 뒤 무료 시식 가능 여부를 안내드립니다."
        photo={{ src: "/images/sandal/plan-c.jpg", alt: "여러 메뉴로 구성한 샌달조식", w: 770, h: 586 }}
      />
      <Section>
        <h2 className="text-ink text-[26px] md:text-[30px] font-extrabold tracking-[-0.02em] mb-8">진행 순서</h2>
        <ol className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {steps.map((s, i) => (
            <li key={s.t} className="bg-surface-subtle border border-line rounded-[var(--radius-xl)] p-5 md:p-6 break-keep">
              <p className="text-gold-text text-[15px] font-extrabold tabular-nums">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-1 text-forest-deep text-[19px] font-extrabold">{s.t}</p>
              <p className="mt-1 text-ink-body text-[15px] leading-6">{s.d}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12">
          <Blocks
            items={[
              {
                title: "시식과 함께 확인할 수 있습니다",
                body: (
                  <>
                    <p>귀사 인원과 예산에 맞춘 샘플로 실제 메뉴를 맛보면서, 우리 회사에 맞는 구성과 예산을 함께 정할 수 있습니다.</p>
                    <p>필요하면 일정을 맞춰 방문미팅도 진행합니다.</p>
                  </>
                ),
                photo: { src: "/images/sandal/review-3.jpg", alt: "기업 로비 테이블에 놓인 조식", w: 770, h: 580 },
              },
            ]}
          />
        </div>
      </Section>
      <Section tone="cream" id="apply">
        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 break-keep">
            <p className="text-gold-text text-[15px] font-bold tracking-[0.14em]">APPLY</p>
            <h2 className="mt-3 text-ink text-[26px] md:text-[30px] font-extrabold tracking-[-0.02em]">무료 시식 문의</h2>
            <p className="mt-4 text-ink-body text-[16px] md:text-[17px] leading-7">
              문의 내용에 인원과 지역, 희망 일정을 적어 주시면 시식 가능 여부부터 빠르게 안내드립니다.
            </p>
            <p className="mt-6 text-ink-muted text-[15px]">전화 문의</p>
            <a href={CONTACT.tel} className="block text-forest-deep text-[32px] font-extrabold tracking-[-0.02em]">{CONTACT.phone}</a>
          </div>
          <div className="lg:col-span-3 min-w-0">
            <ContactForm />
          </div>
        </div>
      </Section>
      <KeywordFooter current="trial" caption="정기조식 도입 전 궁금한 점부터 상담해보세요." />
    </>
  );
}
