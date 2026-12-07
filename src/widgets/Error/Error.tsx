import Button from '@mui/material/Button';
import { Link } from 'react-router';

import './Error.css';

export const Error = () => {
  return (
    <section className='Error'>
      <h1>Ошибка 404</h1>
      <p>Хмм выглядит пусто. Может такой страницы нет?</p>
      <Button className='Error__button' variant='contained' component={Link} to='/'>Вернутся на главную</Button>
    </section>
  );
};