import * as React from 'react';
import { forwardRef } from 'react';
import { DynamicComponent } from 'core/components/dynamic-component';
import { CreationProps } from 'workflow/request';

type Props = CreationProps & {}

export const Creation = forwardRef<any, Props>((props, ref) => (
  <DynamicComponent
    app={
            {
              id: 'workflow',
              url: `${process.env.PUBLIC_WORKFLOW_ENTRY}`,
            }
        }
    component="creation"
    componentProps={{
      ...props,
    }}
  />
));
