"use client";

import { useMemo, useState } from "react";
import { assets } from "../data/assets";
import { labExperiments } from "../data/labExperiments";
import { LabExperimentCard } from "./LabExperimentCard";
import type { CSSProperties } from "react";

const exhibitShelves = [
  {
    id: "learn",
    title: "学ぶ装置",
    description: "科学のしくみを、触って試して学ぼう。",
    experimentIds: ["DEST-020", "DEST-017", "DEST-019", "DEST-018", "DEST-016", "DEST-015", "DEST-013"],
    size: "learning" as const,
  },
  {
    id: "play",
    title: "遊ぶ装置",
    description: "操作して、試して、ゴールを目指そう。",
    experimentIds: ["DEST-014", "DEST-010", "DEST-008", "DEST-009", "DEST-004", "DEST-002", "DEST-001", "DEST-006"],
    size: "compact" as const,
  },
  {
    id: "explore",
    title: "眺める・試す装置",
    description: "世界を歩いたり、ラボの道具を試したり。",
    experimentIds: ["DEST-011", "DEST-012", "DEST-005", "DEST-003", "DEST-007"],
    size: "compact" as const,
  },
] as const;

const experimentsById = new Map(labExperiments.map((experiment) => [experiment.id, experiment]));
const deviceCount = labExperiments.length;
const particles = Array.from({ length: 18 }, (_, index) => index);

type ParticleStyle = CSSProperties & {
  "--particle-index": number;
  "--particle-left": string;
};

function LabEmptyState() {
  return (
    <div className="log-state lab-empty-state" aria-live="polite">
      <img src={assets.characters.nyabit} alt="" aria-hidden="true" />
      <p>この展示エリアの装置は、まだ準備中みたい。</p>
    </div>
  );
}

export function LabExperimentPage() {
  const shelfExperiments = useMemo(
    () => exhibitShelves.map((shelf) => ({
      ...shelf,
      experiments: shelf.experimentIds.flatMap((id) => {
        const experiment = experimentsById.get(id);
        return experiment ? [experiment] : [];
      }),
    })),
    [],
  );

  return (
    <div className="lab-page">
      <div className="lab-page__particles" aria-hidden="true">
        {particles.map((particle) => (
          <span
            key={particle}
            style={
              {
                "--particle-index": particle,
                "--particle-left": `${(particle * 17 + 8) % 96}%`,
              } as ParticleStyle
            }
          />
        ))}
      </div>

      <main className="lab-page__main">
        <section className="lab-hero" aria-labelledby="lab-title">
          <div className="lab-hero__media" aria-hidden="true">
            <img className="lab-hero__bg" src="/assets/hero/lab-room-bg-new.webp" alt="" />
            <div className="lab-holo-unit">
              <span className="lab-holo-unit__beam" />
              <img className="lab-holo-unit__cylinder" src="/assets/hero/holo-cylinder.webp" alt="" />
              <span className="lab-holo-unit__scan" />
              <span className="lab-holo-unit__particles" />
              <span className="lab-holo-unit__nyabit">
                <img className="lab-holo-unit__nyabit-img" src="/assets/hero/holo-nyabit-clean.webp" alt="" />
              </span>
              <span className="lab-holo-unit__aura" />
            </div>
            <span className="lab-hero__shade" />
          </div>
          <div className="lab-hero__layout">
            <div className="lab-hero__copy">
              <div className="lab-hero__breadcrumb">ラボ 〉 実験室</div>
              <div className="lab-hero__welcome">
                <img src={assets.characters.drYokobo} alt="" aria-hidden="true" />
                <p>Dr.よこぼとニャビットが待ってるよ</p>
              </div>
              <h1 id="lab-title">実験室</h1>
              <p className="lab-hero__lead">気になる展示を見つけて、実験装置を起動しよう。</p>
              <span className="lab-hero__count">展示装置 {deviceCount} 台</span>
            </div>
          </div>
        </section>

        {shelfExperiments.map((shelf) => (
          <section
            key={shelf.id}
            className={`lab-exhibit-shelf lab-exhibit-shelf--${shelf.size}`}
            aria-labelledby={`lab-shelf-${shelf.id}`}
          >
            <div className="lab-section-heading lab-exhibit-shelf__heading">
              <div>
                <h2 id={`lab-shelf-${shelf.id}`}>{shelf.title}</h2>
                <p>{shelf.description}</p>
              </div>
            </div>
            {shelf.experiments.length > 0 ? (
              <div className={`lab-exhibit-grid lab-exhibit-grid--${shelf.size}`}>
                {shelf.experiments.map((experiment) => (
                  <LabExperimentCard key={experiment.id} experiment={experiment} size={shelf.size} />
                ))}
              </div>
            ) : <LabEmptyState />}
          </section>
        ))}
      </main>
    </div>
  );
}
