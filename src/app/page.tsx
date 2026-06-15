import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/config";

export default function Home() {
  const posts = getAllPosts().slice(0, 5);

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">{siteConfig.name}</h1>
      <p className="mt-3 max-w-xl text-zinc-600 dark:text-zinc-400">
        {siteConfig.description}
      </p>

      <h2 className="mt-12 text-lg font-semibold tracking-tight">Recent posts</h2>
      <ul className="mt-6 space-y-8">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="group block">
              <h3 className="text-lg font-medium group-hover:underline">
                {post.title}
              </h3>
              <p className="mt-1 text-sm text-zinc-500">
                {new Date(post.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}{" "}
                &middot; {post.readingTime}
              </p>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                {post.description}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href="/blog"
        className="mt-10 inline-block text-sm font-medium underline-offset-4 hover:underline"
      >
        View all posts &rarr;
      </Link>
    </div>
  );
}
