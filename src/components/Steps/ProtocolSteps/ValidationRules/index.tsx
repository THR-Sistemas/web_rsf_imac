import * as yup from 'yup';

export const LicenseRules = yup.object().shape({
  text: yup.string().required('Campo obrigatório'),
});

export const PublicationModelRules = yup.object().shape({
  text: yup.string().required('Campo obrigatório'),
});

export const TermsRules = yup.object().shape({
  text: yup.string().required('Campo obrigatório'),
});

export const ConditionalAndRecommendationRules = yup.object().shape({
  text: yup.string().required('Campo obrigatório'),
});

export const EndingTermsRules = yup.object().shape({
  text: yup.string().required('Campo obrigatório'),
});
