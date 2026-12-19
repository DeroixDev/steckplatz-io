import type { SceneName } from "@/components/Illustration"

/** Themen der News. `label` ist zugleich der Tag im Frontmatter. */
export const NEWS_TOPICS: { slug: string; label: string; scene: SceneName }[] =
  [
    { slug: "preise", label: "Preise", scene: "preise" },
    { slug: "prognose", label: "Prognose", scene: "chart" },
    { slug: "grafikkarten", label: "Grafikkarten", scene: "gpu" },
    { slug: "prozessoren", label: "Prozessoren", scene: "cpu" },
    { slug: "arbeitsspeicher", label: "Arbeitsspeicher", scene: "ram" },
    { slug: "speicher", label: "SSD und HDD", scene: "ssd" },
    { slug: "mainboards", label: "Mainboards", scene: "mainboard" },
    { slug: "software", label: "Treiber und Software", scene: "bios" },
  ]
