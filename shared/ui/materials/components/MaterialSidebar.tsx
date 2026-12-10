interface MaterialSidebarProps {
  sections: { id: string; title: string; }[];
}

export const MaterialSidebar = ({ sections, }: MaterialSidebarProps) => {
  return (
    <aside className='MaterialSidebar'>
      <h3>Содержание</h3>
      <nav>
        {sections.map((section, index) => (
          <a key={section.id} href={`#${section.id}`} className='MaterialSidebar__link' >
            <span>{String(index + 1).padStart(2, '0')}</span>
            {section.title}
          </a>
        ))}
        <a href='#important' className='MaterialSidebar__link'>
          <span>!</span>Важно помнить
        </a>

        <a href='#mistakes' className='MaterialSidebar__link'>
          <span>!</span>Чего нельзя делать
        </a>

        <a href='#emergency' className='MaterialSidebar__link'>
          <span>!</span>Когда нужна помощь
        </a>

        <a href='#sources' className='MaterialSidebar__link'>
          Источники
        </a>
      </nav>
    </aside>
  );
};