"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import EpisodeCard from "@/components/ui/EpisodeCard";
import FilterBar from "@/components/ui/FilterBar";
import Footer from "@/components/layout/Footer";

const episodes = [
  {
    slug: "brian-scudamore-pilot",
    season: "Season 1",
    duration: "18 min",
    title: "Brian Scudamore: The Pilot",
    description:
      "How a kid who dropped out of school built a junk empire, and what it says about alternative paths.",
  },
  {
    slug: "inside-a-hacker-house",
    season: "Season 1",
    duration: "Coming soon",
    title: "Inside a Hacker House",
    description:
      "What happens when 20 builders live together for three months in San Francisco.",
  },
  {
    slug: "the-microgrant-pipeline",
    season: "Season 1",
    duration: "Coming soon",
    title: "The Microgrant Pipeline",
    description:
      "Emergent Ventures, 1517, and the invisible funding ecosystem for young builders.",
  },
];

const filters = ["All", "Season 1", "Microgrants", "Residencies"];

export default function EpisodesPage() {
  const [active, setActive] = useState("All");

  return (
    <Container>
      <section className="pb-8 pt-12">
        <p className="overline mb-3">Episodes</p>
        <h1 className="mb-4 text-heading-1-mobile md:text-heading-1">
          Stories of builders finding the third door.
        </h1>
        <p className="max-w-prose text-text-secondary">
          Netflix-style library of unconventional paths, designed for
          binge-watching.
        </p>
      </section>

      <section className="mb-8">
        <FilterBar filters={filters} active={active} onChange={setActive} />
      </section>

      <section className="mb-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {episodes.map((ep) => (
            <EpisodeCard
              key={ep.slug}
              href={`/episodes/${ep.slug}`}
              season={ep.season}
              duration={ep.duration}
              title={ep.title}
              description={ep.description}
            />
          ))}
        </div>
      </section>

      <Footer />
    </Container>
  );
}
