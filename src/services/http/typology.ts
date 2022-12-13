import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { ITypology } from 'types/Typology';

const suportTableTypology = {
  type: 12,
  active: true,
};

export const getTypologyList = async (queryParams = suportTableTypology) => {
  const activityApi = getAxios();

  const response = await activityApi.get<ITypology[]>(
    ENDPOINTS.activityTypologyList,
    {
      params: {
        ...queryParams,
      },
    },
  );

  return response.data;
};
