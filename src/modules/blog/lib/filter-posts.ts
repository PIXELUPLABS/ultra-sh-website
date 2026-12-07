/** Text a post is searched by: its title and summary, lower case. */
export function searchText(title: string, summary: string): string {
  return `${title} ${summary}`.toLowerCase();
}

/** Whether a post shows for this topic ("all" for every topic) and search (every word must appear). */
export function matches(post: { topic: string; text: string }, topic: string, query: string): boolean {
  if (topic !== "all" && post.topic !== topic) return false;
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return words.every((w) => post.text.includes(w));
}
