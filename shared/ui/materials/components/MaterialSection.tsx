interface MaterialSectionProps {
  id: string;
  title: string;
  text: string;
  number: number;
}

export const MaterialSection = ({ id, title, text, number }: MaterialSectionProps) => {
  return (
    <section className='MaterialSection' id={id}>
      <div className='MaterialSection__number'>
        {String(number).padStart(2, '0')}
      </div>

      <div className='MaterialSection__content'>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
    </section>
  );
};