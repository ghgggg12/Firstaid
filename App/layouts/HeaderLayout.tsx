import { Outlet } from 'react-router';
import { Navigation } from '@widgets/Navigation/index';
import { Footer } from '@widgets/Footer/index';
import { ScrollToTop } from '@shared/ui/ScrollToTop/scrolltotop';

export const LayoutMain = () => {
  return (
    <>
      <ScrollToTop />
      <Navigation />
      <Outlet />
      <Footer />
    </>
  )
}