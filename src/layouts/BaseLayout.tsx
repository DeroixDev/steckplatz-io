import type { ChildOnlyProp } from "@/lib/types"

import Footer from "@/components/Footer"
import Nav from "@/components/Nav"
import SkipLink from "@/components/SkipLink"
import Statistik from "@/components/Statistik"

export const BaseLayout = ({ children }: ChildOnlyProp) => (
  <>
    <SkipLink />
    <Statistik />
    <div className="mx-auto max-w-screen-2xl">
      <Nav />
      {children}
      <Footer />
    </div>
  </>
)
