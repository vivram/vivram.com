import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";

export default function Home() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <section className="mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          Hey, I&apos;m Vivram
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed mb-6">
          Welcome to my corner of the internet. I write about technology,
          software engineering, and things I find interesting. This is where I
          share my thoughts, projects, and learnings.
        </p>
        <div className="flex gap-4">
          <Link
            href="/blog"
            className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md bg-accent text-accent-foreground hover:opacity-90 transition-opacity"
          >
            Read the blog
          </Link>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-xl font-semibold mb-4">About</h2>
        <div className="space-y-4 text-muted-foreground leading-relaxed">
          <p>
            I&apos;m a software engineer passionate about building things that
            matter. I enjoy working across the stack and exploring new
            technologies.
          </p>
          <p>
            When I&apos;m not coding, you can find me reading, exploring new
            ideas, or working on side projects. I believe in continuous learning
            and sharing knowledge with the community.
          </p>
        </div>
      </section>

      <section>
        <NewsletterForm />
      </section>
    </div>
  );
}
