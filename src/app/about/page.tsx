import type { Metadata } from "next";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.author}`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">About</h1>
      <div className="prose prose-zinc mt-8 max-w-none dark:prose-invert">
        <p>
          Hi, I&rsquo;m {siteConfig.author} &mdash; a software engineer writing
          about the things I build, break, and learn along the way.
        </p>
        <p>
          I am currently focused on improving my system design,backend development and 
          AI engineering skills while exploring opportunities in software development.
        </p>

        <p>
          When I'm not coding, you will find me learning new technologies reading technical books,
          contributing to personal projects, or preparing for next challenge.
        </p>
        
      </div>
    </div>
  );
}
