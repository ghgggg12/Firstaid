import { useState } from 'react';
import './Navigation.css';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import AppBar from '@mui/material/AppBar';
import { NavLink, useLocation } from 'react-router';
import { Flex } from '@shared/ui/flex/Flex';
import { Icons } from '@shared/assets/svg/index';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const buttons = [
    { id: 'home', label: 'Главная', to: '/' },
    { id: 'quests', label: 'Задания', to: '/quests' },
    { id: 'contact', label: 'Контакты', to: '/contact' },
    { id: 'about', label: 'О проекте', to: '/about' }
];

export const Navigation = () => {
    const active = useLocation().pathname.split('/')[1] || 'home';
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <AppBar position='sticky' className='Navigation'>
            <Flex flexDirection='row' className='Navigation__main'>
                <NavLink to='/' className='Navigation__logo' onClick={closeMenu}>
                    <Icons.LogoIcon />
                    <p className='Navigation__text'>Первая Помощь</p>
                </NavLink>
                <div className='Navigation__buttons'>
                    {buttons.map((btn) => (
                        <Button onClick={closeMenu} key={btn.id} component={NavLink} to={btn.to} className={`Navigation__text--buttons ${ active === btn.id ? 'active' : '' }`} variant='text' >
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
                    <Button key={btn.id} component={NavLink} to={btn.to} onClick={closeMenu} className={`Navigation__mobile--link ${ active === btn.id ? 'active' : '' }`} variant='text' >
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