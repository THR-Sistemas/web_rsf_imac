import * as yup from 'yup';

export const PropertyDataRules = yup.object().shape({
  propertyData: yup.object().shape({
    car_number: yup.string(),
    size: yup.object().test({
      message: 'Ao menos uma opção precisa ser escolhida',
      test: (value) => !!value,
    }),
    type: yup.object().test({
      message: 'Ao menos uma opção precisa ser escolhida',
      test: (value) => !!value,
    }),
    name: yup.string().required('Campo obrigatorio.'),
    mobile_number: yup.string().required('Campo obrigatorio.'),
    institution: yup.object().test({
      message: 'Ao menos uma opção precisa ser escolhida',
      test: (value) => !!value,
    }),
    postal_code: yup.string().required('Campo obrigatorio.'),
    address: yup.string().required('Campo obrigatorio.'),
    number: yup.string().required('Campo obrigatorio.'),
    neighborhood: yup.string().required('Campo obrigatorio.'),
    complement: yup.string(),
    state: yup.string().required('Campo obrigatorio.'),
    city: yup.string().required('Campo obrigatorio.'),
  }),
});

export const OwnerDataRules = yup.object().shape({
  ownerData: yup.object().shape({
    application_type: yup.object().test({
      message: 'Ao menos uma opção precisa ser escolhida',
      test: (value) => !!value,
    }),
    document_number: yup.string().required('Campo obrigatorio.'),
    identity_document: yup.string().required('Campo obrigatorio.'),
    name: yup.string().required('Campo obrigatorio.'),
    birth_date: yup.string().required('Campo obrigatorio.'),
    nativity: yup.string().required('Campo obrigatorio.'),
    nationality: yup.string().required('Campo obrigatorio.'),
    marital_status: yup.object().test({
      message: 'Ao menos uma opção precisa ser escolhida',
      test: (value) => !!value,
    }),
    mobile_number: yup.string().required('Campo obrigatorio.'),
    email: yup.string().required('Campo obrigatorio.'),
    address_type: yup.object().test({
      message: 'Ao menos uma opção precisa ser escolhida',
      test: (value) => !!value,
    }),
    postal_code: yup.string().required('Campo obrigatorio.'),
    address: yup.string().required('Campo obrigatorio.'),
    number: yup.string().required('Campo obrigatorio.'),
    neighborhood: yup.string().required('Campo obrigatorio.'),
    complement: yup.string(),
    state: yup.string().required('Campo obrigatorio.'),
    city: yup.string().required('Campo obrigatorio.'),
    files: yup.array().test({
      message: 'Todos os documentos obrigatórios precisam ser informados',
      test: (value) => {
        return !!(value && value.every((v: any) => v.wasUploaded));
      },
    }),
  }),
});

export const LegalRepresentativeRules = yup.object().shape({
  legalRepresentative: yup.object().shape({
    name: yup.string().required('Campo obrigatorio.'),
    document_number: yup.string().required('Campo obrigatorio.'),
    identity_document: yup.string().required('Campo obrigatorio.'),
    representation_function: yup.string().required('Campo obrigatorio.'),
    mobile_number: yup.string().required('Campo obrigatorio.'),
    email: yup.string().required('Campo obrigatorio.'),
    postal_code: yup.string().required('Campo obrigatorio.'),
    address: yup.string().required('Campo obrigatorio.'),
    number: yup.string().required('Campo obrigatorio.'),
    neighborhood: yup.string().required('Campo obrigatorio.'),
    complement: yup.string(),
    state: yup.string().required('Campo obrigatorio.'),
    city: yup.string().required('Campo obrigatorio.'),
    files: yup.array().test({
      message: 'Todos os documentos obrigatórios precisam ser informados',
      test: (value) => {
        return !!(value && value.every((v: any) => v.wasUploaded));
      },
    }),
  }),
});
