import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { ISpatialData } from 'types/SpatialData';

export const geoUpload = async (spatialData?: ISpatialData) => {
  const spatialDataApi = getAxios();

  const response = await spatialDataApi.post<ISpatialData>(
    ENDPOINTS.geoUpload,
    spatialData,
  );

  return response.data;
};
