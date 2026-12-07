import { useMemo, useState } from 'react';
import { materials, categories } from '../data/materials';
import { MaterialCard } from '../components/MaterialCard';
import { MaterialSearch } from '../components/MaterialSearch';
import { MaterialCategories } from '../components/MaterialCategories';
import { Icons } from '@shared/assets/svg/index'
import './MaterialsPage.css';

export const MaterialsPage = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Все материалы');

  const filteredMaterials = useMemo(() => {
    return materials.filter((material) => {
      const matchesCategory = activeCategory === 'Все материалы' || material.category === activeCategory;
      const matchesSearch = material.title.toLowerCase().includes(search.toLowerCase()) || material.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <main className='MaterialsPage'>
      <div className='MaterialsPage__container'>
        <section className='MaterialsPage__hero'>
          <div className='MaterialsPage__hero-content'>
            <span className='MaterialsPage__eyebrow'>
              FIRSTAID · БАЗА ЗНАНИЙ
            </span>

            <h1>
              Материалы
              <br/>
              по первой помощи
            </h1>

            <p>
              Изучайте проверенную информацию, алгоритмы действий
              и рекомендации из официальных источников.
            </p>
          </div>

          <div className='MaterialsPage__hero--image'>
            <Icons.BookIcon />
          </div>
        </section>

        <section className='MaterialsPage__catalog'>
          <div className='MaterialsPage__catalog-heading'>
            <div>
              <h2>Учебные материалы</h2>
              <p>Выберите тему, которую хотите изучить</p>
            </div>

            <span className='MaterialsPage__count'>
              {filteredMaterials.length} материал
            </span>
          </div>

          <MaterialSearch value={search} onChange={setSearch} />

          <MaterialCategories categories={categories} activeCategory={activeCategory} onChange={setActiveCategory} />

          {filteredMaterials.length > 0 ? (
            <div className='MaterialsPage__grid'>
              {filteredMaterials.map((material) => (
                <MaterialCard key={material.id} material={material} />
              ))}
            </div>
          ) : (
            <div className='MaterialsPage__empty'>
              <h3>Материалы не найдены</h3>
              <p>Попробуйте изменить запрос или выбрать другую категорию.</p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};