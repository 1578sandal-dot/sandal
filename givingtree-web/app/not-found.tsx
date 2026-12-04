import type { Metadata } from "next";
import { Button, CONTACT } from "@/components/sandal";

// GA4에서 404만 골라 볼 수 있도록 "404"가 들어간 고정 제목
export const metadata: Metadata = {
  title: "404 | 페이지를 찾을 수 없습니다 – 샌달조식",
};

export default function NotFound() {
  return (
    <section className="bg-cream">
      <div className="max-w-7xl mx-auto px-4 md:px-10 py-20 md:py-28 text-center break-keep">
        <p className="text-gold-text text-[15px] leading-5 font-bold tracking-[0.14em]">404 NOT FOUND</p>
        <h1 className="mt-4 text-ink text-[30px] leading-[40px] md:text-[44px] md:leading-[56px] font-extrabold tracking-[-0.02em]">
          찾으시는 페이지가 없습니다.
        </h1>
        <p className="mt-5 max-w-xl mx-auto text-ink-body text-[17px] leading-7 md:text-[19px] md:leading-8">
          주소가 바뀌었거나 더 이상 제공하지 않는 페이지입니다.{" "}
          <br className="hidden md:block" />
          아래에서 원하시는 정보를 찾아보세요.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" size="md">홈으로</Button>
          <Button href="/menu" variant="secondary" size="md">메뉴 보기</Button>
          <Button href="/contact" variant="secondary" size="md">문의하기</Button>
        </div>
        <p className="mt-10 text-ink-muted text-[15px]">
          상담 전화 <a href={CONTACT.tel} className="text-forest-deep font-bold">{CONTACT.phone}</a>
        </p>
      </div>
    </section>
  );
}
