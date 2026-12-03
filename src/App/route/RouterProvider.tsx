import { createBrowserRouter } from 'react-router';
import { LayoutMain } from '@App/layouts/HeaderLayout';
import { Main } from '@App/sections/Main/Main';
import { Project } from '@App/sections/Project/Project';
import { Contacts } from '@App/sections/Contacts/Contacts';
import { DocumentationProject } from '@App/sections/DocumentationProject/DocumentationProject';
import { Faq } from '@widgets/Faq/index';
import { Quests } from '@widgets/Quests/index';
import { Error } from '@widgets/Error/index';
import { Air } from '@widgets/Air/Air';

import { QuestPage } from '@shared/ui/quests/pages/QuestPage';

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
          element: <Quests />,
        },
        {
          path: 'contact',
          element: <Contacts />,
        },
        {
          path: 'quests/:questId',
          element: <QuestPage />,
        },
        {
          path: 'about',
          element: <Project />,
        },
        {
          path: 'login',
          element: <Air />,
        },
        {
          path: 'material',
          element: <Air />,
        },
        {
          path: 'documentation',
          element: <DocumentationProject />,
        },
        {
          path: 'faq',
          element: <Faq/>,
        },
        {
          path: '*',
          element: <Error />,
        },
      ],
    },
  ],
  {
    basename: '/Firstaid/',
  }
)