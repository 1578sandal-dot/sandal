"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTACT } from "@/components/sandal";
import { navLinks } from "@/components/siteNav";


// 세부메뉴 한 줄 높이(px). 펼침 배경 높이를 가장 긴 목록에 맞춤
const SUB_ROW = 36;
const PANEL_HEIGHT = Math.max(...navLinks.map((l) => l.subs.length)) * SUB_ROW + 40;

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  // 세부메뉴가 펼쳐진 채 스크롤하면 접어서 대메뉴만 남김. 메뉴에 마우스를 다시 올리면 펼침
  const [subsClosed, setSubsClosed] = useState(false);

  useEffect(() => {
    const onScroll = () => setSubsClosed(true);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-line">
      <div className="max-w-7xl mx-auto px-4 md:px-10 h-24 md:h-28 flex items-center justify-between">
        {/* 로고: BI 최소 가로 96px */}
        <Link href="/" className="shrink-0" aria-label="샌달조식 홈">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/sandal-logo-green.svg" alt="샌달조식" width={96} height={83} />
        </Link>

        {/* Desktop Nav: 마우스를 올리면 모든 세부메뉴가 각 메뉴 아래에 펼쳐짐 */}
        <nav className="hidden md:flex flex-1 items-center self-stretch">
          <div
            data-closed={subsClosed || undefined}
            className="group/menu flex-1 flex justify-evenly self-stretch ml-8 mr-6 lg:ml-16 lg:mr-8"
          >
            {navLinks.map(({ href, label, subs }) => (
              <div key={href} className="relative flex items-center" onMouseEnter={() => setSubsClosed(false)} onFocus={() => setSubsClosed(false)}>
                <Link
                  href={href}
                  className={`text-[16px] lg:text-[18px] font-semibold transition-colors ${
                    pathname === href ? "text-forest-deep" : "text-black hover:text-forest-deep"
                  }`}
                >
                  {label}
                </Link>
                <ul className="absolute z-10 top-full left-1/2 -translate-x-1/2 pt-5 w-max text-center hidden group-hover/menu:block group-has-[:focus-visible]/menu:block group-data-[closed]/menu:!hidden">
                  {subs.map((s) => (
                    <li key={s.href}>
                      <Link
                        href={s.href}
                        className="block leading-9 px-2 text-[15px] text-ink-body hover:text-forest-deep hover:underline underline-offset-4"
                        style={{ height: SUB_ROW }}
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {/* 펼침 배경 */}
            <div
              aria-hidden
              className="absolute left-0 right-0 top-full bg-surface border-b border-line shadow-[var(--shadow-card)] hidden group-hover/menu:block group-has-[:focus-visible]/menu:block group-data-[closed]/menu:!hidden"
              style={{ height: PANEL_HEIGHT }}
            />
          </div>
          <a
            href={CONTACT.tel}
            className="shrink-0 h-11 lg:h-12 px-5 inline-flex items-center rounded-[var(--radius-md)] border-2 border-forest text-forest-deep font-bold text-[15px] lg:text-[17px] hover:bg-mint transition-colors"
          >
            상담 {CONTACT.phone}
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="메뉴 열기"
        >
          <span className={`w-6 h-0.5 bg-ink transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-6 h-0.5 bg-ink transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-6 h-0.5 bg-ink transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-line px-4 py-4 flex flex-col gap-4 max-h-[calc(100vh-6rem)] overflow-y-auto">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className={`text-[16px] py-1 ${pathname === href ? "text-forest-deep font-bold" : "text-black"}`}
            >
              {label}
            </Link>
          ))}
          <a href={CONTACT.tel} className="text-forest-deep font-bold text-[16px] py-1">상담 전화 {CONTACT.phone}</a>
        </div>
      )}
    </header>
  );
}
