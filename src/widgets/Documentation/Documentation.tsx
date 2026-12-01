import Button from '@mui/material/Button';
import doctorBook from '@shared/assets/images/peoples/doctor-and-book.png';
import document from '@shared/assets/documents/Documentation.pdf';

import './Documentation.css';

export const Documentation = () => {
  return (
    <section className='Documentation'>
      <img className='Documentation__image' src={doctorBook} alt='doctor' />
      <h1 className='Documentation__header'>Документация по сайту FirstAid</h1>
      <Button className='Documentation__button' variant='contained' href={document} download>
        Версия 1 - обновлено в декабре 2026 г.
      </Button>
    </section>
  );
};