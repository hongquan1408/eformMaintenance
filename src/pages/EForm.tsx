import * as React from 'react';
import { Creation } from '@/components/Creation';
import { useRef } from 'react';
import { EFormMaintenanceInput } from '@/components/EFormMaintenanceInput';
import { useNotification } from 'core/notification';
import { useRequestList } from 'workflow/request';
import { usePreviousPath } from 'core/route';
import { useLocation } from 'react-router-dom';

const EForm = () => {
  const createRef = useRef<any>(null);
  const { notify } = useNotification();
  const { startReloading } = useRequestList();
  const { back } = usePreviousPath();
  const location = useLocation();
  const handleSubmit = (data:any) => {
    console.log(data);
  };

  return (
    <Creation
      ref={createRef}
      inputs={EFormMaintenanceInput}
      handleSubmitForm={handleSubmit}
      isEForm
    />
  );
};

export { EForm };
export default EForm;
