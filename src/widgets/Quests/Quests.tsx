import { useMemo, useState } from 'react';
import { Card } from '@shared/ui/card/card';
import bleedingIcon from '@shared/assets/svg/icons/icon-bleeding.svg';
import bleedIcon from '@shared/assets/images/icons/bleeding.png';
import heartIcon from '@shared/assets/svg/icons/icon-heart.svg';
import cprIcon from '@shared/assets/images/icons/cpr.png';
import faintingImage from '@shared/assets/images/icons/fainting.png';
import faintingIcon from '@shared/assets/svg/icons/icon-alert.svg';
import injuriesIcon from '@shared/assets/svg/icons/icon-injuries.svg';
import lagIcon from '@shared/assets/images/icons/injuries.png';
import burnsIcon from '@shared/assets/svg/icons/icon-burns.svg';
import burnsImage from '@shared/assets/images/icons/burns.png';
import menIcon from '@shared/assets/svg/icons/icon-choking.svg';
import chokingIcon from '@shared/assets/images/icons/choking.png';
import coldIcon from '@shared/assets/svg/icons/hypothermia-icon.svg';
import coldImage from '@shared/assets/images/icons/hypothermia.png';
import heatIcon from '@shared/assets/svg/icons/heatstroke-icon.svg';
import heatImage from '@shared/assets/images/icons/heatstroke.png';
import poisonIcon from '@shared/assets/svg/icons/poisoning-icon.svg';
import poisonImage from '@shared/assets/images/icons/poisoning.png';
import drowningIcon from '@shared/assets/svg/icons/drowning-icon.svg';
import drowningImage from '@shared/assets/images/icons/drowning.png';
import biteIcon from '@shared/assets/svg/icons/bites-icon.svg';
import biteImage from '@shared/assets/images/icons/bites.png';
import electricIcon from '@shared/assets/svg/icons/electric-shock-icon.svg';
import electricImage from '@shared/assets/images/icons/electric-shock.png';
import bloodIcon from '@shared/assets/svg/icons/icon-blood.svg';
import noseImage from '@shared/assets/images/icons/nosebleed.png';
import seizureIcon from '@shared/assets/svg/icons/icon-seizure.svg';
import seizureImage from '@shared/assets/images/icons/seizure.png';
import allergyIcon from '@shared/assets/svg/icons/icon-allergy.svg';
import allergyImage from '@shared/assets/images/icons/allergy.png';
import eyeIcon from '@shared/assets/svg/icons/icon-foreign-body-eye.svg';
import eyeImage from '@shared/assets/images/icons/foreign-body-eye.png';
import woundImage from '@shared/assets/images/icons/foreign-body-wound.png';
import airwayImage from '@shared/assets/images/icons/foreign-body-airway.png';
import chestPainIcon from '@shared/assets/svg/icons/icon-chest-pain.svg';
import chestPainImage from '@shared/assets/images/icons/chest-pain.png';
import strokeImage from '@shared/assets/images/icons/stroke.png';
import diabetesIcon from '@shared/assets/svg/icons/icon-diabetes.svg';
import diabetesImage from '@shared/assets/images/icons/diabetes.png';
import './Quests.css';

