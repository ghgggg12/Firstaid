import { useEffect, useState } from 'react';
import Button from '@mui/material/Button';
import { useParams, Link } from 'react-router';
import { quests } from '../data/quests';
import { QuestProgress } from '../components/QuestProgress';
import { QuestScenario } from '../components/QuestScenario';
import { QuestTheory } from '../components/QuestTheory';
import { QuestPractice } from '../components/QuestPractice';
import { QuestQuiz } from '../components/QuestQuiz';
import { QuestResult } from '../components/QuestResult';
import './QuestPage.css';

export const QuestPage = () => {
  const { questId } = useParams<{ questId: string }>();
  const quest = questId ? quests[questId] : undefined;
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<number[]>([]);
  const [practiceChecked, setPracticeChecked] = useState(false);
  const [practiceCorrect, setPracticeCorrect] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);

  useEffect(() => {
    setCurrentStep(0);
    setSelectedOptions([]);
    setPracticeChecked(false);
    setPracticeCorrect(false);
    setAnswers([]);
  }, [questId]);

  if (!quest){
    return (
      <main className="QuestPage">
        <div className="QuestPage__container">
          <h1>Задание не найдено</h1>
          <Link to="/quests" className="QuestPage__back">
            Вернуться к заданиям
          </Link>
        </div>
      </main>
    );
  }

  const toggleOption = (index: number) => {
    setSelectedOptions((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index) : [...previous, index]
    );
  };

  const checkPractice = () => {
    const correct =
      selectedOptions.length === quest.practice.correctOptions.length &&
      selectedOptions.every((item) => quest.practice.correctOptions.includes(item)
    );

    setPracticeCorrect(correct);
    setPracticeChecked(true);
  };

  const selectAnswer = ( questionIndex: number, answerIndex: number ) => {
    setAnswers((previous) => {
      const updated = [...previous];

      updated[questionIndex] = answerIndex;

      return updated;
    });
  };

  const nextStep = () => {
    if (currentStep === 2 && !practiceChecked) {
      checkPractice();
      return;
    }

    if (currentStep === 3 && answers.length !== quest.questions.length) {
      return;
    }

    setCurrentStep((previous) => Math.min(previous + 1, 4));
  };

  const previousStep = () => {
    setCurrentStep((previous) => Math.max(previous - 1, 0));
  };

  const restartQuest = () => {
    setCurrentStep(0);
    setSelectedOptions([]);
    setPracticeChecked(false);
    setPracticeCorrect(false);
    setAnswers([]);
  };

  return (
    <main className="QuestPage">
      <div className="QuestPage__container">
        <Link to="/quests" className="QuestPage__back">
          ← Все задания
        </Link>

        <div className="QuestPage__heading">
          <span className="QuestPage__subtitle">FIRSTAID · ТРЕНАЖЁР</span>
          <h1>{quest.title}</h1>
          <p>{quest.description}</p>
        </div>

        <QuestProgress currentStep={currentStep} />

        <div className="QuestPage__content">
          {currentStep === 0 && (
            <QuestScenario scenario={quest.scenario} />
          )}
          {currentStep === 1 && (
            <QuestTheory theory={quest.theory} />
          )}
          {currentStep === 2 && (
            <QuestPractice practice={quest.practice} selectedOptions={selectedOptions} onToggle={toggleOption} checked={practiceChecked} />
          )}

          {currentStep === 3 && (
            <QuestQuiz questions={quest.questions} answers={answers} onAnswer={selectAnswer} />
          )}

          {currentStep === 4 && (
            <QuestResult questions={quest.questions} answers={answers} practiceCorrect={practiceCorrect} onRestart={restartQuest} />
          )}
        </div>

        {currentStep !== 4 && (
          <div className="QuestPage__navigation">
            <Button type="button" className="QuestPage__button QuestPage__button--secondary" onClick={previousStep} disabled={currentStep === 0}>
              Назад
            </Button>

            <Button type="button" className="QuestPage__button" onClick={nextStep}
              disabled={
                (currentStep === 2 &&
                  !practiceChecked &&
                  selectedOptions.length === 0) ||
                (currentStep === 3 &&
                  answers.filter((answer) => answer !== undefined).length !==
                    quest.questions.length)
              }
            >
              {currentStep === 2 && !practiceChecked ? 'Проверить' : currentStep === 3 ? 'Завершить задание' : 'Далее'}
              <span> →</span>
            </Button>
          </div>
        )}
      </div>
    </main>
  );
};