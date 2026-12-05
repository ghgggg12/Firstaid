import './Directions.css';
import { Card } from '@shared/ui/card/card';
import bleedingIcon from '@shared/assets/svg/icons/icon-bleeding.svg';
import bleedIcon from '@shared/assets/images/icons/bleeding.png';
import menIcon from '@shared/assets/svg/icons/icon-choking.svg';
import chokingIcon from '@shared/assets/images/icons/choking.png';
import injuriesIcon from '@shared/assets/svg/icons/icon-injuries.svg';
import lagIcon from '@shared/assets/images/icons/injuries.png';

export const Directions = () => {
  return (
    <section className='Directions'>
        <div className='Directions__main'>
            <h1 className='Directions__header'>Выберите направление</h1>
            <p className='Directions__about'>
                Изучайте базовые навыки, решайте практические задачи и проверяйте свои знания.
            </p>
        </div>
        <div className='Directions__cards'>
            <Card
                icon={bleedingIcon}
                header='Кровотечение' description='Освойте основные алгоритмы первой помощи.'
                image={bleedIcon}
                button='Начать тренировку ➔' to='/quests' />
            <Card
                icon={menIcon}
                header='Удушье' description='Освойте основные алгоритмы первой помощи.'
                image={chokingIcon}
                button='Начать тренировку ➔' to='/quests' />
            <Card
                icon={injuriesIcon}
                header='Травма' description='Освойте основные алгоритмы первой помощи.'
                image={lagIcon}
                button='Начать тренировку ➔' to='/quests' />
        </div>
    </section>
  );
};