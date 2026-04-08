import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Kaz's Vault",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: {
      provider: "plausible",
    },
    locale: "en-US",
    baseUrl: "quartz.jzhao.xyz",
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Schibsted Grotesk",
        body: "Source Sans Pro",
        code: "IBM Plex Mono",
      },
      colors: {
        lightMode: {
          light: "#fff8f0", 
          // ^ background
          lightgray: "#669bbc",
          // ^^ bar accents
          gray: "#669bbc",
          // ^^ search bar text
          darkgray: "#92140c",
          // ^^ text and icons
          dark: "#1e1e24",
          // ^^ Titles
          secondary: "#111d4a",
          // ^^ links and highlights
          tertiary: "#c1121f",
          // ^^ secondary accents
          highlight: "rgba(143, 159, 169, 0.15)",
          // ^ code block background and other highlights
          textHighlight: "#fff23688",
          // ^ yellow text highlight, used in search results and when highlighting text with the cursor
        },
        darkMode: {
         light: "#280213", 
          // ^ background
          lightgray: "#790a44",
          // ^^ bar accents
          gray: "#790a44",
          // ^^ search bar text
          darkgray: "#f9ce75",
          // ^^ text and icons
          dark: "#f9ce75",
          // ^^ Titles
          secondary: "#c9cba3",
          // ^^ links and highlights
          tertiary: "#84a59d",
          // ^^ secondary accents
          highlight: "rgba(143, 159, 169, 0.15)",
          // ^ code block background and other highlights
          textHighlight: "#fff23688",
          // ^ yellow text highlight, used in search results and when highlighting text with the cursor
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
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
