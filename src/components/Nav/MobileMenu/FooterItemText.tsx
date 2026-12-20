import { ChildOnlyProp } from "@/lib/types"

const FooterItemText = (props: ChildOnlyProp) => (
  <p
    className="mt-1 text-center text-sm leading-base font-bold opacity-80 hover:opacity-100"
    {...props}
  />
)

export default FooterItemText
