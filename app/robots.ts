import type { MetadataRoute } from "next"

import { getFullUrl } from "@/lib/utils/url"

export const dynamic = "force-static"

const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: "*", allow: "/" },
  sitemap: getFullUrl("/sitemap.xml"),
})

export default robots
