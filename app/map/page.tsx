"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import MapCard from "@/components/ui/MapCard";
import FilterBar from "@/components/ui/FilterBar";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Footer from "@/components/layout/Footer";

const entries = [
  {
    name: "Emergent Ventures",
    description:
      "Tyler Cowen\u2019s fellowship and grant program at Mercatus Center. Funds ambitious projects from people of all ages.",
    category: "Microgrant",
    geography: "Global",
    externalUrl: "https://www.mercatus.org/emergent-ventures",
  },
  {
    name: "1517 Fund",
    description:
      "Backs young founders and builders who skip or drop out of college. Medici grants for early-stage projects.",
    category: "Microgrant",
    geography: "USA",
    externalUrl: "https://www.1517fund.com",
  },
  {
    name: "The Residency",
    description:
      "IRL residency for builders. Work on your project alongside other ambitious young people for 4\u20138 weeks.",
    category: "Residency",
    geography: "San Francisco",
    externalUrl: "https://theresidency.com",
  },
  {
    name: "Buildspace",
    description:
      "6-week online program that helps you start building. Nights & Weekends format with IRL demo days.",
    category: "Program",
    geography: "Global / SF",
    externalUrl: "https://buildspace.so",
  },
  {
    name: "Fractal Hacker House",
    description:
      "Invite-only coliving for technical builders. Short-term sprints in major cities.",
    category: "Hacker House",
    geography: "Various",
  },
];

const filters = ["All", "Microgrants", "Residencies", "Hacker Houses", "Programs"];

export default function MapPage() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? entries
      : entries.filter((e) => {
          const map: Record<string, string> = {
            Microgrants: "Microgrant",
            Residencies: "Residency",
            "Hacker Houses": "Hacker House",
            Programs: "Program",
          };
          return e.category === map[active];
        });

  return (
    <Container>
      <section className="pb-8 pt-12">
        <p className="overline mb-3">Third Door Map</p>
        <h1 className="mb-4 text-heading-1-mobile md:text-heading-1">
          The hidden directory of programs nobody tells you about.
        </h1>
        <p className="max-w-prose text-text-secondary">
          Microgrants, residencies, hacker houses, and programs for 17–30 year
          olds building outside the default path.
        </p>
      </section>

      <section className="mb-6">
        <FilterBar filters={filters} active={active} onChange={setActive} />
      </section>

      <section className="mb-8">
        <div className="flex flex-col gap-3">
          {filtered.map((e) => (
            <MapCard key={e.name} {...e} />
          ))}
        </div>
      </section>

      <section className="mb-12">
        <Card className="p-6">
          <h3 className="mb-2 text-heading-3">
            Know a program we&rsquo;re missing?
          </h3>
          <p className="mb-4 text-body-sm text-text-secondary">
            Submit it and we&rsquo;ll add it to the map.
          </p>
          <Button variant="secondary">Submit a program</Button>
        </Card>
      </section>

      <Footer />
    </Container>
  );
}
