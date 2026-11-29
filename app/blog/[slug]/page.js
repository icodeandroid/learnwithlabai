import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import PostBody from "@/components/PostBody";
import { POSTS, getPost } from "@/lib/posts";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Not found | EpochCloudAI" };

  return {
    title: `${post.title} | EpochCloudAI`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

function initials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="pt-24 sm:pt-28">
        <article className="section">
          <span
            className="mesh-blob animate-blob"
            style={{
              width: 380,
              height: 380,
              top: 40,
              left: -160,
              background: "radial-gradient(circle,#C6A664,#C6A66400 70%)",
            }}
          />

          <div className="container-x relative">
            <div className="mx-auto max-w-[720px]">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-[12.5px] font-bold text-muted transition-colors hover:text-goldlt"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-[14px] w-[14px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                >
                  <path d="M19 12H6M11 18l-6-6 6-6" />
                </svg>
                All Insights
              </Link>

              <span className="label-eyebrow mt-6 block">{post.category}</span>
              <h1 className="font-display text-[2.1rem] font-medium leading-[1.12] tracking-tight text-ink sm:text-[3.1rem]">
                {post.title}
              </h1>

              <div className="mt-7 flex items-center gap-3 border-y border-gold/15 py-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-goldlt to-lilac text-[14px] font-extrabold text-[#231527]">
                  {initials(post.author)}
                </div>
                <div>
                  <div className="text-[13.5px] font-bold text-ink">{post.author}</div>
                  <div className="text-[12px] font-semibold text-muted">
                    {post.dateLabel} · {post.readingTime}
                  </div>
                </div>
              </div>

              <PostBody body={post.body} />

              {post.sources?.length > 0 && (
                <section className="mt-12 rounded-2xl border border-gold/15 bg-deep/60 px-6 py-6">
                  <h2 className="text-[11px] font-extrabold uppercase tracking-[0.24em] text-gold">
                    Sources
                  </h2>
                  <ol className="mt-3.5 list-decimal space-y-2 pl-5 text-[13.5px] leading-relaxed text-muted">
                    {post.sources.map((s) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border-b border-lilac/35 text-lilaclt transition-colors hover:border-lilac hover:text-ink"
                        >
                          {s.label}
                        </a>{" "}
                        {s.note}
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              <div className="mt-12 rounded-3xl border border-gold/25 bg-gradient-to-br from-gold/[.14] to-lilac/[.12] px-7 py-9 text-center">
                <h2 className="font-display text-[1.5rem] font-medium leading-snug text-ink">
                  Learn it properly, one to one
                </h2>
                <p className="mx-auto mt-3 max-w-[46ch] text-[14.5px] leading-relaxed text-muted">
                  You are given real work, you build it yourself, and you finish with something
                  running on a server you deployed. Not a certificate.
                </p>
                <Link href="/#tracks" className="btn-primary mt-6">
                  See the Skill Mastery Tracks
                </Link>
              </div>
            </div>
          </div>
        </article>
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
