import medkitItem from '@shared/assets/images/items/medkit.png';
import bookIcon from '@shared/assets/svg/icons/accessibility-book.svg';
import gearIcon from '@shared/assets/svg/icons/practice-gear.svg';
import shieldIcon from '@shared/assets/svg/icons/confidence-shield.svg';
import './AboutProject.css';

const FeatureGroup = () => (
  <div className='AboutProject__group'>
    <div className='AboutProject__containers'>
      <div className='AboutProject__image--container'>
        <img className='AboutProject__img--container' src={bookIcon} alt='' />
      </div>
      <h2 className='AboutProject__header--container'>Доступность</h2>
      <p className='AboutProject__about--container'>
        Понятное обучение для каждого.
      </p>
    </div>
    <div className='AboutProject__containers'>
      <img className='AboutProject__img--container' src={gearIcon} alt='' />
      <h2 className='AboutProject__header--container'>Практика</h2>
      <p className='AboutProject__about--container'>
        Задания на основе жизненных ситуаций.
      </p>
    </div>
    <div className='AboutProject__containers'>
      <img className='AboutProject__img--container' src={shieldIcon} alt='' />
      <h2 className='AboutProject__header--container'>Уверенность</h2>
      <p className='AboutProject__about--container'>
        Знания, которые помогают действовать осознанно.
      </p>
    </div>
  </div>
);

export const AboutProject = () => {
  return (
    <section className='AboutProject'>
      <div className='AboutProject__image'>
        <img className='AboutProject__img' src={medkitItem} />
      </div>
      <div className='AboutProject__main'>
        <h1 className='AboutProject__header'>О проекте <span>FirstAid</span></h1>
        <p className='AboutProject__about'>
          <span>FirstAid</span> - образовательный проект, созданный 
          для знакомства с основами первой помощи и 
          отработки практических навыков.
        </p>
        <p className='AboutProject__extra'>
          <span>Наша цель</span> - помочь каждому научиться правильно 
          действовать в экстренных ситуациях и не растеряться, 
          когда помощь действительно нужна.
        </p>
      </div>
      <div className='AboutProject__content'>
          {Array.from({length: 6}, (_, index) => (
            <FeatureGroup key={index} aria-hidden={index !== 0} />
          ))}
      </div>
    </section>
  );
};