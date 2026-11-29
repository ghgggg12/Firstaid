import mailIcon from '@shared/assets/images/icons/email-icon.png';
import maxIcon from '@shared/assets/images/icons/max-icon.png';
import vkIcon from '@shared/assets/images/icons/vk-icon.png';
import cat from '@shared/assets/images/items/cat.png';
import { Icons } from '@shared/assets/svg/index';
import { Button } from '@mui/material';
import './Contact.css';

export const Contact = () => {
  return (
    <section className='Contact'>
      <div className='Contact__container'>
        <div className='Contact__main'>
          <h1 className='Contact__header'>Есть вопросы? Задайте их нам!</h1>
          <p className='Contact__about'>
            Вы можете задать нам вопрос о проекте, 
            предложить идеи или сообщить о проблеме.
          </p>
        </div>
        <div className='Contact__info'>
          <div className='Contact__email'>
            <div className='Contact__image--mail'>
              <img src={mailIcon} alt='mail'/>
            </div>
            <div className='Contact__mail'>
              <p>Наша почта</p>
              <p>hello@firstaid.ru</p>
            </div>
          </div>
          <div className='Contact__line' />
          <div className='Contact__social'>
            <p>Мы в соцсетях</p>
            <div className='Contact__buttons--icons'>
              <a className='Contact__button--social' href=''>
                <img src={maxIcon} alt='max' />
              </a>
              <a className='Contact__button--social' href=''>
                <img src={vkIcon} alt='vk' />
              </a>
            </div>
          </div>
          <div className='Contact__extra--text'>
            <Icons.ClockIcon />
            <p className='Contact__extra--info'>
              Обычно отвечаем в течении 1-2 рабочих дней
            </p>
          </div>
        </div>
      </div>
      <img className='Contact__image' src={cat} alt='cat' />
      <form className='Contact__form'>
        <h1 className='Contact__header--form'>Напишите нам</h1>
        <label>
          Ваше имя
          <input className='Contact__input Contact__input--name' type='text' name='name' required />
        </label>
        <label>
          Электронная почта
          <input className='Contact__input Contact__input--email' type='email' name='email' required />
        </label>
        <label>
          Сообщение
          <textarea className='Contact__input Contact__input--message' name='message' required />
        </label>
        <Button className='Contact__button--submit' variant='contained' type='submit'>Отправить</Button>
      </form>
    </section>
  );
};