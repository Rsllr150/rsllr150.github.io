import "./index.css"
import ProjectPosterPage from "@/pages/project-poster"
import { mount } from "./mount"

const slug = document.documentElement.getAttribute("data-project-slug")?.trim()
if (!slug) {
  throw new Error("Missing data-project-slug on <html> for this poster page.")
}

mount(<ProjectPosterPage slug={slug} />)
