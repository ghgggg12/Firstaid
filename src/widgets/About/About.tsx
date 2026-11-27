import Button from '@mui/material/Button';
import { NavLink } from 'react-router';
import maleImg from '@shared/assets/images/peoples/male.png';
import crossImg from '@shared/assets/images/items/cross.png';
import heartImg from '@shared/assets/images/items/heart.png';
import dotsImg from '@shared/assets/images/items/dots.png';
import cprImg from '@shared/assets/images/items/cpr.png';

import './About.css';

export const About = () => {
  return (
    <section className='About'>
        <div className='About__main'>
          <h1 className='About__header'>Всё, что важно знать о первой помощи</h1>
          <p className='About__about'>Базовые принципы и алгоритмы действий</p>
        </div>
        <div className='About__buttons'>
          <Button className='About__button' component={NavLink} to='/material' variant='contained'>
            Материал
          </Button>
        </div>
        <div className='About__extra'>
          <p className='About__About'>Узнайте, как действовать в экстренной ситуации</p>
        </div>
      <div className='About__images' aria-hidden='true'>
        <img className='About__cross' src={crossImg} />
        <img className='About__heart' src={heartImg} />
        <img className='About__dots' src={dotsImg} />
        <img className='About__cpr' src={cprImg} />
        <img className='About__doctor' src={maleImg} />
      </div>
    </section>
  );
};