interface QuestProgressProps {
  currentStep: number;
}

const steps = [
  'Ситуация',
  'Теория',
  'Практика',
  'Проверка',
  'Результат',
];

export const QuestProgress = ({ currentStep }: QuestProgressProps) => {
  return (
    <div className="QuestProgress">
      <div className="QuestProgress__top">
        <span>Прогресс задания</span>
        <span>{currentStep + 1} / 5</span>
      </div>

      <div className="QuestProgress__line">
        <div className="QuestProgress__fill" style={{ width: `${((currentStep + 1) / 5) * 100}%` }}/>
      </div>

      <div className="QuestProgress__steps">
        {steps.map((step, index) => (
          <span key={step} className={index <= currentStep ? 'active' : ''}>
            {step}
          </span>
        ))}
      </div>
    </div>
  );
};