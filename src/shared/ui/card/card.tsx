import { Button } from '@mui/material';
import { NavLink } from 'react-router';
import './card.css';

interface CardProps {
    icon?: string;
    header?: string;
    description?: string;
    image?: string;
    button?: string;
    to?: string;
}

export const Card: React.FC<CardProps> = ({ icon, header, description, image, button, to, }) => {
  return (
    <div className='Card'>
        {icon && (
            <div className='Card__icon'>
                <img src={icon} alt='' aria-hidden='true' />
            </div>
        )}
        <div className='Card__content'>
            {header && <h1 className='Card__header'>{header}</h1>}
            {description && <p className='Card__description'>{description}</p>}
            {image && (
                <img src={image} alt={header || 'card image'} className='Card__image' loading='lazy' />
            )}
            {button &&
            (to ? (
                <Button variant='outlined' className='Card__button' component={NavLink} to={to} >
                    {button}
                </Button>
            ) : (
                <Button variant='outlined' className='Card__button'>
                    {button}
                </Button>
            ))}
        </div>
    </div>
  );
};
