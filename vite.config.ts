import fs from "fs"
import path from "path"
import { createServer, defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { PROJECT_POSTER_BUILD_SLUGS } from "./src/data/project-poster-build"
import { imageAvailabilityPlugin } from "./vite-plugin-image-availability"
import { paperAvailabilityPlugin } from "./vite-plugin-paper-availability"

function projectPosterInputs(): Record<string, string> {
  return Object.fromEntries(
    PROJECT_POSTER_BUILD_SLUGS.map((slug) => [
      `project_${slug.replace(/-/g, "_")}`,
      path.resolve(__dirname, "projects", slug, "index.html"),
    ]),
  )
}

/**
 * After the build, render every page to HTML so it paints before the JS runs,
 * and preload the body font. Experience pages then hydrate; the others need no JS.
 */
function prerenderPlugin(): Plugin {
  return {
    name: "prerender-pages",
    apply: "build",
    async closeBundle() {
      const dist = path.resolve(__dirname, "dist")
      const server = await createServer({
        configFile: path.resolve(__dirname, "vite.config.ts"),
        server: { middlewareMode: true, hmr: false },
        appType: "custom",
        logLevel: "error",
      })
      try {
        const { render } = (await server.ssrLoadModule("/src/prerender.tsx")) as {
          render: (kind: string, slug?: string) => string
        }
        const fonts = fs
          .readdirSync(path.join(dist, "assets"))
          .filter((f) => /^(geist)-latin-wght-normal-.*\.woff2$/.test(f))
          .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`)
          .join("\n    ")
        const pages: [string, string, string?][] = [["index.html", "home"]]
        for (const kind of ["experience", "projects"]) {
          const dir = path.join(dist, kind)
          if (!fs.existsSync(dir)) continue
          for (const slug of fs.readdirSync(dir)) {
            pages.push([path.join(kind, slug, "index.html"), kind === "projects" ? "project" : "experience", slug])
          }
        }
        for (const [file, kind, slug] of pages) {
          const target = path.join(dist, file)
          if (!fs.existsSync(target)) continue
          let html = fs
            .readFileSync(target, "utf8")
            .replace('<div id="root"></div>', `<div id="root">${render(kind, slug)}</div>`)
            .replace("</title>", `</title>\n    ${fonts}`)
          // Home and posters have no state and no handlers: they ship as HTML and CSS only.
          // Experience pages keep their script, for the interactive figures.
          if (kind !== "experience") {
            html = html
              .replace(/\s*<script type="module"[^>]*><\/script>/g, "")
              .replace(/\s*<link rel="modulepreload"[^>]*>/g, "")
          }
          fs.writeFileSync(target, html)
        }
      } finally {
        await server.close()
      }
    },
  }
}

export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss(), paperAvailabilityPlugin(), imageAvailabilityPlugin(), prerenderPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        ...projectPosterInputs(),
        experienceGeste: path.resolve(__dirname, "experience/geste/index.html"),
        experienceCirkles: path.resolve(__dirname, "experience/cirkles/index.html"),
        experienceCmCic: path.resolve(__dirname, "experience/cm-cic/index.html"),
        experienceOddoBhf: path.resolve(__dirname, "experience/oddo-bhf/index.html"),
      },
    },
  },
})
