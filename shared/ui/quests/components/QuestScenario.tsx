import type { Quest } from '../data/quests';

interface QuestScenarioProps {
  scenario: Quest['scenario'];
}

export const QuestScenario = ({ scenario }: QuestScenarioProps) => {
  return (
    <section className="QuestScreen">
      <span className="QuestScreen__label">ЭТАП 1 · СИТУАЦИЯ</span>

      <h2>{scenario.title}</h2>
      <p className="QuestScreen__description">{scenario.text}</p>

      <div className="QuestScenario__details">
        <h3>Что известно:</h3>

        {scenario.details.map((detail, index) => (
          <div className="QuestScenario__detail" key={index}>
            <span>{index + 1}</span>
            <p>{detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};