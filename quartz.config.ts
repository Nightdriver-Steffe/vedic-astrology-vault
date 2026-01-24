import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Jyotisha Library",
    pageTitleSuffix: " - Vedic Astrology",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "en-GB",
    baseUrl: "nightdriver-steffe.github.io/vedic-astrology-vault",
    ignorePatterns: ["private", "templates", ".obsidian", "99_ARCHIVE"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Crimson Pro",
        body: "Lora",
        code: "JetBrains Mono",
      },
      colors: {
        lightMode: {
          light: "#fef9f3",
          lightgray: "#ebe3d5",
          gray: "#b8a890",
          darkgray: "#5a4a3a",
          dark: "#2d1f1a",
          secondary: "#8b4513",
          tertiary: "#d4a574",
          highlight: "rgba(212, 165, 116, 0.15)",
          textHighlight: "#ffd70088",
        },
        darkMode: {
          light: "#1a1410",
          lightgray: "#3a2f25",
          gray: "#6b5d4f",
          darkgray: "#d4c4b0",
          dark: "#f0e6d8",
          secondary: "#cd853f",
          tertiary: "#daa520",
          highlight: "rgba(205, 133, 63, 0.15)",
          textHighlight: "#daa52088",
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
      Plugin.Latex({ renderEngine: "katex" }),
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
      // Plugin.CustomOgImages(), // Disabled due to fetch errors
    ],
  },
}

export default config
