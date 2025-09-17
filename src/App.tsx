import * as React from 'react';
import { Installation, InstallationProps } from 'core/components/installation';
import { routes } from '@/routing/routes';

const App = (props: InstallationProps) => (
  <Installation {...props} routes={routes} />
);

export default App;
