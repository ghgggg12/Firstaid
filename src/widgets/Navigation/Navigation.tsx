import './Navigation.css';
import Button from '@mui/material/Button';
import { NavLink } from 'react-router';
import { useNav } from '@App/context/NavContext';
import { Flex } from '@shared/ui/flex/Flex'
import { Icons } from '@shared/assets/svg/index'
import AppBar from '@mui/material/AppBar';

export const Navigation = () => {
    const { active, setActive } = useNav();

    const buttons = [
        { id: 'home', label: 'Главная', to: '/' },
        { id: 'quests', label: 'Задания', to: '/quests' },
        { id: 'contact', label: 'Контакты', to: '/contact' },
        { id: 'about', label: 'О проекте', to: '/about' }
    ];

  return (
    <AppBar position="sticky" className='Navigation'>
        <Flex flexDirection='row' className='Navigation__main'>
            <NavLink to='/' className='Navigation__logo'>
                <Icons.LogoIcon/>
                <p className='Navigation__text'>Первая Помощь</p>
            </NavLink>
            <Flex flexDirection='row' className='Navigation__buttons'>
                {buttons.map((btn) => (
                    <Button onClick={() => setActive(btn.id)} key={btn.id} component={NavLink} to={btn.to} className={`Navigation__text--buttons ${active == btn.id ? 'active' : ''}`} variant='text'> {btn.label} </Button>
                ))}
            </Flex>
            <div className='Navigation__button--other'>
                <Button className='Navigation__button' component={NavLink} to='/quests' variant='contained'>Начать практику ➔</Button>
            </div>
        </Flex>
    </AppBar>
  );
};