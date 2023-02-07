import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IOwners } from 'types/Owner';

export const postOwner = async (body: IOwners[]) => {
  const ownerApi = getAxios();

  const response = await ownerApi.post<IOwners[]>(ENDPOINTS.owner, body);

  return response.data;
};
