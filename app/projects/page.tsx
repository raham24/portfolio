import Link from "next/link";
import React from "react";
import { allProjects } from "contentlayer/generated";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { Article } from "./article";

export default async function ProjectsPage() {

  const featured = allProjects.find(
    (project) => project.slug === "uncertainty-aware-defect-detection",
  )!;
  const top2 = allProjects.find((project) => project.slug === "thesis")!;
  const top3 = allProjects.find((project) => project.slug === "pallas-gpu")!;
  const top4 = allProjects.find((project) => project.slug === "f1-classification")!;
  const top5 = allProjects.find((project) => project.slug === "phishnet")!;
  const top6 = allProjects.find((project) => project.slug === "airsecure")!;
  const top7 = allProjects.find((project) => project.slug === "lunarlander-rl")!;
  const highlightSlugs = new Set([
    featured.slug,
    top2.slug,
    top3.slug,
    top4.slug,
    top5.slug,
    top6.slug,
    top7.slug,
  ]);
  const secondaryHighlights = [top4, top5, top6, top7];
  const sorted = allProjects
    .filter((p) => p.published)
    .filter((project) => !highlightSlugs.has(project.slug))
    .sort(
      (a, b) =>
        new Date(b.date ?? Number.POSITIVE_INFINITY).getTime() -
        new Date(a.date ?? Number.POSITIVE_INFINITY).getTime(),
    );

  return (
    <div className="relative pb-16">
      <Navigation />
      <div className="px-6 pt-20 mx-auto space-y-8 max-w-7xl lg:px-8 md:space-y-16 md:pt-24 lg:pt-32">
        <div className="text-center space-y-4 animate-fade-in-fast" style={{ animationDelay: "0s", animationFillMode: "both" }}>
          <h2 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl font-display">
            Projects
          </h2>
          <div className="w-24 h-px mx-auto bg-gradient-to-r from-zinc-500/0 via-zinc-500 to-zinc-500/0" />
          <p className="text-zinc-400">
            Some of my side quests.
          </p>
        </div>

        <div className="animate-fade-in-fast" style={{ animationDelay: "0.15s", animationFillMode: "both" }}>
          <div className="w-full h-px bg-zinc-800" />
        </div>

        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 mx-auto lg:grid-cols-2 animate-fade-in-fast" style={{ animationDelay: "0.3s", animationFillMode: "both" }}>
            <Card>
              <Link href={`/projects/${featured.slug}`}>
                <article className="relative w-full h-full p-4 md:p-8">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs text-zinc-100">
                      {featured.date ? (
                        <time dateTime={new Date(featured.date).toISOString()}>
                          {Intl.DateTimeFormat(undefined, {
                            dateStyle: "medium",
                          }).format(new Date(featured.date))}
                        </time>
                      ) : (
                        <span>SOON</span>
                      )}
                    </div>
                  </div>

                  <h2
                    id="featured-post"
                    className="mt-4 text-3xl font-bold text-zinc-100 group-hover:text-white sm:text-4xl font-display"
                  >
                    {featured.title}
                  </h2>
                  <p className="mt-4 leading-8 duration-150 text-zinc-400 group-hover:text-zinc-300">
                    {featured.description}
                  </p>
                  <div className="absolute bottom-4 md:bottom-8">
                    <p className="hidden text-zinc-200 hover:text-zinc-50 lg:block">
                      Read more <span aria-hidden="true">&rarr;</span>
                    </p>
                  </div>
                </article>
              </Link>
            </Card>

            <div className="flex flex-col w-full gap-4 mx-auto border-t border-gray-900/10 lg:mx-0 lg:border-t-0 ">
              {[top2, top3].map((project) => (
                <Card key={project.slug}>
                  <Article project={project} />
                </Card>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 mx-auto lg:mx-0 md:grid-cols-2 animate-fade-in-fast" style={{ animationDelay: "0.45s", animationFillMode: "both" }}>
            {secondaryHighlights.map((project) => (
              <Card key={project.slug}>
                <Article project={project} />
              </Card>
            ))}
          </div>
        </div>

        <div className="animate-fade-in-fast" style={{ animationDelay: "0.6s", animationFillMode: "both" }}>
          <div className="hidden w-full h-px md:block bg-zinc-800" />
        </div>

        <div className="grid grid-cols-1 gap-4 mx-auto lg:mx-0 md:grid-cols-3 animate-fade-in-fast" style={{ animationDelay: "0.8s", animationFillMode: "both" }}>
          <div className="grid grid-cols-1 gap-4">
            {sorted
              .filter((_, i) => i % 3 === 0)
              .map((project) => (
                <Card key={project.slug}>
                  <Article project={project} />
                </Card>
              ))}
          </div>
          <div className="grid grid-cols-1 gap-4">
            {sorted
              .filter((_, i) => i % 3 === 1)
              .map((project) => (
                <Card key={project.slug}>
                  <Article project={project} />
                </Card>
              ))}
          </div>
          <div className="grid grid-cols-1 gap-4">
            {sorted
              .filter((_, i) => i % 3 === 2)
              .map((project) => (
                <Card key={project.slug}>
                  <Article project={project} />
                </Card>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
