import { join } from "path"

import { compileMDX, MDXRemoteProps } from "next-mdx-remote/rsc"
import remarkSlug from "rehype-slug"
import remarkGfm from "remark-gfm"
import remarkHeadingId from "remark-heading-id"

import type { ToCItem, TocNodeType } from "@/lib/types"

import { BASE_PATH } from "@/lib/utils/asset"

import { escapeHeadingIds } from "@/lib/md/escapeHeadingIds"
import rehypeImg from "@/lib/md/rehypeImg"
import remarkInferToc from "@/lib/md/remarkInferToc"
import { remarkPreserveJsx } from "@/lib/md/remarkPreserveJsx"

type Options = NonNullable<MDXRemoteProps["options"]>

/** Markdown mit Komponenten übersetzen und das Inhaltsverzeichnis einsammeln */
export const compile = async (
  source: string,
  slug: string,
  components: MDXRemoteProps["components"]
) => {
  let toc: ToCItem[] = []
  const callback = (node: TocNodeType) => {
    const items = (node.items ?? []) as ToCItem[]
    toc = items.length === 1 && items[0].items ? items[0].items : items
  }

  const mdxOptions = {
    remarkPlugins: [
      remarkGfm,
      remarkHeadingId,
      remarkSlug,
      [remarkInferToc, { callback }],
      remarkPreserveJsx,
    ],
    rehypePlugins: [
      [
        rehypeImg,
        {
          dir: join("public/content", slug),
          srcPath: join(BASE_PATH, "/content", slug),
        },
      ],
    ],
  } satisfies Options["mdxOptions"]

  const { content } = await compileMDX({
    source: escapeHeadingIds(nachMessung(source)),
    components,
    options: { parseFrontmatter: true, blockJS: false, mdxOptions },
  })

  return { content, toc }
}

/**
 * Abschnitte, die nur gelten, wenn die Seite misst. Sie werden schon vor dem
 * Übersetzen entfernt, damit ihr Text auch nicht in den Seitendaten steckt.
 */
const nachMessung = (source: string) => {
  const misst = process.env.NEXT_PUBLIC_STATISTIK === "1"
  const [weg, bleibt] = misst
    ? ["OhneStatistik", "NurMitStatistik"]
    : ["NurMitStatistik", "OhneStatistik"]
  return source
    .replace(new RegExp(`<${weg}>[\\s\\S]*?</${weg}>`, "g"), "")
    .replace(new RegExp(`</?${bleibt}>`, "g"), "")
}
