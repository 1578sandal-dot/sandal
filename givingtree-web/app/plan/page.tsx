import type { Metadata } from "next";
import Link from "next/link";
import { Blocks, FaqList, KeywordFooter, KeywordHero } from "@/components/KeywordPage";
import { MENU_NAV } from "@/components/MenuClient";
import { Chip, Section } from "@/components/sandal";

export const metadata: Metadata = {
  alternates: { canonical: "/plan" },
  title: "4주 식단 | 샌달조식",
  description: "기업별 운영요일·예산·선호도를 고려해 4주 식단안을 제안하고 협의합니다. 매주 메뉴를 처음부터 다시 고민하는 담당자의 부담을 덜어드립니다.",
};

export default function PlanPage() {
  return (
    <>
      <KeywordHero
        slug="plan"
        title={<>매주 메뉴 고민 없이,<br /><em>4주 식단</em>으로 운영합니다</>}
        lead="기업별 운영요일·예산·선호도를 고려해 4주 식단안을 제안하고 협의합니다. 담당자는 확정만 하시면 됩니다."
        photo={{ src: "/images/sandal/menu-mosaic.jpg", alt: "샌달조식 메뉴 모음", w: 860, h: 599 }}
      />
      <Section>
        <Blocks
          items={[
            {
              title: "실제로 이렇게 운영합니다",
              body: (
                <>
                  <p>한 달 단위로 요일마다 다른 메뉴를 배치해, 같은 메뉴가 반복되지 않게 구성합니다.</p>
                  <p>식단표에는 날짜별 메뉴와 수량이 함께 정리되어, 담당자가 한눈에 확인할 수 있습니다.</p>
                </>
              ),
              photo: { src: "/images/sandal/diet-table.jpg", alt: "샌달조식 실제 4주 식단표", w: 740, h: 991 },
              caption: "실제 운영 중인 식단표",
            },
            {
              title: "우리 회사에 맞게 협의합니다",
              body: (
                <>
                  <p>샌달조식이 추천 식단안을 제안하거나, 고객사 희망메뉴를 반영해 함께 조정할 수 있습니다.</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {["추천 식단안 제안", "고객사 희망메뉴 협의", "선호·기피 메뉴 조정", "예산별 구성 협의", "운영요일별 조정"].map((c) => (
                      <Chip key={c}>{c}</Chip>
                    ))}
                  </div>
                </>
              ),
            },
            {
              title: "한 달 동안 지루하지 않은 선택폭",
              body: (
                <>
                  <p>{MENU_NAV.length}개 카테고리의 메뉴를 섞어 4주 식단을 만듭니다.</p>
                  <p className="text-forest-deep font-bold">{MENU_NAV.map((m) => m.name).join(" · ")}</p>
                  <p>
                    <Link href="/menu" className="text-forest-deep font-bold underline underline-offset-4">전체 메뉴 사진 보기 ›</Link>
                  </p>
                </>
              ),
              photo: { src: "/images/sandal/plan-b.jpg", alt: "메인과 사이드를 함께 구성한 조식", w: 770, h: 586 },
            },
          ]}
        />
      </Section>
      <Section tone="cream">
        <h2 className="text-ink text-[26px] md:text-[30px] font-extrabold tracking-[-0.02em] mb-8">자주 묻는 질문</h2>
        <FaqList
          items={[
            { q: "4주 식단은 어떻게 정하나요?", a: "샌달조식이 추천 식단안을 제안하거나, 고객사 희망메뉴를 반영해 함께 조정할 수 있습니다." },
            { q: "수량 변경도 가능한가요?", a: "메뉴 및 주문조건에 따라 달라질 수 있으며, 원칙적으로 최소 2일 전 협의를 권장합니다." },
          ]}
        />
      </Section>
      <KeywordFooter current="plan" caption="우리 회사 조건에 맞는 4주 식단안을 받아보세요." />
    </>
  );
}
