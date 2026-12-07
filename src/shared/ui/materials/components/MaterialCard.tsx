import { Link } from 'react-router';
import type { Material } from '../data/materials';

interface MaterialCardProps {
  material: Material;
}

export const MaterialCard = ({ material }: MaterialCardProps) => {
  return (
    <Link to={`/material/${material.id}`} className='MaterialCard'>
      <div className='MaterialCard__image'>
        {material.image ? (
          <img src={material.image} alt={material.title} />
        ) : (
          <div className='MaterialCard__placeholder'>
            <span>+</span>
          </div>
        )}
      </div>
      <div className='MaterialCard__content'>
        <span className='MaterialCard__category'>
          {material.category}
        </span>
        <h2 className='MaterialCard__title'>
          {material.title}
        </h2>
        <p className='MaterialCard__description'>
          {material.description}
        </p>
        <div className='MaterialCard__footer'>
          <span className='MaterialCard__time'>
            ◷ {material.readTime} мин
          </span>
          <span className='MaterialCard__arrow'>→</span>
        </div>
      </div>
    </Link>
  );
};