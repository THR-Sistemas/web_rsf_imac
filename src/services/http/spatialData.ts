import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { ISpatialData } from 'types/SpatialData';
import { objectToFormData } from 'utils/convertObjectToFormData';

export const geoUpload = async (spatialData?: ISpatialData) => {
  const spatialDataApi = getAxios();

  const response = await spatialDataApi.post<ISpatialData>(
    ENDPOINTS.geoUpload,
    objectToFormData(spatialData!),
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );

  return response.data;
};
