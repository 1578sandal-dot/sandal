import type { Metadata } from "next";
import { Blocks, FactTable, FaqList, KeywordFooter, KeywordHero } from "@/components/KeywordPage";
import { Section, StatGroup } from "@/components/sandal";

export const metadata: Metadata = {
  alternates: { canonical: "/delivery" },
  title: "새벽배송 | 샌달조식",
  description: "준비한 조식을 일반적으로 새벽 3~6시 사이, 기업별 약정시간에 맞춰 전달합니다. 서울 중심으로 운영하며 일부 지역은 협의 후 가능합니다.",
};

export default function DeliveryPage() {
  return (
    <>
      <KeywordHero
        slug="delivery"
        title={<>출근 전,<br /><em>약속한 시간</em>에 도착합니다</>}
        lead="준비한 조식을 약속된 시간에 전달해, 임직원이 아침에 바로 이용할 수 있도록 합니다."
        photo={{ src: "/images/sandal/direct-3.jpg", alt: "샌달 배송가방으로 새벽배송하는 모습", w: 760, h: 760 }}
      />
      <Section>
        <StatGroup items={[
          { value: "99%+", label: "최근 12개월 정시 배송 준수율" },
          { value: "06:00", label: "배송 완료 시각 (오전 6시 이전)" },
          { value: "30분", label: "문제 발생 시 평균 응답 시간" },
        ]} />
        <h2 className="mt-14 text-ink text-[26px] md:text-[30px] font-extrabold tracking-[-0.02em] mb-8">배송 조건</h2>
        <FactTable
          rows={[
            { item: "배송 시간", value: "일반적으로 새벽 3~6시", sub: "기업별 약정시간 협의" },
            { item: "배송 지역", value: "서울 중심", sub: "경기·인천 및 수도권 일부 조건 협의" },
            { item: "수량 변경", value: "원칙적으로 최소 2일 전 협의 권장" },
            { item: "휴무", value: "일요일 및 법정공휴일 미운영" },
          ]}
        />
      </Section>
      <Section tone="cream">
        <Blocks
          items={[
            {
              title: "전담 배송팀이 직접 운송합니다",
              body: <p>제조한 조식을 외부 택배에 맡기지 않고, 샌달조식 전담 배송팀이 책임지고 운송해 약속한 장소까지 전달합니다.</p>,
              photo: { src: "/images/sandal/truck-load.jpg", alt: "배송 차량에 적재된 샌달 박스", w: 750, h: 1000 },
            },
            {
              title: "새벽에 출고합니다",
              body: <p>매일 새벽 만든 조식을 바로 출고해, 임직원이 출근하기 전에 도착하도록 운영합니다.</p>,
              photo: { src: "/images/sandal/proof-delivery.jpg", alt: "샌달 배송가방", w: 378, h: 672 },
            },
          ]}
        />
      </Section>
      <Section>
        <h2 className="text-ink text-[26px] md:text-[30px] font-extrabold tracking-[-0.02em] mb-8">자주 묻는 질문</h2>
        <FaqList
          items={[
            { q: "어디까지 배송되나요?", a: "현재 서울 중심으로 운영하며, 일부 서울 외곽지역은 협의 후 가능합니다." },
            { q: "몇 시에 배송되나요?", a: "일반적으로 새벽 3~6시 사이 운영하며, 정확한 시간은 기업별 약정시간으로 협의합니다." },
          ]}
        />
      </Section>
      <KeywordFooter current="delivery" caption="우리 회사 지역도 배송 가능한지 확인해보세요." />
    </>
  );
}
