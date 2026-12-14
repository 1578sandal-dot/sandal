// 맨 위 메뉴·사이트맵이 함께 쓰는 사이트 구조
import { MENU_NAV } from "@/components/MenuClient";
import { CONTACT } from "@/components/sandal";

export type SubLink = { href: string; label: string };

export const navLinks: { href: string; label: string; subs: SubLink[] }[] = [
  {
    href: "/breakfast",
    label: "기업 정기조식",
    subs: [
      { href: "/plan", label: "4주 식단" },
      { href: "/kitchen", label: "직접 제조" },
      { href: "/delivery", label: "새벽배송" },
      { href: "/display", label: "사내진열" },
      { href: "/trial", label: "무료 시식" },
      { href: "/breakfast#cases", label: "운영 사례" },
      { href: "/breakfast#reviews", label: "이용 후기" },
      { href: "/breakfast#budget", label: "예산별 구성" },
      { href: "/breakfast#faq", label: "자주 묻는 질문" },
      { href: "/breakfast#conditions", label: "운영 조건" },
    ],
  },
  {
    href: "/services",
    label: "서비스",
    subs: [
      { href: "/services#service-01", label: "기업 정기조식" },
      { href: "/services#service-02", label: "단체 도시락" },
      { href: "/services#service-03", label: "행사 간식 패키지" },
      { href: "/services#service-04", label: "대규모 케이터링" },
    ],
  },
  {
    href: "/menu",
    label: "메뉴",
    subs: MENU_NAV.map(({ id, name }) => ({ href: `/menu#menu-${id}`, label: name })),
  },
  {
    href: "/about",
    label: "회사소개",
    subs: [
      { href: "/about#vision", label: "비전·미션" },
      { href: "/about#journey", label: "걸어온 길" },
      { href: "/about#values", label: "추구하는 가치" },
    ],
  },
  {
    href: "/contact",
    label: "문의하기",
    subs: [
      { href: "/contact#inquiry", label: "견적 문의" },
      { href: CONTACT.tel, label: `전화 상담 ${CONTACT.phone}` },
    ],
  },
];
