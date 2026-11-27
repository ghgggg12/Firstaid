import { createBrowserRouter } from 'react-router'
import { LayoutMain } from '@App/layouts/HeaderLayout'
import { Main } from '@App/Main/Main'
import { Air } from '@widgets/Air/Air'

export const Routes = createBrowserRouter(
  [
    {
      path: '/',
      element: <LayoutMain />,
      children: [
        {
          index: true,
          element: <Main />,
        },
        {
          path: 'quests',
          element: <Air />,
        },
        {
          path: 'contact',
          element: <Air />,
        },
        {
          path: 'about',
          element: <Air />,
        },
        {
          path: 'login',
          element: <Air />,
        },
        {
          path: 'search',
          element: <Air />,
        },
        {
          path: 'material',
          element: <Air />,
        },
        {
          path: '*',
          element: <Air />,
        },
      ],
    },
  ],
  {
    basename: '/Firstaid/',
  }
)