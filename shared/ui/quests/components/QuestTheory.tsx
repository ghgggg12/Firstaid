import type { Quest } from '../data/quests';

interface QuestTheoryProps {
  theory: Quest['theory'];
}

export const QuestTheory = ({ theory }: QuestTheoryProps) => {
  return (
    <section className="QuestScreen">
      <span className="QuestScreen__label">ЭТАП 2 · ТЕОРИЯ</span>

      <h2>{theory.title}</h2>

      <div className="QuestTheory__sections">
        {theory.sections.map((section, index) => (
          <article className="QuestTheory__card" key={index}>
            <h3>{section.heading}</h3>
            <p>{section.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
};