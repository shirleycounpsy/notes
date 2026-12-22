import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "明心櫞 · 輔導心理 by Shirley",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "zh-HK",
    baseUrl: "shirleycounpsy.com/notes",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        title: "Kaisei Decol",
        header: "Noto Serif TC",
        body: {
          name: "Iansui",
          weights: [400],
          includeItalic: false,
        },
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#FDFAF8",
          lightgray: "#F2E5E0",
          gray: "#E4D4C8",
          darkgray: "#7A6858",
          dark: "#2D2220",
          secondary: "#C49898",
          tertiary: "#B48888",
          highlight: "rgba(252, 225, 222, 0.28)",
          textHighlight: "rgba(196, 152, 152, 0.25)",
        },
        darkMode: {
          light: "#1C1210",
          lightgray: "#2A1E1A",
          gray: "#3E2E28",
          darkgray: "#C8BEB8",
          dark: "#EDE8E4",
          secondary: "#B88A8A",
          tertiary: "#C89A9A",
          highlight: "rgba(184, 138, 138, 0.14)",
          textHighlight: "rgba(184, 138, 138, 0.2)",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
