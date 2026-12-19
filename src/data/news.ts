import type { SceneName } from "@/components/Illustration"

/** Themen der News. `label` ist zugleich der Tag im Frontmatter. */
export const NEWS_TOPICS: { slug: string; label: string; scene: SceneName }[] =
  [
    { slug: "preise", label: "Preise", scene: "news-preise" },
    { slug: "prognose", label: "Prognose", scene: "news-prognose" },
    { slug: "grafikkarten", label: "Grafikkarten", scene: "news-grafikkarten" },
    { slug: "prozessoren", label: "Prozessoren", scene: "news-prozessoren" },
    {
      slug: "arbeitsspeicher",
      label: "Arbeitsspeicher",
      scene: "news-arbeitsspeicher",
    },
    { slug: "speicher", label: "SSD und HDD", scene: "news-speicher" },
    { slug: "mainboards", label: "Mainboards", scene: "news-mainboards" },
    { slug: "software", label: "Treiber und Software", scene: "news-software" },
  ]
