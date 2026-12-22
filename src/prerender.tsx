import { renderToString } from "react-dom/server"
import App from "./App"
import ExperienceSinglePage from "@/pages/experience-single"
import ProjectPosterPage from "@/pages/project-poster"

/** Build-time only: the HTML each page ships with, hydrated on the client. */
export function render(kind: "home" | "experience" | "project", slug?: string): string {
  if (kind === "experience" && slug) return renderToString(<ExperienceSinglePage slug={slug} />)
  if (kind === "project" && slug) return renderToString(<ProjectPosterPage slug={slug} />)
  return renderToString(<App />)
}
