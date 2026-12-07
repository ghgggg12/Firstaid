import { About } from '@widgets/About/index';
import { Directions } from '@widgets/Directions/index';
import { FinalMain } from '@widgets/FinalMain/index';

export const Main = () => {
  return (
    <div className='Main'>
      <About />
      <Directions />
      <FinalMain />
    </div>
  );
};