import Link from "next/link";
import ScrollProgress from "@/components/ScrollProgress";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import Reveal from "@/components/Reveal";
import { getPosts } from "@/lib/posts";

export const metadata = {
  title: "Insights | EpochCloudAI",
  description:
    "Plain answers about AI and automation, for people tired of the hype. Every number sourced and dated.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Insights | EpochCloudAI",
    description:
      "Plain answers about AI and automation, for people tired of the hype. Every number sourced and dated.",
    type: "website",
    url: "/blog",
  },
};

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[15px] w-[15px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
    >
      <path d="M5 12h13M13 6l6 6-6 6" />
    </svg>
  );
}

export default function BlogIndexPage() {
  const posts = getPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="pt-24 sm:pt-28">
        <section className="section">
          <span
            className="mesh-blob animate-blob"
            style={{
              width: 420,
              height: 420,
              top: 60,
              right: -170,
              background: "radial-gradient(circle,#B98CD8,#B98CD800 70%)",
            }}
          />

          <div className="container-x relative">
            <Reveal>
              <span className="label-eyebrow">Insights</span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="h-section max-w-3xl">
                Plain answers about AI,{" "}
                <span className="grad-text italic">for people tired of the hype.</span>
              </h1>
            </Reveal>
            <Reveal delay={140}>
              <div className="rule" />
            </Reveal>
            <Reveal delay={180}>
              <p className="mt-6 max-w-[62ch] text-[16px] leading-relaxed text-muted">
                No jargon, no doom, no sales pitch dressed up as analysis. Every number here is
                sourced and dated, and anything I could not verify, I say so.
              </p>
            </Reveal>

            {featured && (
              <Reveal delay={240} className="mt-14">
                <article className="card group sm:p-9">
                  <span className="pill">Latest</span>
                  <h2 className="mt-4 max-w-[22ch] font-display text-[1.65rem] font-medium leading-tight text-ink sm:text-[2.15rem]">
                    <Link href={`/blog/${featured.slug}`} className="hover:text-goldlt">
                      {featured.title}
                    </Link>
                  </h2>
                  <p className="mt-3 max-w-[60ch] text-[14.5px] leading-relaxed text-muted">
                    {featured.excerpt}
                  </p>
                  <div className="mt-[18px] flex flex-wrap items-center gap-2.5 text-[12px] font-semibold text-muted">
                    <span>{featured.dateLabel}</span>
                    <span className="h-1 w-1 rounded-full bg-muted/60" />
                    <span>{featured.readingTime}</span>
                    <span className="h-1 w-1 rounded-full bg-muted/60" />
                    <span>{featured.category}</span>
                  </div>
                  <Link
                    href={`/blog/${featured.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-[13.5px] font-bold text-goldlt transition-colors hover:text-ink"
                  >
                    Read the post <Arrow />
                  </Link>
                </article>
              </Reveal>
            )}

            {rest.length > 0 && (
              <div className="mt-6 grid gap-5 md:grid-cols-3">
                {rest.map((p, idx) => (
                  <Reveal key={p.slug} delay={idx * 60}>
                    <article className="card flex h-full flex-col">
                      <span className="pill">{p.category}</span>
                      <h3 className="mt-4 font-display text-[1.3rem] font-medium leading-snug text-ink">
                        <Link href={`/blog/${p.slug}`} className="hover:text-goldlt">
                          {p.title}
                        </Link>
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{p.excerpt}</p>
                      <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-[18px] text-[12px] font-semibold text-muted">
                        <span>{p.dateLabel}</span>
                        <span className="h-1 w-1 rounded-full bg-muted/60" />
                        <span>{p.readingTime}</span>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}

            <Reveal delay={120}>
              <div className="mt-16 rounded-3xl border border-gold/25 bg-gradient-to-br from-gold/[.14] to-lilac/[.12] px-7 py-9 text-center">
                <h2 className="font-display text-[1.5rem] font-medium leading-snug text-ink">
                  Reading about it is not the same as building it
                </h2>
                <p className="mx-auto mt-3 max-w-[46ch] text-[14.5px] leading-relaxed text-muted">
                  One to one, on weekends. You are given real work, you build it, and I tell you
                  where it is wrong.
                </p>
                <Link href="/#tracks" className="btn-primary mt-6">
                  See the Skill Mastery Tracks
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
