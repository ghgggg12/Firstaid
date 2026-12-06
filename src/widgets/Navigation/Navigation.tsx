import { useState } from 'react';
import './Navigation.css';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import AppBar from '@mui/material/AppBar';
import { NavLink } from 'react-router';
import { useNav } from '@App/context/NavContext';
import { Flex } from '@shared/ui/flex/Flex';
import { Icons } from '@shared/assets/svg/index';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

export const Navigation = () => {
    const { active, setActive } = useNav();
    const [menuOpen, setMenuOpen] = useState(false);

    const buttons = [
        { id: 'home', label: 'Главная', to: '/' },
        { id: 'quests', label: 'Задания', to: '/quests' },
        { id: 'contact', label: 'Контакты', to: '/contact' },
        { id: 'about', label: 'О проекте', to: '/about' }
    ];

    const handleNavigation = (id: string) => {
        setActive(id);
        setMenuOpen(false);
    };

    return (
        <AppBar position='sticky' className='Navigation'>
            <Flex flexDirection='row' className='Navigation__main'>
                <NavLink to='/' className='Navigation__logo' onClick={() => handleNavigation('home')}>
                    <Icons.LogoIcon />
                    <p className='Navigation__text'>Первая Помощь</p>
                </NavLink>
                <div className='Navigation__buttons'>
                    {buttons.map((btn) => (
                        <Button onClick={() => handleNavigation(btn.id)} key={btn.id} component={NavLink} to={btn.to} className={`Navigation__text--buttons ${ active === btn.id ? 'active' : '' }`} variant='text' >
                            {btn.label}
                        </Button>
                    ))}
                </div>
                <div className='Navigation__button--other'>
                    <Button className='Navigation__button' component={NavLink} to='/quests' variant='contained' >
                        Начать практику ➔
                    </Button>
                </div>
                <IconButton className='Navigation__burger' onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'} aria-expanded={menuOpen} >
                    {menuOpen ? <CloseIcon /> : <MenuIcon />}
                </IconButton>
            </Flex>

            <div className={`Navigation__mobile ${menuOpen ? 'open' : ''}`}>
                {buttons.map((btn) => (
                    <Button key={btn.id} component={NavLink} to={btn.to} onClick={() => handleNavigation(btn.id)} className={`Navigation__mobile--link ${ active === btn.id ? 'active' : '' }`} variant='text' >
                        {btn.label}
                    </Button>
                ))}

                <Button component={NavLink} to='/quests' onClick={() => setMenuOpen(false)} className='Navigation__mobile--practice' variant='contained'>
                    Начать практику ➔
                </Button>
            </div>
        </AppBar>
    );
};