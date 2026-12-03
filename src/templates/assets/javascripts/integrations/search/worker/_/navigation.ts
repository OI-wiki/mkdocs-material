import type { SearchSetupMessage } from "../message"

/** Collect internal article titles from the site's rendered navigation. */
export function readNavigationTitles(
  document: Document, base: URL
): SearchSetupMessage["data"]["titles"] {
  const titles = new Map<string, string>()
  const links = document.querySelectorAll<HTMLAnchorElement>(
    ".md-nav--primary a.md-nav__link[href]"
  )
  for (const link of Array.from(links)) {
    if (link.protocol !== base.protocol || link.origin !== base.origin ||
        !link.pathname.startsWith(base.pathname) || link.hash || link.search)
      continue

    const title = link.textContent?.trim().replace(/\s+/g, " ")
    if (title)
      titles.set(link.pathname.slice(base.pathname.length), title)
  }

  return Array.from(titles, ([location, title]) => ({ location, title }))
}
