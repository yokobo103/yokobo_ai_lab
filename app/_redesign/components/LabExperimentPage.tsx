"use client";

import { useMemo, useState } from "react";
import { assets } from "../data/assets";
import { labInterestAreas, labExperiments, matchesInterestArea } from "../data/labExperiments";
import { LabExperimentCard } from "./LabExperimentCard";
import type { CSSProperties } from "react";

const recentExperiments = [...labExperiments]
  .sort((a, b) => (b.addedAt ?? "").localeCompare(a.addedAt ?? ""))
  .slice(0, 3);
const spotlightIds = new Set([
  ...recentExperiments.map((experiment) => experiment.id),
  ...labExperiments.filter((experiment) => experiment.featured).map((experiment) => experiment.id),
]);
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
  const [activeArea, setActiveArea] = useState("all");
  const activeAreaInfo = labInterestAreas.find((area) => area.id === activeArea) ?? labInterestAreas[0];
  const visibleExperiments = useMemo(
    () =>
      labExperiments.filter((experiment) =>
        activeArea === "all" ? !spotlightIds.has(experiment.id) : matchesInterestArea(experiment, activeArea),
      ),
    [activeArea],
  );
  const spotlightExperiments = labExperiments.filter((experiment) => spotlightIds.has(experiment.id));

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

        <section className="lab-showcase" aria-labelledby="lab-showcase-title">
          <div className="lab-section-heading">
            <img src={assets.characters.drYokobo} alt="" aria-hidden="true" />
            <div>
              <p>Dr.よこぼの案内</p>
              <h2 id="lab-showcase-title">新着・注目の展示</h2>
            </div>
          </div>
          <div className="lab-exhibit-grid lab-exhibit-grid--spotlight">
            {spotlightExperiments.map((experiment) => (
              <LabExperimentCard
                key={experiment.id}
                experiment={experiment}
                badge={experiment.featured && !recentExperiments.some((recent) => recent.id === experiment.id) ? "注目" : "新着"}
              />
            ))}
          </div>
        </section>

        <section className="lab-discovery" aria-labelledby="lab-discovery-title">
          <div className="lab-section-heading lab-section-heading--discovery">
            <div>
              <p>どんな体験をしたい？</p>
              <h2 id="lab-discovery-title">興味から展示を探す</h2>
            </div>
          </div>
          <div className="lab-categories" role="group" aria-label="展示エリアを選ぶ">
            {labInterestAreas.map((area) => {
              const count = area.id === "all"
                ? labExperiments.length
                : labExperiments.filter((experiment) => matchesInterestArea(experiment, area.id)).length;
              return (
                <button
                  key={area.id}
                  className={area.id === activeArea ? "is-active" : ""}
                  type="button"
                  aria-pressed={area.id === activeArea}
                  onClick={() => setActiveArea(area.id)}
                >
                  <span>{area.label}</span>
                  <small>{count}</small>
                </button>
              );
            })}
          </div>
          <div className="lab-discovery__heading">
            <h3>{activeAreaInfo.id === "all" ? "展示装置をすべて見る" : activeAreaInfo.label}</h3>
            <p>{activeAreaInfo.description}</p>
          </div>
          {visibleExperiments.length === 0 ? <LabEmptyState /> : null}
          {visibleExperiments.length > 0 ? (
            <div className="lab-exhibit-grid" aria-live="polite">
              {visibleExperiments.map((experiment) => (
                <LabExperimentCard key={experiment.id} experiment={experiment} />
              ))}
            </div>
          ) : null}
        </section>
      </main>
    </div>
  );
}
