import type { LabExperiment } from "../data/labExperiments";
import { getExperimentLogHref, getRelatedLogSlugs } from "../data/experimentRelations";
import { getInterestAreas, labInterestAreas } from "../data/labExperiments";

type LabExperimentCardProps = {
  experiment: LabExperiment;
  badge?: "新着" | "注目";
};

export function LabExperimentCard({ experiment, badge }: LabExperimentCardProps) {
  const logCount = getRelatedLogSlugs(experiment.id).length;
  const areas = getInterestAreas(experiment)
    .flatMap((id) => {
      const area = labInterestAreas.find((item) => item.id === id);
      return area ? [area.label] : [];
    })
    .slice(0, 2);

  return (
    <article className="lab-exhibit-card">
      <div className="lab-exhibit-card__image" aria-hidden="true">
        <img src={experiment.image} alt="" />
        {badge ? <span className={`lab-exhibit-card__badge${badge === "注目" ? " is-featured" : ""}`}>{badge}</span> : null}
      </div>
      <div className="lab-exhibit-card__body">
        {areas.length > 0 ? (
          <div className="lab-exhibit-card__areas" aria-label="展示エリア">
            {areas.map((area) => <span key={area}>{area}</span>)}
          </div>
        ) : null}
        <h3 className="lab-exhibit-card__title">
          <a href={experiment.href} target="_blank" rel="noreferrer">{experiment.title}</a>
        </h3>
        <p className="lab-exhibit-card__summary">{experiment.summary}</p>
        <div className="lab-exhibit-card__actions">
          <a className="lab-exhibit-card__launch" href={experiment.href} target="_blank" rel="noreferrer">
            <span aria-hidden="true">▶</span> 起動する
          </a>
          {logCount > 0 ? (
            <a className="lab-exhibit-card__log" href={getExperimentLogHref(experiment.id)}>
              研究ログ{logCount > 1 ? ` ${logCount}件` : ""}<span aria-hidden="true">→</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
