import { Button } from "@mui/material";

interface MaterialSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export const MaterialSearch = ({ value, onChange, }: MaterialSearchProps) => {
  return (
    <div className='MaterialSearch'>
      <span className='MaterialSearch__icon'>⌕</span>

      <input type='text' value={value} onChange={(event) => onChange(event.target.value)} placeholder='Поиск по материалам...'/>

      {value && (
        <Button type='button' onClick={() => onChange('')} aria-label='Очистить поиск'>
          ×
        </Button>
      )}
    </div>
  );
};