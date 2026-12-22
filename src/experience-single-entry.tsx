import "./index.css"
import ExperienceSinglePage from "@/pages/experience-single"
import { mount } from "./mount"

const slug = document.documentElement.getAttribute("data-experience-slug")?.trim()
if (!slug) {
  throw new Error("Missing data-experience-slug on <html> for this experience page.")
}

mount(<ExperienceSinglePage slug={slug} />)
