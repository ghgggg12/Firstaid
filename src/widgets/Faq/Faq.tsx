import './Faq.css';
import questionIcon from '@shared/assets/svg/icons/faq-question.svg';
import chevronIcon from '@shared/assets/svg/icons/faq-chevron.svg';

const questions = [
  {
    question: 'Что такое FirstAid?',
    answer: 'FirstAid - образовательный проект, созданный для знакомства с основами первой помощи и отработки практических навыков.'
  },
  {
    question: 'Для кого создан этот проект?',
    answer: 'Проект предназначен для всех, кто хочет получить базовые знания о первой помощи и научиться лучше ориентироваться в учебных ситуациях.'
  },
  {
    question: 'Как пользоваться тренажёром?',
    answer: 'Выберите интересующую ситуацию, внимательно ознакомьтесь с условием и следуйте инструкциям, которые предлагает тренажёр.'
  },
  {
    question: 'Заменяет ли сайт курсы первой помощи?',
    answer: 'Нет. FirstAid помогает изучать теорию и разбирать учебные ситуации, но не заменяет практические занятия с квалифицированным экспертом.'
  },
  {
    question: 'Что делать, если ситуация происходит в реальности?',
    answer: 'Не используйте учебный тренажёр вместо реальной помощи. Обратитесь в местную экстренную службу и следуйте указаниям диспетчера.'
  },
  {
    question: 'Как связаться с командой проекта?',
    answer: 'Напишите нам на help@first-aid.site или воспользуйтесь формой обратной связи в разделе \'Контакты\''
  }
];

export const Faq = () => {
  return (
    <section className='Faq'>
      <div className='Faq__main'>
        <h1 className='Faq__header'>
          <div className='Faq__image'>
            <img src={questionIcon} />
          </div>
          Часто задаваемые <span>вопросы</span>
        </h1>
        <p className='Faq__about'>
          Здесь собраны ответы на самые популярные вопросы о проекте FirstAid и его возможностях.
        </p>
      </div>
      <div className='Faq__list'>
        {questions.map((item, index) => (
          <details className='Faq__item' key={index}>
            <summary className='Faq__question'>
              <span>{item.question}</span>
              <img className='Faq__chevron' src={chevronIcon} />
            </summary>

            <div className='Faq__answer'>
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};