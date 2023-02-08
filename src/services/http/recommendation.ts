import { getAxios } from 'hooks/useAxios';
import { ENDPOINTS } from 'services/endpoints';
import { IRecommendation } from 'types/Recommendation';

export const getRecommendation = async () => {
  const recommendationApi = getAxios();

  const response = await recommendationApi.get<IRecommendation>(
    ENDPOINTS.recommendation,
  );

  return response.data;
};

export const postRecommendation = async (body: IRecommendation) => {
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
    ENDPOINTS.getRecommendationById(id),
  );

  return response.data;
};

export const putRecommendation = async (
  id: string,
  dataToChangeBody: IRecommendation,
) => {
  const recommendationApi = getAxios();

  const response = await recommendationApi.put<IRecommendation>(
    ENDPOINTS.putRecommendation(id),
    dataToChangeBody,
  );

  return response.data;
};
