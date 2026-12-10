import type { MetadataRoute } from "next";
import { SITE_URL } from "@/components/sandal";

// 정적 export: 빌드 시 파일로 생성
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
