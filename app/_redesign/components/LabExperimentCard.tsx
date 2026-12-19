import type { LabExperiment } from "../data/labExperiments";
import { getExperimentLogHref, getRelatedLogSlugs } from "../data/experimentRelations";

type LabExperimentCardProps = {
  experiment: LabExperiment;
  size?: "learning" | "compact";
};

export function LabExperimentCard({ experiment, size = "compact" }: LabExperimentCardProps) {
  const logCount = getRelatedLogSlugs(experiment.id).length;
  const formattedDate = experiment.addedAt?.replaceAll("-", ".");

  return (
    <article className={`lab-exhibit-card lab-exhibit-card--${size}`}>
      <div className="lab-exhibit-card__image" aria-hidden="true">
        <img src={experiment.image} alt="" />
      </div>
      <div className="lab-exhibit-card__body">
        <h3 className="lab-exhibit-card__title">
          <a href={experiment.href} target="_blank" rel="noreferrer">{experiment.title}</a>
        </h3>
        {formattedDate ? (
          <time className="lab-exhibit-card__date" dateTime={experiment.addedAt}>
            <span>初回公開</span> {formattedDate}
          </time>
        ) : null}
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
