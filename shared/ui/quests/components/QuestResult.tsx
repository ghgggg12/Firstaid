import type { Quest } from '../data/quests';
import Button from '@mui/material/Button';

interface QuestResultProps {
  questions: Quest['questions'];
  answers: number[];
  practiceCorrect: boolean;
  onRestart: () => void;
}

export const QuestResult = ({ questions, answers, practiceCorrect,  onRestart, }: QuestResultProps) => {
  const correctCount = questions.filter( (question, index) => answers[index] === question.correctAnswer ).length;

  const percentage = Math.round( (correctCount / questions.length) * 100 );

  return (
    <section className="QuestScreen QuestResult">
      <span className="QuestScreen__label">ЭТАП 5 · РЕЗУЛЬТАТ</span>

      <h2>Задание завершено!</h2>

      <div className="QuestResult__score">
        <strong>{percentage}%</strong>
        <span>
          Правильных ответов: {correctCount} из {questions.length}
        </span>
      </div>

      <div className="QuestResult__practice">
        <h3>Практическое задание</h3>
        <p>
          {practiceCorrect ? 'Ты правильно выполнил практическое задание.' : 'В практическом задании были ошибки. Повтори теорию и попробуй ещё раз.'}
        </p>
      </div>

      <div className="QuestResult__answers">
        <h3>Разбор ответов</h3>

        {questions.map((question, index) => {
          const correct = answers[index] === question.correctAnswer;

          return (
            <article className="QuestResult__answer" key={index}>
              <div className="QuestResult__answer-title">
                <span>{index + 1}. {question.question}</span>
                <span className={correct ? 'correct' : 'incorrect'}>
                  {correct ? 'Верно' : 'Ошибка'}
                </span>
              </div>

              <p>Правильный ответ: {question.answers[question.correctAnswer]}</p>

              <p>{question.explanation}</p>
            </article>
          );
        })}
      </div>

      <Button type="button" className="QuestPage__button" onClick={onRestart}>
        Пройти ещё раз
      </Button>
    </section>
  );
};