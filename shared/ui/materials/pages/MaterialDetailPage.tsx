import { Link, useParams } from 'react-router';
import { materials } from '../data/materials';
import { MaterialSidebar } from '../components/MaterialSidebar';
import { MaterialSection } from '../components/MaterialSection';
import './MaterialDetailPage.css';

export const MaterialDetailPage = () => {
  const { materialId } = useParams<{ materialId: string }>();
  const material = materials.find((item) => item.id === materialId);

  if (!material) {
    return (
      <main className='MaterialDetail'>
        <div className='MaterialDetail__container'>
          <h1>Материал не найден</h1>
          <Link to='/material'>Вернуться к материалам</Link>
        </div>
      </main>
    );
  }

  return (
    <main className='MaterialDetail'>
      <div className='MaterialDetail__container'>
        <Link to='/material' className='MaterialDetail__back'>
          ← Все материалы
        </Link>

        <header className='MaterialDetail__header'>
          <span className='MaterialDetail__eyebrow'>
            FIRSTAID · УЧЕБНЫЙ МАТЕРИАЛ
          </span>
          <span className='MaterialDetail__category'>
            {material.category}
          </span>
          <h1>{material.title}</h1>
          <p>{material.description}</p>
          <div className='MaterialDetail__meta'>
            <span>◷ {material.readTime} минут на изучение</span>
            <span>Учебный справочник</span>
          </div>
        </header>
        <div className='MaterialDetail__layout'>
          <article className='MaterialDetail__article'>
            <div className='MaterialDetail__intro'>
              <span className='MaterialDetail__intro--icon'>i</span>
              <div>
                <h2>О материале</h2>
                <p>
                  Здесь собраны основные сведения и последовательность
                  действий при данной ситуации. Изучите каждый раздел
                  и обращайте внимание на предупреждения.
                </p>
              </div>
            </div>
            <div className='MaterialDetail__sections'>
              {material.sections.map((section, index) => (
                <MaterialSection key={section.id} id={section.id} title={section.title} text={section.text} number={index + 1} />
              ))}
            </div>

            {material.important.length > 0 && (
              <section className='MaterialDetail__notice MaterialDetail__notice--important' id='important' >
                <h2>
                  <span>!</span>Важно помнить
                </h2>
                <ul>
                  {material.important.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {material.mistakes.length > 0 && (
              <section className='MaterialDetail__notice MaterialDetail__notice--mistakes' id='mistakes'>
                <h2>
                  <span>×</span>Чего нельзя делать
                </h2>

                <ul>
                  {material.mistakes.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {material.emergency.length > 0 && (
              <section className='MaterialDetail__notice MaterialDetail__notice--emergency' id='emergency'>
                <h2>
                  <span>112</span>
                  Когда нужна экстренная помощь
                </h2>

                <ul>
                  {material.emergency.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            <section className='MaterialDetail__sources' id='sources' >
              <h2>Официальные источники</h2>
              <p>
                Материал подготовлен с опорой на следующие публикации
                и рекомендации:
              </p>

              {material.sources.length > 0 ? (
                <div className='MaterialDetail__source-list'>
                  {material.sources.map((source, index) => (
                    <a key={index} href={source.url} target='_blank' rel='noopener noreferrer' className='MaterialDetail__source' >
                      <span>{source.title}</span>
                      <span>↗</span>
                    </a>
                  ))}
                </div>
              ) : (
                <p>Источники для этого материала ещё готовятся.</p>
              )}
            </section>

            <div className='MaterialDetail__bottom'>
              <Link to='/material'>
                ← Вернуться к материалам
              </Link>
            </div>
          </article>

          <MaterialSidebar sections={material.sections} />
        </div>
      </div>
    </main>
  );
};