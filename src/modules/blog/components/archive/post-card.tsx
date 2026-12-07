import type { CSSProperties } from "react";
import { img } from "@/lib/utils/asset";
import type { Post } from "../../data/posts";
import { searchText } from "../../lib/filter-posts";

/** A post in the archive: illustration with its tag, title, two lines of summary, date. */
export function PostCard({ post }: { post: Post }) {
  return (
    <article className="post" data-post="" data-topic={post.topic} data-text={searchText(post.title, post.summary)} aria-labelledby={`post-${post.id}`}>
      <div className="post__main">
        <div className="post__media" style={{ "--tx": post.tag.x, "--ty": post.tag.y } as CSSProperties}>
          <img src={img(post.image)} alt="" width={322} height={204} loading="lazy" />
          <span className="post__tag" aria-hidden="true">
            {post.tag.text}
          </span>
        </div>
        <div className="post__body">
          <h3 className="post__title" id={`post-${post.id}`}>
            {post.title}
          </h3>
          <p className="post__text">{post.summary}</p>
        </div>
      </div>
      <div className="post__foot">
        <time dateTime={post.iso}>{post.date}</time>
        <img src={img("icon-arrow-up-right-dark.svg")} alt="" width={20} height={20} />
      </div>
    </article>
  );
}
