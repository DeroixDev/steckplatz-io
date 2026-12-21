import type { HTMLAttributes } from "react"

import { Bars, Compare, Flow, PartsList } from "@/components/Article/blocks"
import Calc from "@/components/Article/Calc"
import Checklist from "@/components/Article/Checklist"
import Decide from "@/components/Article/Decide"
import Diagram from "@/components/Article/Diagram"
import Model3d from "@/components/Article/Model3d"
import {
  Causes,
  Example,
  Facts,
  Faq,
  Matrix,
  Myths,
  Path,
  Rule,
  Scale,
  Tabs,
  Tiers,
  Timeline,
} from "@/components/Article/more"
import Codeblock from "@/components/Codeblock"
import ExpandableCard from "@/components/ExpandableCard"
import GlossaryTooltip from "@/components/Glossary/GlossaryTooltip"
import BuildStepCard from "@/components/Guide/BuildStepCard"
import Figure from "@/components/Guide/Figure"
import IdAnchor from "@/components/IdAnchor"
import MarkdownImage from "@/components/Image/MarkdownImage"
import QuizWidget from "@/components/Quiz/QuizWidget"
import { NurMitStatistik, OhneStatistik } from "@/components/Statistik/Bedingt"
import StatistikSchalter from "@/components/Statistik/Schalter"
import GpuPriceChart from "@/components/Tools/GpuPriceChart"
import * as AlertComponents from "@/components/ui/alert"
import Blockquote from "@/components/ui/blockquote"
import { ButtonLink } from "@/components/ui/buttons/Button"
import { Grid } from "@/components/ui/grid"
import HR, { Divider } from "@/components/ui/hr"
import KBD from "@/components/ui/kbd"
import InlineLink from "@/components/ui/Link"
import { ListItem, OrderedList, UnorderedList } from "@/components/ui/list"
import { mdxTableComponents } from "@/components/ui/mdx-table-components"
import { Tag } from "@/components/ui/tag"

import { cn } from "@/lib/utils/cn"

type HeadingProps = HTMLAttributes<HTMLHeadingElement>

const heading = (Tag: "h2" | "h3" | "h4") => {
  const Heading = ({ id, children, className, ...rest }: HeadingProps) => (
    <Tag
      id={id}
      className={cn("group relative scroll-mt-28", className)}
      data-group
      {...rest}
    >
      <IdAnchor id={id} />
      {children}
    </Tag>
  )
  return Heading
}

const Pre = (props: HTMLAttributes<HTMLDivElement>) => {
  const match = props.className?.match(/(language-\S+)/)
  return <Codeblock codeLanguage={match ? match[0] : "plain-text"} {...props} />
}

/** Alles, was in Artikeln ohne Import zur Verfügung steht */
const MdComponents = {
  a: InlineLink,
  blockquote: Blockquote,
  h2: heading("h2"),
  h3: heading("h3"),
  h4: heading("h4"),
  hr: HR,
  img: MarkdownImage,
  kbd: KBD,
  li: ListItem,
  ol: OrderedList,
  pre: Pre,
  ul: UnorderedList,
  ...mdxTableComponents,
  ...AlertComponents,
  StatistikSchalter,
  NurMitStatistik,
  OhneStatistik,
  Bars,
  BuildStep: BuildStepCard,
  ButtonLink,
  Calc,
  Causes,
  Checklist,
  Compare,
  Decide,
  Diagram,
  Divider,
  Example,
  ExpandableCard,
  Facts,
  Faq,
  Figure,
  Flow,
  GlossaryTooltip,
  GpuPriceChart,
  Grid,
  Matrix,
  Model3d,
  Myths,
  PartsList,
  Path,
  Quiz: QuizWidget,
  Rule,
  Scale,
  Tabs,
  Tag,
  Tiers,
  Timeline,
}

export default MdComponents
