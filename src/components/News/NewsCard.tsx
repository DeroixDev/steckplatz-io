import type { NewsItem } from "@/lib/types"

import Illustration from "@/components/Illustration"
import {
  Card,
  CardBanner,
  CardContent,
  CardHeader,
  CardParagraph,
  CardTitle,
} from "@/components/ui/card"
import { Tag, TagsInlineText } from "@/components/ui/tag"

import { formatDate } from "@/lib/utils/date"

/** Karte für eine Meldung, auf der News-Seite und der Startseite */
const NewsCard = ({ item }: { item: NewsItem }) => (
  <Card href={item.href} variant="ghost" size="md">
    <CardHeader>
      <CardBanner
        background="primary"
        zoom
        className="relative aspect-video h-auto"
      >
        <Illustration
          scene={item.scene}
          className="absolute inset-0 object-contain! p-6"
        />
      </CardBanner>
    </CardHeader>
    <CardContent>
      <CardTitle>{item.title}</CardTitle>
      <CardParagraph size="sm" className="line-clamp-3">
        {item.description}
      </CardParagraph>
      <div className="flex flex-wrap gap-2">
        {item.tags.map((tag) => (
          <Tag key={tag} variant="subtle" status="tag">
            {tag}
          </Tag>
        ))}
      </div>
      <TagsInlineText
        variant="light"
        list={[
          formatDate(item.published, { month: "short" }),
          `${item.timeToRead} Min. Lesezeit`,
          item.auto ? "automatisch erstellt" : undefined,
        ]}
      />
    </CardContent>
  </Card>
)

export default NewsCard
