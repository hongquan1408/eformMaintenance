import { apiServices } from 'core/api';
import { Params } from 'react-router-dom';
import axios from 'axios';
import { DynamicObject } from '../../../types/core/interfaces/type.interfaces';

class EFormServices {
  getListMAINTENANCEWOSPO = async () => {
    const endpoint = apiServices.getApiListUrl('/Lists/EXTERNAL_MAINTENANCE_WO');
    const { data } = await apiServices.get(`${endpoint}`);
    return data;
  };

  getDetailMAINTENANCEWOSPO = async (id:number) => {
    const endpoint = apiServices.getApiListUrl('/Lists/EXTERNAL_MAINTENANCE_WO');
    const { data } = await apiServices.get(`${endpoint}/${id}`);
    return data;
  };

  create = async (payload: DynamicObject) => {
    const endpoint = 'WorkFlow_Request/create';
    const { code, message, data } = await apiServices.post(endpoint, payload);

    return { code, message, data };
  };
}

const eFormServices = new EFormServices();
export default eFormServices;
