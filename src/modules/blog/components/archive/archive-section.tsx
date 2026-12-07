import { SplitHead } from "@/components/sections/split-head";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SplitHeading } from "@/components/ui/split-heading";
import { ARCHIVE_COPY } from "../../data/blog-copy";
import { POSTS } from "../../data/posts";
import { ArchivePagination } from "./archive-pagination";
import { ArchiveSidebar } from "./archive-sidebar";
import { PostCard } from "./post-card";

/** 02 · All posts: search and topics beside a three-column grid of posts, then the page numbers. */
export function ArchiveSection() {
  return (
    <section className="inner-section arch" id="posts" aria-labelledby="archive-title">
      <SplitHead
        light
        lead={
          <>
            <Eyebrow label={ARCHIVE_COPY.eyebrow} bracket="olive" dark />
            <p className="split-head__text">{ARCHIVE_COPY.text}</p>
          </>
        }
      >
        {/* 12 leading spaces in the design (12 × 0.225em) */}
        <SplitHeading id="archive-title" className="split-display arch__title" indent="2.7em">
          Everything we ship,
          <br />
          <span className="split-dim">written down.</span>
        </SplitHeading>
      </SplitHead>
      <div className="arch__body">
        <ArchiveSidebar />
        <div className="arch__results">
          <div className="arch__grid" data-post-grid="">
            {POSTS.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
          <p className="arch__empty" data-archive-empty="" role="status" hidden>
            {ARCHIVE_COPY.empty}
          </p>
        </div>
      </div>
      <ArchivePagination />
    </section>
  );
}
