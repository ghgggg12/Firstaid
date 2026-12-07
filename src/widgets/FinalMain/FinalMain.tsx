import './FinalMain.css';
import { Icons } from '@shared/assets/svg/index';
import heartHands from '@shared/assets/images/items/heart-in-hands.png';

export const FinalMain = () => {
  return (
    <section className='FinalMain'>
        <div className='FinalMain__main'>
            <h1 className='FinalMain__header'>Знания спасают жизни</h1>
            <p className='FinalMain__about'>Будьте готовы помочь - в любой ситуации.</p>
            <Icons.PulseLine />
        </div>
        <div className='FinalMain__image'>
            <img className='FinalMain__img' src={heartHands} alt='Heart' />
        </div>
    </section>
  );
};