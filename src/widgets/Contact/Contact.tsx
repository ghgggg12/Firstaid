import { useState } from 'react';
import mailIcon from '@shared/assets/images/icons/email-icon.png';
import tgIcon from '@shared/assets/images/icons/tg-icon.png';
import vkIcon from '@shared/assets/images/icons/vk-icon.png';
import cat from '@shared/assets/images/items/cat.png';
import { Icons } from '@shared/assets/svg/index';
import { Button } from '@mui/material';
import './Contact.css';

const MAX_PER_DAY = 2;
const STORAGE_KEY = 'firstaid_contact_submissions';
const DAY_MS = 24 * 60 * 60 * 1000;

const getRecentSubmissions = (): number[] => {
  try {
    const stored: number[] = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    const now = Date.now();
    return stored.filter((ts) => now - ts < DAY_MS);
  } catch {
    return [];
  }
};

const formatRemainingTime = (nextAvailableTs: number): string => {
  const minutes = Math.ceil((nextAvailableTs - Date.now()) / 60000);
  const hours = Math.floor(minutes / 60);
  return hours >= 1 ? `через ${hours} ч ${minutes % 60} мин` : `через ${minutes} мин`;
};

export const Contact = () => {
  const [result, setResult] = useState("");
  const [isSending, setIsSending] = useState(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const recent = getRecentSubmissions();
    if (recent.length >= MAX_PER_DAY) {
      const nextAvailable = recent[0] + DAY_MS;
      setResult(
        `Вы уже отправили ${MAX_PER_DAY} сообщения за сутки. Следующее можно ${formatRemainingTime(nextAvailable)}.`,
      );
      return;
    }

    setIsSending(true);

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append('access_key', 'afc2f1e2-164a-4dbe-a348-a967356d6cf8');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify([...getRecentSubmissions(), Date.now()]),
        );
        setResult('Сообщение отправлено! Обычно отвечаем в течение 1-2 рабочих дней.');
        form.reset();
      } else {
        setResult('Не получилось отправить. Попробуйте ещё раз.');
      }
    } catch {
      setResult('Ошибка сети. Проверьте подключение и попробуйте ещё раз.');
    } finally {
      setIsSending(false);
    }
  };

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
              <p>help@first-aid.site</p>
            </div>
          </div>
          <div className='Contact__line' />
          <div className='Contact__social'>
            <p>Мы в соцсетях</p>
            <div className='Contact__buttons--icons'>
              <a className='Contact__button--social' target='_blank' href='https://t.me/firstaidall'>
                <img src={tgIcon} alt='tg' />
              </a>
              <a className='Contact__button--social' target='_blank' href='https://vk.ru/allfirstaid'>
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
      <form className='Contact__form' onSubmit={onSubmit}>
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
        <Button className='Contact__button--submit' variant='contained' type='submit' disabled={isSending}>{isSending ? 'Отправляем…' : 'Отправить'}</Button>
        <p className='Contact__result'>{result}</p>
      </form>
    </section>
  );
};