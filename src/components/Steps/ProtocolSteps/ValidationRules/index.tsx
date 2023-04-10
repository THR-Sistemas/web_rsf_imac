import * as yup from 'yup';

export const LicenseRules = yup.string().required('Campo obrigatório');

export const PublicationModelRules = yup.string().required('Campo obrigatório');

export const TermsRules = yup.string().required('Campo obrigatório');

export const ConditionalAndRecommendationRules = yup
  .string()
  .required('Campo obrigatório');

export const EndingTermsRules = yup.string().required('Campo obrigatório');
