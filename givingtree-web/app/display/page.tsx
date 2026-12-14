import type { Metadata } from "next";
import { Blocks, FaqList, KeywordFooter, KeywordHero } from "@/components/KeywordPage";
import { Section } from "@/components/sandal";

export const metadata: Metadata = {
  alternates: { canonical: "/display" },
  title: "사내진열 | 샌달조식",
  description: "사전에 약속된 사내 지정 장소에 조식을 진열해, 별도 세팅 없이 직원들이 바로 이용할 수 있습니다. 진열 또는 배송박스 전달·회수 방식으로 협의합니다.",
};

export default function DisplayPage() {
  return (
    <>
      <KeywordHero
        slug="display"
        title={<>별도 세팅 없이,<br /><em>바로 꺼내 드시도록</em> 진열합니다</>}
        lead="사전에 약속된 위치에 조식을 진열하여, 직원들이 출근하면서 바로 이용할 수 있도록 합니다."
        photo={{ src: "/images/sandal/direct-4.jpg", alt: "사내 지정 장소에 진열된 조식", w: 760, h: 760 }}
      />
      <Section>
        <Blocks
          items={[
            {
              title: "사내 지정 장소에 진열합니다",
              body: (
                <>
                  <p>기업과 미리 정한 장소에 메뉴별로 정리해 진열합니다.</p>
                  <p>담당자가 아침마다 받아서 나눠 놓을 필요가 없습니다.</p>
                </>
              ),
              photo: { src: "/images/sandal/hero.jpg", alt: "사내 카운터에 진열된 샌드위치와 도시락", w: 780, h: 439 },
            },
            {
              title: "운영 환경에 맞춰 방식을 정합니다",
              body: (
                <>
                  <p>기업별 지정장소와 운영환경을 확인해 진열 방식을 협의합니다.</p>
                  <p>진열이 어려운 환경이라면 배송박스로 전달하고 회수하는 방식으로도 운영할 수 있습니다.</p>
                  <p>현장에서 문제가 생기면 평균 30분 안에 대응합니다.</p>
                </>
              ),
              photo: { src: "/images/sandal/present.jpg", alt: "사내에 진열된 정기조식", w: 696, h: 360 },
            },
            {
              title: "규모가 커도 같은 기준으로",
              body: <p>약 950명 규모 조직에도 주 3회, 2년 이상 정기조식을 운영하고 있습니다.</p>,
              photo: { src: "/images/sandal/proof-display.jpg", alt: "정기조식 사내진열 현장", w: 378, h: 672 },
            },
          ]}
        />
      </Section>
      <Section tone="cream">
        <h2 className="text-ink text-[26px] md:text-[30px] font-extrabold tracking-[-0.02em] mb-8">자주 묻는 질문</h2>
        <FaqList
          items={[
            { q: "사내 진열도 가능한가요?", a: "기업별 지정장소와 운영환경을 확인해 진열 방식을 협의합니다." },
            { q: "도입 전에 방문미팅도 가능한가요?", a: "필요 시 일정 협의 후 방문미팅을 진행할 수 있습니다." },
          ]}
        />
      </Section>
      <KeywordFooter current="display" />
    </>
  );
}
