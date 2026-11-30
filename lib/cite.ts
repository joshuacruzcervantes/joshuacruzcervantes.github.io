/**
 * Citation helpers for blog posts.
 * APA 7 for a web page with an individual author:
 *   Author, A. A. (Year, Month Day). Title of work. Site Name. URL
 */
import { content } from "./content";
import type { Post } from "./posts";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function postUrl(post: Post) {
  return `${content.site.url}/blog/${post.slug}/`;
}

/** Plain-text APA 7 reference (the title is italic in print; plain here so it pastes cleanly). */
export function apaCitation(post: Post) {
  const [y, m, d] = post.date.split("-").map(Number);
  return `Cervantes, J. (${y}, ${MONTHS[m - 1]} ${d}). ${post.title}. ${content.site.name}. ${postUrl(post)}`;
}

/** Short in-text citation, e.g. (Cervantes, 2026). */
export function inTextCitation(post: Post) {
  return `(Cervantes, ${post.date.slice(0, 4)})`;
}

/** Plain-text APA 7 reference for the dataset (CSV) behind a post. */
export function apaDatasetCitation(post: Post) {
  if (!post.dataset) return "";
  const y = post.dataset.collected.slice(0, 4);
  return `Cervantes, J. (${y}). ${post.dataset.name} [Data set]. ${content.site.name}. ${content.site.url}${post.dataset.csv}`;
}
