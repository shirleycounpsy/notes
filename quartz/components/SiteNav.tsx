import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

const SiteNav: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
  return (
    <nav class={classNames(displayClass, "site-nav")} aria-label="網站導覽">
      <a href="https://shirleycounpsy.com/">主頁</a>
      <a href="https://shirleycounpsy.com/about.html">關於我</a>
    </nav>
  )
}

export default (() => SiteNav) satisfies QuartzComponentConstructor
