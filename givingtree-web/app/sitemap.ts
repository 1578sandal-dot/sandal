import type { MetadataRoute } from "next";
import { SITE_PAGES, SITE_URL } from "@/components/sandal";

// 정적 export: 빌드 시 파일로 생성
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_PAGES.map(({ path, priority }) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
