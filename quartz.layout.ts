import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"
import { FileTrieNode } from "./quartz/util/fileTrie"

// Serialized into the client bundle via sortFn.toString(), so this must stay
// self-contained: no outer closures, imports, or TypeScript-only syntax.
const explorerSortFn = (a: FileTrieNode, b: FileTrieNode) => {
  if ((!a.isFolder && !b.isFolder) || (a.isFolder && b.isFolder)) {
    if (!a.isFolder && !b.isFolder) {
      const rawDateA = a.data && a.data.date
      const rawDateB = b.data && b.data.date
      const timeA = rawDateA ? new Date(rawDateA).getTime() : NaN
      const timeB = rawDateB ? new Date(rawDateB).getTime() : NaN
      const aHasDate = !Number.isNaN(timeA)
      const bHasDate = !Number.isNaN(timeB)

      if (aHasDate && bHasDate && timeA !== timeB) {
        return timeB - timeA
      }
      if (aHasDate && !bHasDate) {
        return -1
      }
      if (!aHasDate && bHasDate) {
        return 1
      }
    }

    return a.displayName.localeCompare(b.displayName, "zh-Hant", {
      numeric: true,
      sensitivity: "base",
    })
  }

  return a.isFolder ? -1 : 1
}

// components shared across all pages
export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: {
      主頁: "https://shirleycounpsy.com/",
      關於我: "https://shirleycounpsy.com/about.html",
      Instagram: "https://www.instagram.com/shirley.counsellingpsy",
    },
  }),
}

// components for pages that display a single page (e.g. a single note)
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs({ rootName: "主頁", rootPath: "https://shirleycounpsy.com/" }),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ArticleTitle(),
    Component.ContentMeta(),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.SiteNav(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    Component.Explorer({
      title: "目錄",
      sortFn: explorerSortFn,
    }),
  ],
  right: [
    // Component.Graph(),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// components for pages that display lists of pages  (e.g. tags or folders)
export const defaultListPageLayout: PageLayout = {
  beforeBody: [Component.Breadcrumbs({ rootName: "主頁", rootPath: "https://shirleycounpsy.com/" }), Component.ArticleTitle(), Component.ContentMeta()],
  left: [
    Component.PageTitle(),
    Component.SiteNav(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    Component.Explorer({
      title: "目錄",
      sortFn: explorerSortFn,
    }),
  ],
  right: [],
}
