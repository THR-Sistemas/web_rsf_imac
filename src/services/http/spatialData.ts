import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IPaginate } from 'types/Pagination';
import { IGeoArea, IUploadFile } from 'types/SpatialData';
import { objectToFormData } from 'utils/convertObjectToFormData';

export interface IGetGeoAreaQuery {
  limit?: number;
  offset?: number;
  property?: string;
}

export const getGeoArea = async (query: IGetGeoAreaQuery) => {
  const geoAreaApi = getAxios();

  const response = await geoAreaApi.get<IPaginate<IGeoArea>>(
    ENDPOINTS.geoArea,
    {
      params: { ...query },
    },
  );

  return response.data;
};

export const getGeoAreaById = async (id: string) => {
  const geoAreaApi = getAxios();

  const response = await geoAreaApi.get<IPaginate<IGeoArea>>(
    ENDPOINTS.geoAreaById(id),
  );

  return response.data;
};

export const geoUpload = async (spatialData?: IUploadFile) => {
  const spatialDataApi = getAxios();

  const response = await spatialDataApi.post<IGeoArea[]>(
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
