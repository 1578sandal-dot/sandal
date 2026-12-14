import type { Metadata } from "next";
import Image from "next/image";
import { Blocks, KeywordFooter, KeywordHero } from "@/components/KeywordPage";
import { Section, StatGroup } from "@/components/sandal";

export const metadata: Metadata = {
  alternates: { canonical: "/kitchen" },
  title: "직접 제조 | 샌달조식",
  description: "주요 원재료 확인부터 자체 위생 생산 시설의 제조·포장까지 샌달조식이 직접 관리합니다. 음식물배상책임보험 1억 원에 가입되어 있습니다.",
};

export default function KitchenPage() {
  return (
    <>
      <KeywordHero
        slug="kitchen"
        title={<>주요 메뉴는<br /><em>자체 위생 시설에서 직접</em> 만듭니다</>}
        lead="원재료 확인부터 제조·포장까지 중간 업체 없이 샌달조식이 직접 관리합니다."
        photo={{ src: "/images/sandal/direct-2.jpg", alt: "자체 위생 생산 시설에서 메뉴를 포장하는 모습", w: 764, h: 807 }}
      />
      <Section>
        <StatGroup items={[
          { value: "10년", label: "검증된 위생 운영" },
          { value: "100%", label: "위생 점검 통과율" },
          { value: "특허", label: "부피 조절 용기 실용신안" },
        ]} />
        <div className="mt-14" />
        <Blocks
          items={[
            {
              title: "원재료부터 직접 확인합니다",
              body: (
                <>
                  <p>신선한 식재료의 선별부터 검수와 구매까지, 샌달조식이 원천부터 직접 관리합니다.</p>
                  <p>매일 새벽 대표가 시장에서 직접 선별한 원물을 조달하고 검수합니다.</p>
                </>
              ),
              photo: { src: "/images/sandal/direct-1.jpg", alt: "샌드위치에 쓰이는 신선한 식재료", w: 760, h: 760 },
            },
            {
              title: "자체 시설에서 조리하고 포장합니다",
              body: (
                <>
                  <p>자체 위생 생산 시설에서 메인 메뉴를 직접 조리하고, 품질 유지를 위해 꼼꼼하게 포장합니다.</p>
                  <p>10년 기술력이 쌓인 자사 시설에서 매일 새벽 만들어 당일 전달합니다.</p>
                </>
              ),
              photo: { src: "/images/sandal/packing-1.jpg", alt: "위생 장갑을 끼고 조식을 포장하는 모습", w: 750, h: 1000 },
            },
            {
              title: "문제가 생기면 한 곳에서 책임집니다",
              body: (
                <>
                  <p>제조부터 배송까지 직접 운영하기 때문에, 문제가 생겨도 업체 사이에서 책임을 미루지 않습니다.</p>
                  <p>샌달조식이 단일 창구로 바로 대응합니다.</p>
                </>
              ),
              photo: { src: "/images/sandal/kitchen-bake.jpg", alt: "자체 시설에서 마들렌을 굽는 모습", w: 1000, h: 663 },
            },
          ]}
        />
      </Section>
      <Section tone="cream">
        <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center break-keep">
          <div>
            <p className="text-gold-text text-[15px] font-bold tracking-[0.14em]">OFFICIAL PROOF</p>
            <h2 className="mt-3 text-ink text-[26px] md:text-[30px] font-extrabold tracking-[-0.02em]">음식물배상책임보험 1억 가입</h2>
            <p className="mt-4 text-ink-body text-[16px] md:text-[17px] leading-7">
              DB손해보험 음식물배상책임보험에 가입되어 있으며, 1사고당 최대 1억 원까지 보상합니다. 부피 조절 용기 실용신안 특허도 보유하고 있습니다.
            </p>
          </div>
          <Image src="/images/sandal/cert-insurance.jpg" alt="음식물배상책임보험 가입증명서" width={304} height={437} className="w-[200px] h-auto border border-line rounded-[var(--radius-sm)] mx-auto" />
        </div>
      </Section>
      <KeywordFooter current="kitchen" />
    </>
  );
}