const quests = [
  {
    id: 1,
    header: 'Кровотечение',
    description: 'Освойте основные алгоритмы первой помощи.',
    icon: bleedingIcon,
    image: bleedIcon,
    to: '/quests/bleeding',
  },
  {
    id: 2,
    header: 'Реанимация',
    description: 'Изучите основы СЛР и порядок действий.',
    icon: heartIcon,
    image: cprIcon,
    to: '/quests/cpr',
  },
  {
    id: 3,
    header: 'Травмы',
    description: 'Узнайте, как действовать при травмах.',
    icon: injuriesIcon,
    image: lagIcon,
    to: '/quests/injuries',
  },
  {
    id: 4,
    header: 'Потеря сознания',
    description: 'Разберитесь, как помочь человеку без сознания.',
    icon: faintingIcon,
    image: faintingImage,
    to: '/quests/fainting',
  },
  {
    id: 5,
    header: 'Ожоги',
    description: 'Изучите основные принципы помощи при ожогах.',
    icon: burnsIcon,
    image: burnsImage,
    to: '/quests/burns',
  },
  {
    id: 6,
    header: 'Удушье',
    description: 'Научитесь распознавать опасные ситуации.',
    icon: menIcon,
    image: chokingIcon,
    to: '/quests/choking',
  },
  {
    id: 7,
    header: 'Переохлаждение',
    description: 'Научитесь помогать при переохлаждении и обморожении.',
    icon: coldIcon,
    image: coldImage,
    to: '/quests/hypothermia',
  },
  {
    id: 8,
    header: 'Тепловой удар',
    description: 'Разберитесь, как распознать тепловой и солнечный удар.',
    icon: heatIcon,
    image: heatImage,
    to: '/quests/heatstroke',
  },
  {
    id: 9,
    header: 'Отравления',
    description: 'Узнайте, что делать при отравлении.',
    icon: poisonIcon,
    image: poisonImage,
    to: '/quests/poisoning',
  },
  {
    id: 10,
    header: 'Утопление',
    description: 'Освойте порядок действий при утоплении.',
    icon: drowningIcon,
    image: drowningImage,
    to: '/quests/drowning',
  },
  {
    id: 11,
    header: 'Укусы и ужаления',
    description: 'Изучите первую помощь при укусах животных.',
    icon: biteIcon,
    image: biteImage,
    to: '/quests/bites',
  },
  {
    id: 12,
    header: 'Электроток',
    description: 'Научитесь действовать при ударе током.',
    icon: electricIcon,
    image: electricImage,
    to: '/quests/electric-shock',
  },
  {
    id: 13,
    header: 'Кровь из носа',
    description: 'Разберитесь, как помочь при носовом кровотечении.',
    icon: bloodIcon,
    image: noseImage,
    to: '/quests/nosebleed',
  },
  {
    id: 14,
    header: 'Судороги',
    description: 'Научитесь распознавать судорожный приступ.',
    icon: seizureIcon,
    image: seizureImage,
    to: '/quests/seizure',
  },
  {
    id: 15,
    header: 'Аллергия',
    description: 'Узнайте, как распознать опасную аллергическую реакцию.',
    icon: allergyIcon,
    image: allergyImage,
    to: '/quests/allergy',
  },
  {
    id: 16,
    header: 'Глазу',
    description: 'Что делать, если в глаз попала пыль или посторонний предмет.',
    icon: eyeIcon,
    image: eyeImage,
    to: '/quests/foreign-body-eye',
  },
  {
    id: 17,
    header: 'Рана',
    description: 'Что делать, если в ране находится посторонний предмет.',
    icon: bloodIcon,
    image: woundImage,
    to: '/quests/foreign-body-wound',
  },
  {
    id: 18,
    header: 'Дыхательные пути',
    description: 'Научитесь распознавать признаки удушья.',
    icon: menIcon,
    image: airwayImage,
    to: '/quests/foreign-body-airway',
  },
  {
    id: 19,
    header: 'Боль в груди',
    description: 'Научитесь распознавать тревожные признаки.',
    icon: chestPainIcon,
    image: chestPainImage,
    to: '/quests/chest-pain',
  },
  {
    id: 20,
    header: 'Инсульт',
    description: 'Узнайте, как распознать возможные признаки инсульта.',
    icon: heartIcon,
    image: strokeImage,
    to: '/quests/stroke',
  },
  {
    id: 21,
    header: 'Сахарный диабет',
    description: 'Узнайте, как распознать резкое ухудшение состояния при диабете.',
    icon: diabetesIcon,
    image: diabetesImage,
    to: '/quests/diabetes',
  },
];

export const Quests = () => {
  const [search, setSearch] = useState('');

  const filteredQuests = useMemo(() => {
    return quests.filter((quest) => {
      const value = search.toLowerCase().trim();

      return(
        quest.header.toLowerCase().includes(value) ||
        quest.description.toLowerCase().includes(value)
      );
    });
  }, [search]);

  return (
    <section className="Quests">
      <div className="Quests__container">
        <div className="Quests__main">
          <h1 className="Quests__header">
            Выберите задание
          </h1>
          <p className="Quests__about">
            Выберите интересующую ситуацию и начните тренировку,
            чтобы закрепить знания по первой помощи.
          </p>
        </div>
        <div className="Quests__search">
          <input type="search" placeholder="Поиск по заданиям..." value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Поиск заданий" />
        </div>
      </div>
      <div className="Quests__grid">
        {filteredQuests.length > 0 ? (filteredQuests.map((quest) => (
            <Card
              key={quest.id}
              icon={quest.icon}
              header={quest.header} description={quest.description}
              image={quest.image}
              button="Начать тренировку ➔"
              to={quest.to} />
          ))
        ) : (
          <div className="Quests__empty">
            <h2>Ничего не найдено</h2>
            <p>Попробуйте изменить поисковый запрос.</p>
          </div>
        )}
      </div>
    </section>
  );
};