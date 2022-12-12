import { CPF_MASK_REGEX } from './constants';

export const formatCpf = (cpf?: string) =>
  cpf?.replace(CPF_MASK_REGEX, '$1.$2.$3-$4');
