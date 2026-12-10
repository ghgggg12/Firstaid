import type { Quest } from '../data/quests';
import Button from '@mui/material/Button';

interface QuestQuizProps {
  questions: Quest['questions'];
  answers: number[];
  onAnswer: (questionIndex: number, answerIndex: number) => void;
}

export const QuestQuiz = ({ questions, answers, onAnswer }: QuestQuizProps) => {
  return (
    <section className="QuestScreen">
      <span className="QuestScreen__label">ЭТАП 4 · ПРОВЕРКА ЗНАНИЙ</span>

      <h2>Проверьте свои знания</h2>
      <p className="QuestScreen__description">
        Ответьте на вопросы, чтобы завершить задание.
      </p>

      <div className="QuestQuiz__questions">
        {questions.map((question, questionIndex) => (
          <article className="QuestQuiz__card" key={questionIndex}>
            <span className="QuestQuiz__number">
              Вопрос {questionIndex + 1} из {questions.length}
            </span>

            <h3>{question.question}</h3>

            <div className="QuestQuiz__answers">
              {question.answers.map((answer, answerIndex) => (
                <Button type="button" key={answerIndex} onClick={() => onAnswer(questionIndex, answerIndex)}
                  className={answers[questionIndex] === answerIndex ? 'QuestQuiz__answer selected' : 'QuestQuiz__answer'}>
                  <span>{['А', 'Б', 'В', 'Г', 'Д'][answerIndex]}</span>
                  {answer}
                </Button>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};