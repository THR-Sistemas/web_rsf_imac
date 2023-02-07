import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IConditional } from 'types/Conditional';

export const getConditional = async () => {
  const conditionalApi = getAxios();

  const response = await conditionalApi.get<Partial<Partial<IConditional>>>(
    ENDPOINTS.conditional,
  );

  return response.data;
};

export const postConditional = async (body: Partial<IConditional>) => {
  const conditionalApi = getAxios();

  const response = await conditionalApi.post<Partial<IConditional>>(
    ENDPOINTS.conditional,
    body,
  );

  return response.data;
};

export const getConditionalById = async (id: string) => {
  const conditionalApi = getAxios();

  const response = await conditionalApi.get<IConditional>(
    ENDPOINTS.getConditionalById(id),
  );

  return response.data;
};

export const putConditional = async (
  id: string,
  dataToChangeBody: Partial<IConditional>,
) => {
  const conditionalApi = getAxios();

  const response = await conditionalApi.put<Partial<IConditional>>(
    ENDPOINTS.putConditional(id),
    dataToChangeBody,
  );

  return response.data;
};
