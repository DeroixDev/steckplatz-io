import { cn } from "@/lib/utils/cn"

import Search from "../Search"

import Menu from "./Menu"
import { ThemeToggleButton } from "./ThemeToggleButton"

const DesktopNav = ({ className }: { className?: string }) => (
  <div data-nav-bar className={cn("flex w-full justify-between", className)}>
    <Menu className="animate-fade-in" />

    <div className="flex items-center">
      <Search />
      <ThemeToggleButton />
    </div>
  </div>
)

export default DesktopNav
