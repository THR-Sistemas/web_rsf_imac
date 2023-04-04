import * as yup from 'yup';
import { validateCPF } from 'validations-br';
import { validateCNPJ } from 'validations-br/lib/validations/validateCNPJ';
import parse from 'date-fns/parse';

export const PropertyDataRules = yup.object().shape({
  propertyData: yup.object().shape(
    {
      car_number: yup.string().when('cae_number', {
        is: (caeNumber: string) => caeNumber,
        then: yup.string().required('Campo obrigatório.'),
        otherwise: yup.string().nullable(),
      }),
      cae_number: yup.string().when('car_number', {
        is: (carNumber: string, previousValue: string) =>
          previousValue || previousValue === '',
        then: yup.string().required('Campo obrigatório.'),
        otherwise: yup.string().nullable(),
      }),
      size: yup.object().test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
      type: yup.object().test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
      name: yup.string().required('Campo obrigatório.'),
      mobile_number: yup.string().required('Campo obrigatório.'),
      institution: yup.object().test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
      postal_code: yup.string().required('Campo obrigatório.'),
      address: yup.string().required('Campo obrigatório.'),
      number: yup.string().required('Campo obrigatório.'),
      neighborhood: yup.string().required('Campo obrigatório.'),
      complement: yup.string(),
      state: yup.string().required('Campo obrigatório.'),
      city: yup.string().required('Campo obrigatório.'),
    },
    [['cae_number', 'car_number']],
  ),
});

export const OwnerDataRules = yup.object().shape({
  ownerData: yup.array(
    yup.object().shape({
      application_type: yup.object().test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
      cpfCnpj: yup
        .string()
        .required('Campo obrigatório.')
        .test(
          'is-cpfCnpj',
          'Digite um CPF ou CNPJ válido',
          (value) => validateCPF(value || '') || validateCNPJ(value || ''),
        ),
      identity_document: yup.string().required('Campo obrigatório.'),
      name: yup.string().required('Campo obrigatório.'),
      birth_date: yup
        .string()
        .required('Campo obrigatório.')
        .test(
          'future-date',
          'A data de nascimento não pode ser maior que a atual',
          (value) => {
            const valueFormattedToJs = parse(value!, 'dd/MM/yyyy', new Date());
            const currentDate = new Date();
            return valueFormattedToJs <= currentDate;
          },
        ),
      nativity: yup.string().required('Campo obrigatório.'),
      nationality: yup.string().required('Campo obrigatório.'),
      marital_status: yup.object().test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
      mobile_number: yup.string().required('Campo obrigatório.'),
      email: yup.string().required('Campo obrigatório.'),
      address_type: yup.object().test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
      postal_code: yup.string().required('Campo obrigatório.'),
      address: yup.string().required('Campo obrigatório.'),
      number: yup.string().required('Campo obrigatório.'),
      neighborhood: yup.string().required('Campo obrigatório.'),
      complement: yup.string(),
      state: yup.string().required('Campo obrigatório.'),
      city: yup.string().required('Campo obrigatório.'),
      files: yup.array().test({
        name: 'all-files-uploaded',
        exclusive: true,
        message: 'Todos os documentos obrigatórios precisam ser informados',
        test: (value) => {
          return !!(value && value.every((v: any) => v.wasUploaded));
        },
      }),
    }),
  ),
});

export const HolderDataRules = yup.object().shape({
  holderData: yup
    .object()
    .optional()
    .nullable()
    .shape({
      application_type: yup.object().test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
      cpfCnpj: yup
        .string()
        .required('Campo obrigatório.')
        .test(
          'is-cpfCnpj',
          'Digite um CPF ou CNPJ válido',
          (value) => validateCPF(value || '') || validateCNPJ(value || ''),
        ),
      identity_document: yup.string().required('Campo obrigatório.'),
      name: yup.string().required('Campo obrigatório.'),
      birth_date: yup
        .string()
        .required('Campo obrigatório.')
        .test(
          'future-date',
          'A data de nascimento não pode ser maior que a atual',
          (value) => {
            const valueFormattedToJs = parse(value!, 'dd/MM/yyyy', new Date());
            const currentDate = new Date();
            return valueFormattedToJs <= currentDate;
          },
        ),
      nativity: yup.string().required('Campo obrigatório.'),
      nationality: yup.string().required('Campo obrigatório.'),
      marital_status: yup.object().test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
      mobile_number: yup.string().required('Campo obrigatório.'),
      email: yup.string().required('Campo obrigatório.'),
      address_type: yup.object().test({
        message: 'Ao menos uma opção precisa ser escolhida',
        test: (value) => !!value,
      }),
      postal_code: yup.string().required('Campo obrigatório.'),
      address: yup.string().required('Campo obrigatório.'),
      number: yup.string().required('Campo obrigatório.'),
      neighborhood: yup.string().required('Campo obrigatório.'),
      complement: yup.string(),
      state: yup.string().required('Campo obrigatório.'),
      city: yup.string().required('Campo obrigatório.'),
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
    name: yup.string().nullable().required('Campo obrigatório.'),
    cpf: yup
      .string()
      .required('Campo obrigatório.')
      .test('is-cpf', 'Digite um CPF válido', (value) =>
        validateCPF(value || ''),
      ),
    identity_document: yup.string().required('Campo obrigatório.'),
    representation_function: yup.object().test({
      message: 'Ao menos uma opção precisa ser escolhida',
      test: (value) => !!value,
    }),
    mobile_number: yup.string().required('Campo obrigatório.'),
    email: yup.string().required('Campo obrigatório.'),
    postal_code: yup.string().required('Campo obrigatório.'),
    address: yup.string().required('Campo obrigatório.'),
    number: yup.string().required('Campo obrigatório.'),
    neighborhood: yup.string().required('Campo obrigatório.'),
    complement: yup.string(),
    state: yup.string().required('Campo obrigatório.'),
    city: yup.string().required('Campo obrigatório.'),
    files: yup.array().test({
      message: 'Todos os documentos obrigatórios precisam ser informados',
      test: (value) => {
        return !!(value && value.every((v: any) => v.wasUploaded));
      },
    }),
  }),
});
