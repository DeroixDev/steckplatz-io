import { cn } from "@/lib/utils/cn"

import { MAIN_CONTENT_ID } from "@/lib/constants"

type MainArticleProps = React.HTMLAttributes<HTMLElement> & {
  /**
   * Standard ist der Hauptbereich der Seite. Layouts, die selbst ein <main>
   * setzen, nehmen "article", damit es genau einen Hauptbereich gibt.
   */
  as?: "main" | "article"
}

const MainArticle = ({
  className,
  as = "main",
  ...props
}: MainArticleProps) => {
  const Tag = as
  return (
    <Tag
      id={MAIN_CONTENT_ID}
      tabIndex={-1}
      className={cn(
        "scroll-mt-24 wrap-break-word outline-none [&_section]:scroll-mt-24",
        className
      )}
      {...props}
    />
  )
}

export default MainArticle
