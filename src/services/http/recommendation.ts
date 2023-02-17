import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IPaginate } from 'types/Pagination';
import {
  IRecommendation,
  RecommendationOrderingType,
} from 'types/Recommendation';

export interface IRecommendationQuery {
  code?: number;
  file?: string;
  limit?: number;
  offset?: number;
  title?: string;
  active?: boolean | null;
  ordering?: RecommendationOrderingType;
}

export const getRecommendation = async (query: IRecommendationQuery) => {
  const recommendationApi = getAxios();

  const response = await recommendationApi.get<IPaginate<IRecommendation>>(
    ENDPOINTS.recommendation,
    { params: { ...query } },
  );

  return response.data;
};

export const postRecommendation = async (
  body: Pick<IRecommendation, 'file'>,
) => {
  const recommendationApi = getAxios();

  const response = await recommendationApi.post<IRecommendation>(
    ENDPOINTS.recommendation,
    body,
  );

  return response.data;
};

export const getRecommendationById = async (id: string) => {
  const recommendationApi = getAxios();

  const response = await recommendationApi.get<IRecommendation>(
    ENDPOINTS.recommendationById(id),
  );

  return response.data;
};

export const putRecommendation = async (
  id: string,
  dataToChangeBody: Partial<IRecommendation>,
) => {
  const recommendationApi = getAxios();

  const response = await recommendationApi.put<IRecommendation>(
    ENDPOINTS.recommendationById(id),
    dataToChangeBody,
  );

  return response.data;
};

export const patchRecommendation = async (
  id: string,
  dataToChangeBody: Partial<IRecommendation>,
) => {
  const recommendationApi = getAxios();

  const response = await recommendationApi.patch<IRecommendation>(
    ENDPOINTS.recommendationById(id),
    dataToChangeBody,
  );

  return response.data;
};

export const deleteRecommendation = async (id: string) => {
  const recommendationApi = getAxios();

  const response = await recommendationApi.delete<{}>(
    ENDPOINTS.recommendationById(id),
  );

  return response.data;
};
