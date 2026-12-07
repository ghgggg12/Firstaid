import { Button } from "@mui/material";

interface MaterialCategoriesProps {
  categories: string[];
  activeCategory: string;
  onChange: (category: string) => void;
}

export const MaterialCategories = ({ categories, activeCategory, onChange, }: MaterialCategoriesProps) => {
  return (
    <div className='MaterialCategories'>
      {categories.map((category) => (
        <Button key={category} type='button'
          className={`MaterialCategories__button ${activeCategory === category ? 'active' : ''}`}
          onClick={() => onChange(category)}
        >
          {category}
        </Button>
      ))}
    </div>
  );
};