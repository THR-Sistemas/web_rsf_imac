import * as yup from 'yup';

export const PropertyDataRules = yup.object().shape({
  propertyData: yup.object().shape({
    car: yup.string().required('Campo obrigatorio.'),
    postage: yup.string().required('Campo obrigatorio.'),
    type: yup.object().test({
      message: 'Ao menos uma opção precisa ser escolhida',
      test: (value) => !!value,
    }),
    name: yup.string().required('Campo obrigatorio.'),
    cellphone: yup.string().required('Campo obrigatorio.'),
    instituition: yup.object().test({
      message: 'Ao menos uma opção precisa ser escolhida',
      test: (value) => !!value,
    }),
    zipCode: yup.string().required('Campo obrigatorio.'),
    address: yup.string().required('Campo obrigatorio.'),
    number: yup.string().required('Campo obrigatorio.'),
    district: yup.string().required('Campo obrigatorio.'),
    complement: yup.string().required('Campo obrigatorio.'),
    state: yup.string().required('Campo obrigatorio.'),
    city: yup.string().required('Campo obrigatorio.'),
  }),
});

export const OwnerDataRules = yup.object().shape({
  ownerData: yup.object().shape({
    requester: yup.object().test({
      message: 'Ao menos uma opção precisa ser escolhida',
      test: (value) => !!value,
    }),
    cpfCnpj: yup.string().required('Campo obrigatorio.'),
    rg: yup.string().required('Campo obrigatorio.'),
    name: yup.string().required('Campo obrigatorio.'),
    birthDate: yup.string().required('Campo obrigatorio.'),
    naturalness: yup.string().required('Campo obrigatorio.'),
    nationality: yup.string().required('Campo obrigatorio.'),
    maritalStatus: yup.object().test({
      message: 'Ao menos uma opção precisa ser escolhida',
      test: (value) => !!value,
    }),
    cellphone: yup.string().required('Campo obrigatorio.'),
    email: yup.string().required('Campo obrigatorio.'),
    patio: yup.string().required('Campo obrigatorio.'),
    zipCode: yup.string().required('Campo obrigatorio.'),
    address: yup.string().required('Campo obrigatorio.'),
    addressNumber: yup.string().required('Campo obrigatorio.'),
    district: yup.string().required('Campo obrigatorio.'),
    complement: yup.string().required('Campo obrigatorio.'),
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
    cpf: yup.string().required('Campo obrigatorio.'),
    rg: yup.string().required('Campo obrigatorio.'),
    function: yup.string().required('Campo obrigatorio.'),
    cellphone: yup.string().required('Campo obrigatorio.'),
    email: yup.string().required('Campo obrigatorio.'),
    zipCode: yup.string().required('Campo obrigatorio.'),
    address: yup.string().required('Campo obrigatorio.'),
    addressNumber: yup.string().required('Campo obrigatorio.'),
    district: yup.string().required('Campo obrigatorio.'),
    complement: yup.string().required('Campo obrigatorio.'),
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
