import fs from "fs"
import path from "path"

import sizeOf from "image-size"
import { visit } from "unist-util-visit"

type Options = { dir: string; srcPath: string }
type ImageNode = {
  type: "element"
  tagName: string
  properties: Record<string, string | number | undefined>
}

/** Löst `./bild.png` relativ zum Artikel auf und ergänzt die Bildmaße */
const rehypeImg =
  ({ dir, srcPath }: Options) =>
  (tree) => {
    visit(tree, "element", (node: ImageNode) => {
      const src = String(node.properties.src ?? "")
      if (node.tagName !== "img" || !src || /^(https?:)?\/\//.test(src)) return
      const isLocal = !src.startsWith("/")
      const file = isLocal ? path.join(dir, src) : path.join("public", src)
      const { width, height } = sizeOf(fs.readFileSync(file))
      if (!width || !height) throw new Error(`Bildmaße nicht lesbar: ${file}`)
      node.properties.src = isLocal ? path.posix.join(srcPath, src) : src
      node.properties.width = width
      node.properties.height = height
      node.properties.aspectRatio = width / height
    })
  }

export default rehypeImg
