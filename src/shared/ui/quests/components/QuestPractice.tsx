import type { Quest } from '../data/quests';
import Button from '@mui/material/Button';

interface QuestPracticeProps {
  practice: Quest['practice'];
  selectedOptions: number[];
  onToggle: (index: number) => void;
  checked: boolean;
}

export const QuestPractice = ({ practice, selectedOptions, onToggle, checked }: QuestPracticeProps) => {
  const isCorrect = (index: number) => practice.correctOptions.includes(index);

  return (
    <section className="QuestScreen">
      <span className="QuestScreen__label">ЭТАП 3 · ПРАКТИКА</span>

      <h2>{practice.title}</h2>
      <p className="QuestScreen__description">{practice.description}</p>

      <div className="QuestPractice__task">
        <h3>{practice.task}</h3>

        <div className="QuestPractice__options">
          {practice.options.map((option, index) => {
            const selected = selectedOptions.includes(index);
            let className = 'QuestPractice__option';

            if (selected) className += ' selected';

            if (checked && isCorrect(index)) className += ' correct';

            if (checked && selected && !isCorrect(index)) {
              className += ' incorrect';
            }

            return(
              <Button type="button" key={index} className={className} onClick={() => onToggle(index)} disabled={checked} >
                <span className="QuestPractice__checkbox">
                  {selected ? '✓' : ''}
                </span>
                {option}
              </Button>
            ); })}
        </div>

        {checked && (
          <p className="QuestPractice__explanation">{practice.explanation}</p>
        )}
      </div>
    </section>
  );
};