import * as React from 'react';
import { Outlet } from 'react-router-dom';
import Wrapper from '@/components/Wrapper';

const routes = [
  {
    path: '/',
    element: (
      <Wrapper>
        <Outlet />
      </Wrapper>
    ),
  },
];

export { routes };

export default routes;
