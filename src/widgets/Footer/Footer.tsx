import Button from '@mui/material/Button';
import { Link } from 'react-router';
import { Flex } from '@shared/ui/flex/Flex'
import { Icons } from '@shared/assets/svg/index'

import './Footer.css';

export const Footer = () => {
  return (
    <section className='Footer'>
        <div className='Footer__line1' />
        <div className='Footer__inner'>
            <Flex className='Footer__sections'>
                <section className='Footer__info Footer__section'>
                    <Flex className='Footer__icon'>
                        <span className='Footer__logo'>
                            F
                        </span>
                        <Flex flexDirection='column' className='Footer__texts--information'>
                            <h1 className='Footer__header'>
                                Первая Помощь
                            </h1>
                            <p className='Footer__about'>
                                Сайт по первой помощи
                            </p>
                        </Flex>
                    </Flex>
                    <p className='Footer__information'>
                        Всё что вам нужно узнать или знать по первой помощи.
                    </p>
                    <Flex className='Footer__buttons'>
                        <Button href='https://github.com/ghgggg12' target="_blank" className='Footer__button--github link__button'>
                            <Icons.GithubIcon/>
                        </Button>
                        <Button href='https://discordapp.com/users/858958180800266260' target="_blank" className='Footer__button--discord link__button'>
                            <Icons.DiscordIcon/>
                        </Button>
                        <Button href='https://www.youtube.com/@Wellett-0' target="_blank" className='Footer__button--X link__button'>
                            <Icons.YouTubeIcon/>
                        </Button>
                    </Flex>
                </section>
                <section className='Footer__shop Footer__section'>
                    <h1 className='Footer__headers'>Навигация</h1>
                    <Flex flexDirection='column' className='Footer__texts--links'>
                        <Link to='/' className='Footer__text--link'>Главная</Link>
                        <Link to='/contact' className='Footer__text--link'>Контакты</Link>
                        <Link to='/about' className='Footer__text--link'>О проекте</Link>
                        <Link to='/quests' className='Footer__text--link'>Все задания</Link>
                    </Flex>
                </section>
                <section className='Footer__help Footer__section'>
                    <h1 className='Footer__headers'>Помощь</h1>
                    <Flex flexDirection='column' className='Footer__texts--links'>
                        <Link to='/contact' className='Footer__text--link'>Помощь</Link>
                        <Link to='/contact' className='Footer__text--link'>Задать вопрос</Link>
                        <Link to='/documentation' className='Footer__text--link'>Документация</Link>
                        <Link to='/faq' className='Footer__text--link'>Часто задаваемые вопросы</Link>
                    </Flex>
                </section>
                <section className='Footer__newsletter Footer__section'>
                    <h1 className='Footer__header--newsletter Footer__headers'>
                        Будьте в курсе важных навыков
                    </h1>
                    <p className='Footer__about--newsletter'>
                        Получайте практические советы и разборы ситуаций по первой помощи.
                    </p>
                    <form className='Footer__buttons--newsletter'>
                        <input className='Footer__input' required type='email' placeholder='Ваша почта' />
                        <Button type="submit" className='Footer__button' variant="contained">Получить</Button>
                    </form>
                    <p className='Footer__extra--newsletter'>
                        Никакого спама, только нужная информация.
                    </p>
                </section>
            </Flex>
            <div className='Footer__line2' />
            <Flex className='Footer__row' justifyContent='flex-start'>
                <p className='Footer__text--copyright'>
                    © 2026 FirstAid.
                </p>
            </Flex>
        </div>
    </section>
  );
};