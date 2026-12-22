import { StrictMode, type ReactNode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"

/** Hydrate the pre-rendered HTML when it is there, render from scratch otherwise (dev server). */
export function mount(node: ReactNode) {
  const root = document.getElementById("root")!
  const tree = <StrictMode>{node}</StrictMode>
  if (root.hasChildNodes()) hydrateRoot(root, tree)
  else createRoot(root).render(tree)
}
