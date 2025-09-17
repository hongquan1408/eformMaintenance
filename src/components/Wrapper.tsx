import React, { ReactElement } from 'react';
import { routes } from '@/routing/routes';
import { SP365AppProvider } from 'core/theme';

interface FluentProviderProps {
  children: ReactElement;
}

const Wrapper: React.FC<FluentProviderProps> = (props) => {
  const { children } = props;

  return (
    <SP365AppProvider
      appId={process.env.PUBLIC_ID}
      routes={routes}
    >
      {children}
    </SP365AppProvider>
  );
};

export default Wrapper;
